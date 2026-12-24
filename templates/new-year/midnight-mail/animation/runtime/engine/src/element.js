// <solgrid-video-card src="cards/birthday/card.json" lang="zh">：一张卡一张卡填的整块界面。样式都在自己的 shadow DOM 里，和网站互不影响。
// 手机上铺满整屏，电脑上跟着页面排（高度用 CSS 变量 --card-height 定）。引擎只有一份，每张卡只是一个目录：card.json + 底片 + 图。
//
// 属性（写在标签上）：src 这张卡的 card.json 地址；lang 中文 zh、英文 en；assets 引擎目录（里面有 fonts/），不写就用这个脚本所在的目录；fresh 不读上次没填完的内容
// 属性（用 JS 设，设好再放进页面）：price 导出价，不设就用 card.json 的 price；gift 没登录时按钮下面的一行小字，字符串或 {zh,en}；user { signedIn, balance }，balance 不知道就给 null
//   charge({ id, slug, price, brief, files }) 扣费，返回 'ok' | 'login' | 'short' | 'fail'。同一个 id 只能扣一次。brief 的字段名和 brief-schema.json 一致；files 是 { photo 照片地址, voice 录音 Blob }，没有就是 null
//   accept({ id, slug }) 开始合成时调用一次，商家的 Agent 真的接了单就返回 { name, avatar }，没接就返回 null（不显示名字）。不设也行
//   share({ id, slug, file, report }) 用户点“分享”时调用，返回成片的网址（http 开头）。file 是成片；report(0 到 1) 报上传进度，不报就只显示正在进行。出错返回 null。不设就没有“分享”按钮
// 事件：card-login 要登录；card-topup 要充值；card-back 第一步点了返回；card-exported 导出好了 { slug, id }；card-shared 复制了分享链接 { slug, id, url }；card-error 这张卡打不开 { message }
const SELF = document.currentScript ? document.currentScript.src : '';
class SolgridVideoCard extends HTMLElement {
  static observedAttributes = ['src', 'lang'];
  #user = { signedIn: false, balance: null }; #off = null; #card = null; #lock = ''; #run = 0;
  price = null; gift = ''; charge = null; accept = null; share = null;
  static load = loadCard; static brief = briefSchema; static tight = TIGHT; // 给检查和打包脚本用
  get user() { return this.#user; }
  set user(u) { this.#user = { signedIn: !!(u && u.signedIn), balance: u && u.balance !== undefined ? u.balance : null }; if (this.#card) this.#card.user(); }
  get card() { return this.#card; }
  attributeChangedCallback(k, a, b) { if (this.#off && a !== b) { this.disconnectedCallback(); this.connectedCallback(); } }
  async connectedCallback() {
    if (this.#off) return; this.#off = new AbortController(); const run = ++this.#run, signal = this.#off.signal, root = this.shadowRoot || this.attachShadow({ mode: 'open' }), dir = u => (u.endsWith('/') ? u : u + '/');
    const src = new URL(this.getAttribute('src') || 'card.json', document.baseURI).href, assets = this.hasAttribute('assets') ? dir(new URL(this.getAttribute('assets'), document.baseURI).href) : new URL('./', SELF || document.baseURI).href, fire = (k, detail) => this.dispatchEvent(new CustomEvent('card-' + k, { detail, bubbles: true }));
    let J, card; try { J = await fetch(src, { signal }).then(r => { if (!r.ok) throw new Error(`${src} 打不开（${r.status}）`); return r.json(); }); card = loadCard(J); } catch (e) { if (!signal.aborted) { console.error(e); fire('error', { message: e.message }); } return; } if (run !== this.#run) return;
    registerFonts(assets); root.innerHTML = `<style>${CSS_TEXT}</style>${HTML_TEXT}`;
    const wide = matchMedia('(min-width:900px)'), lock = () => { document.documentElement.style.overflow = wide.matches ? this.#lock : 'hidden'; }; this.#lock = document.documentElement.style.overflow; lock(); wide.addEventListener('change', lock, { signal }); // 手机上铺满整屏时，后面的页面不跟着滚
    this.#card = mountCard(root, { card, lang: /^en/.test(this.getAttribute('lang') || '') ? 'en' : 'zh', assets, home: new URL('./', src).href, fresh: this.hasAttribute('fresh'), price: this.price ?? card.price, gift: this.gift, signal, fire, user: () => this.#user, login: () => fire('login'), topup: () => fire('topup'), accept: x => (this.accept ? this.accept(x) : null), canShare: () => !!this.share, share: x => this.share(x), charge: x => (this.charge ? this.charge(x) : Promise.resolve('fail')) });
    fire('ready', { slug: card.slug });
  }
  disconnectedCallback() { if (!this.#off) return; if (this.#card) { this.#card.stop(); document.documentElement.style.overflow = this.#lock; } this.#off.abort(); this.#off = this.#card = null; this.#run++; this.shadowRoot.innerHTML = ''; }
}
if (!customElements.get('solgrid-video-card')) customElements.define('solgrid-video-card', SolgridVideoCard);
