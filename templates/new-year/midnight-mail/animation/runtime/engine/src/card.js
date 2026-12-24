// 视频贺卡：一次填一张，写好了就下一步。填的字和照片直接画在卡片上，最后放一遍完整的片子，再在手机里导出成 mp4。
// root 是组件的 shadowRoot；o 见 element.js：card（load.js 整理好的）、lang、assets 引擎素材、home 这张卡的目录、fresh、user()、charge()、fire()、signal
function mountCard(root, o) {
  const $ = s => root.querySelector(s), B = p => o.home + p, on = (t, k, f) => t.addEventListener(k, f, { signal: o.signal }), app = $('#app'), film = $('#film'), ink = $('#ink'), foot = $('#foot'), ctx = ink.getContext('2d');
  const EN = o.lang === 'en', tr = x => (typeof x === 'string' ? x : EN ? x.en : x.zh);
  const S = EN ? { done: 'Done', next: 'Skip', own: 'Write your own', ready: 'Use a preset', price: `${o.price} Spark to export`, pick: 'Choose a photo', other: 'Change', use: 'Use this', sample: 'Sample photo on the card', mine: 'Your photo is on the card', raw: 'Original', tone: 'Match card', rec: 'Tap to record', max: n => `Up to ${n} seconds`, on: 'Recording, tap to stop', play: 'Listen', again: 'Record again', nomic: 'Microphone is not available here', got: 'Your voice is in the card', keep: 'Use this', take: 'Use this', end: 'Your card is ready', endsub: 'Tap anything to change it', make: 'Export video', replay: 'Watch again', skip: 'Skip', making: 'Making your video', by: n => `${n}’s agent is making your video`, made: 'Your video is ready', doing: { to: 'Adding the name', msg: 'Writing the message', sign: 'Signing', photo: 'Placing the photo', text: 'Adding text', film: 'Rendering frames' }, wait: 'Keep this page open', short: 'Not enough Spark', left: n => `You have ${n}. Export costs ${o.price}.`, topup: 'Add Spark', nopay: 'Payment did not go through, try again', got2: 'Your video is ready', saved: 'Saved', tap: 'Tap below to save it to Photos', album: 'Save to Photos', dl: 'Save video', dl2: 'Save again', share: 'Share', sharing: 'Share this card', linking: 'Creating your share link', linked: 'Your share link is ready', linksub: 'Anyone with the link can watch this card', copy: 'Copy share link', copied: 'Copied', nolink: 'Couldn’t create the link, try again', nocopy: 'Select the link above to copy it', edit: 'Edit', cut: 'Interrupted, try again', cant: 'This browser cannot export the video', miss: 'Fill this in first', to: 'For ', back: 'Back', bad: 'Could not open that photo' }
    : { done: '写好了', next: '先不录', own: '自己写一句', ready: '用现成的', price: `导出 ${o.price} Spark`, pick: '从相册选', other: '换一张', use: '就用这张', sample: '卡上现在是示例照片', mine: '你的照片已经在卡上了', raw: '用原色', tone: '配卡片', rec: '按一下开始录', max: n => `最长 ${n} 秒`, on: '正在录，再按一下停', play: '听一遍', again: '重录', nomic: '这里用不了麦克风', got: '录好了，放片时会听到', keep: '就用这段', take: '就用这个', end: '卡片好了', endsub: '哪里想改，点一下', make: '导出视频', replay: '再看一遍', skip: '跳过', making: '正在制作视频', by: n => `${n}${/[\u4e00-\u9fff]$/.test(n) ? '' : ' '}的 Agent 正在制作`, made: '做好了', doing: { to: '写名字', msg: '写祝福', sign: '写署名', photo: '放照片', text: '写文字', film: '逐帧合成' }, wait: '先别切出去', short: 'Spark 不够了', left: n => `还有 ${n}，导出要 ${o.price} Spark`, topup: '去充值', nopay: '扣费没成功，再点一次', got2: '视频导出好了', saved: '已经存好了', tap: '点下面存到相册', album: '存到相册', dl: '保存视频', dl2: '再存一次', share: '分享', sharing: '分享这张卡', linking: '正在生成分享链接', linked: '分享链接好了', linksub: '对方点开就能看到这张卡', copy: '复制分享链接', copied: '已复制', nolink: '链接没生成出来，再点一次', nocopy: '没复制上，选中上面的链接复制', edit: '再改改', cut: '刚才中断了，再点一次', cant: '这个浏览器导不出视频，换系统浏览器试试', miss: '先把这一项填上', to: '送给 ', back: '返回', bad: '这张照片打不开，换一张试试' };
  /* 填的内容 */
  const st = { i: 0, from: 0, own: false, sheet: '', look: 'font', val: {}, font: '', frame: '', palette: '', photo: null, raw: false, voice: null, T: 0, play: false };
  const C = o.card, F = C.fields, ex = k => (F[k] ? tr(F[k].example ?? F[k].default ?? '') : '');
  const isMobile = () => app.clientWidth < 900, coarse = matchMedia('(pointer:coarse)').matches;
  const steps = () => C.steps, FINAL = () => C.steps.length, all = () => [...C.steps, ...C.extra], step = () => (st.i < FINAL() ? C.steps[st.i] : st.i === FINAL() ? null : C.extra[st.i - FINAL() - 1]);
  const pal = () => (C.palettes ? (C.palettes[st.palette] ? st.palette : Object.keys(C.palettes)[0]) : ''), col = c => (C.palettes && C.palettes[pal()][c]) || c, still = n => B(n.replace('{palette}', pal())), reelOf = () => B((C.base.video || 'base.mp4').replace('{palette}', pal()));
  const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  const typed = k => String(st.val[k] || '').trim(), who = () => typed('to') || ex('to');
  const wish = (w, max, hello) => { const to = who(), s = w.replace('{to}', (_, i) => (hasCJK(to) || !hasCJK(w) ? to : (i ? ' ' : '') + to + (/[\u4e00-\u9fff]/.test(w[i + 4] || '') ? ' ' : ''))); if (!hello || !typed('to')) return s; if (hasCJK(s)) return `${to}，${s}`.length <= max ? `${to}，${s}` : s; const h = `${to}, ${s[0].toLowerCase() + s.slice(1)}`; return h.length <= max ? h : s; };
  const zh = v => hasCJK(Object.keys(F).filter(k => F[k].type !== 'photo' && F[k].default === undefined).map(k => v[k]).join('')); // 卡上固定的字跟着用户写的语言走
  function values(blank) { // 没填的先用示例，卡上不会空着
    const v = {}, ks = Object.keys(F).filter(k => F[k].type !== 'photo'); ks.filter(k => F[k].default === undefined).forEach(k => (v[k] = typed(k) || (F[k].wishes ? wish(tr(F[k].wishes)[0], F[k].max || 60, F[k].hello) : ex(k))));
    const cj = zh(v); ks.filter(k => F[k].default !== undefined).forEach(k => (v[k] = (typed(k) || wording(F[k].default, cj)).replace('{to}', v.to || '')));
    if (blank && v[blank]) v[blank] = v[blank].replace(/[^\s,.]/g, 'x'); return v;
  }
  const get = k => st.val[k] || '', set = (k, v) => { st.val[k] = v; };

  /* 图和字体 */
  const imgs = {}, img = src => imgs[src] || (imgs[src] = new Promise((y, n) => { const i = new Image(); if (/^http/.test(src) && !src.startsWith(location.origin)) i.crossOrigin = 'anonymous'; i.onload = () => y(i); i.onerror = n; i.src = src; })), kit = {};
  registerFonts(o.assets);
  const pen = () => C.fonts.find(f => f[0] === st.font) || C.fonts.find(f => f[0] === C.font), stack = f => `"${f[1]}","${f[2]}","XM Kai","PingFang SC",sans-serif`;
  const fixed = [], used = new Set(); (function walk(l) { l.forEach(x => { for (const y of [x, x.caption]) if (y && y.text) { fixed.push(...(typeof y.text === 'string' ? [y.text] : Object.values(y.text))); if (y.font && y.font !== 'user') used.add(y.font); } if (x.layers) walk(x.layers); }); })(C.layers);
  const words = () => Object.values(values()).join('') + fixed.join('') + 'Dear For To 送给亲爱的：';
  let asked = ''; const fresh = () => { LAID.clear(); rects = {}; paint(); aim(); };
  function need(more = []) { // 只下载用到的那几个字；下载好再重画一遍
    const w = words(), P = pen(), rare = [...w].filter(c => c > '\u2e80' && !CJK_ALL.has(c)).join(''), l = [[P[1], w], [P[2], w], ...[...used].flatMap(k => (FACE[k] ? [[FACE[k][0], w], [FACE[k][1], w]] : [])), ...(rare ? [['XM Kai', rare]] : []), ...more], k = JSON.stringify(l);
    if (k === asked) return need.p; asked = k; return (need.p = Promise.all(l.map(([f, t]) => document.fonts.load(`40px "${f}"`, t).catch(() => {}))).then(fresh));
  }
  async function load() { // 这张卡自带的图和示例照片
    const set = {}; await Promise.all(C.images.map(async f => { set[f] = await img(B(f)).catch(() => null); })); kit.img = set; kit.photo = C.photo ? st.photo || await img(B(C.sample)).catch(() => null) : null; rects = {}; paint(); aim();
  }

  /* 把字和照片画到卡上 */
  function draw(g, t, v, photo, cj = zh(v), seen) { const P = pen(); Object.assign(STYLE, { fam: P[1], cjk: P[2], ke: P[5], kc: P[6], own: !!st.font && st.font !== C.font }); g.save(); try { paintLayers(g, C.layers, t, v, { photo: photo && !st.raw && C.tone !== 'none' ? printPhoto(photo, C.tone) : photo, img: kit.img || {}, col, cj, seen }); } catch (e) { console.warn(e); } g.restore(); }
  let dirty = 0;
  function paint() { cancelAnimationFrame(dirty); dirty = requestAnimationFrame(now); }
  function now() { const k = 1080 / C.w; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, 1080, 1920); ctx.setTransform(k, 0, 0, k, 0, 0); draw(ctx, st.T, values(), kit.photo); }

  /* 每一项画在哪：把那一项换掉再画一遍，前后不一样的地方就是它。镜头照这个推近 */
  let rects = {};
  const probe = document.createElement('canvas'); probe.width = 270; probe.height = 480; const pg = probe.getContext('2d', { willReadFrequently: true });
  function where(k, t) {
    const id = k + t; if (rects[id]) return rects[id]; const z = 270 / C.w, one = (v, p) => { pg.setTransform(1, 0, 0, 1, 0, 0); pg.clearRect(0, 0, 270, 480); pg.setTransform(z, 0, 0, z, 0, 0); draw(pg, t, v, p); return pg.getImageData(0, 0, 270, 480).data; };
    const a = one(values(), kit.photo), b = k === 'photo' ? one(values(), null) : one(values(k), kit.photo); let x0 = 270, y0 = 480, x1 = 0, y1 = 0;
    for (let y = 0; y < 480; y++) for (let x = 0; x < 270; x++) { const i = (y * 270 + x) * 4; if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) + Math.abs(a[i + 3] - b[i + 3]) > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    return (rects[id] = x1 > x0 ? [x0 / 270, y0 / 480, (x1 + 1) / 270, (y1 + 1) / 480] : null);
  }
  const tight = () => app.classList.contains('typing') && app.clientHeight < 430; // 键盘弹起来地方不够时，只盯正在写的那一行
  function target() {
    const s = step(); if (!s || s.whole || s.kind === 'voice' || (s.kind === 'look' && st.look !== 'font') || !isMobile()) return null; const act = tight() && root.activeElement && root.activeElement.dataset.k, one = act && where(act, s.t), ks = one ? [act] : s.focus || [...(s.kind === 'photo' ? ['photo'] : []), ...(s.k ? [s.k] : []), ...(s.rows || []).map(r => r.k)];
    const rs = ks.map(k => where(k, s.t)).filter(Boolean); if (!rs.length) return null;
    const r = [Math.min(...rs.map(r => r[0])), Math.min(...rs.map(r => r[1])), Math.max(...rs.map(r => r[2])), Math.max(...rs.map(r => r[3]))], [hx, hy, hw, hh] = hole();
    const m = (s.min || .74) / 2, py = .018; return [hx + Math.min(r[0] - .03, .5 - m) * hw, hy + (r[1] - py - (s.up || 0)) * hh, hx + Math.max(r[2] + .03, .5 + m) * hw, hy + (r[3] + py) * hh]; // 左右总是以卡片正中为准
  }
  const framed = () => (C.frames.some(f => f.id === st.frame) ? st.frame : C.frames[0].id), rimOf = f => C.frames.find(x => x.id === f);
  function hole() { const [x, y, w, h] = rimOf(framed()).inner; if (C.base.fit === 'whole') return [x / 1080, y / 1920, w / 1080, h / 1920]; const k = Math.max(w / 1080, h / 1920), W = 1080 * k, H = 1920 * k; return [(x + (w - W) / 2) / 1080, (y + (h - H) / 2) / 1920, W / 1080, H / 1920]; }

  /* 镜头：没填的时候看整张；填哪一处就推到哪一处，让开上面的标题和下面的输入 */
  function aim(jump) {
    const stage = $('#stage'), W = stage.clientWidth, H = app.clientHeight, card = $('#card'), m = isMobile(), pad = m ? 0 : 28; if (!W || !H) return;
    const bw = m ? W : Math.min(W - 2 * pad, (H - 2 * pad) * 9 / 16), bh = bw * 16 / 9; card.style.width = bw + 'px'; card.style.height = bh + 'px';
    const [x, y, w, h] = rimOf(framed()).inner, [ox, oy, ow, oh] = hole(), H0 = $('#hole').style, P = $('#pic').style;
    H0.left = x / 10.8 + '%'; H0.top = y / 19.2 + '%'; H0.width = w / 10.8 + '%'; H0.height = h / 19.2 + '%'; P.left = (ox * 1080 - x) / w * 100 + '%'; P.top = (oy * 1920 - y) / h * 100 + '%'; P.width = ow * 1080 / w * 100 + '%'; P.height = oh * 1920 / h * 100 + '%';
    $('#forname').style.fontSize = bw * .1 + 'px';
    let s = 1, tx = (W - bw) / 2, ty = (H - bh) / 2;
    if (m) {
      const busy = !st.play, ty_ = app.classList.contains('typing'), f = target(), top = !busy ? 0 : tight() ? 4 : $('header').offsetHeight - (ty_ ? 8 : f ? 38 : 16), bot = busy ? H - foot.offsetHeight + (ty_ ? 0 : f ? 30 : 14) : H, room = Math.max(60, bot - top);
      if (f) {
        const fw = (f[2] - f[0]) * bw, fh = (f[3] - f[1]) * bh; s = Math.min((W - 20) / fw, (room - 12) / fh, 2.2); s = Math.max(s, Math.min(1, room / bh));
        tx = W / 2 - (f[0] + f[2]) / 2 * bw * s; ty = top + room / 2 - (f[1] + f[3]) / 2 * bh * s; if (bw * s >= W) tx = Math.min(0, Math.max(W - bw * s, tx)); else tx = (W - bw * s) / 2; if (bh * s >= room) ty = Math.min(top * .9, Math.max(bot - 30 - bh * s, ty));
      } else if (busy) { s = Math.min(1, room / bh); tx = (W - bw * s) / 2; ty = top + (room - bh * s) / 2; } else { s = Math.min(1, H / bh); tx = (W - bw * s) / 2; ty = (H - bh * s) / 2; }
    }
    if (jump) app.classList.add('still'); card.style.transform = `translate(${tx}px,${ty}px) scale(${s})`; card.style.setProperty('--z', 1 / s); if (jump) { void card.offsetWidth; app.classList.remove('still'); }
  }

  /* 换画面：先换定格图，再放一两秒片子走到这里 */
  let shown = '', lead = 0;
  function scene(t, n, move) {
    const src = still(n), a = $('#still'), b = $('#still2'); stopLead();
    if (src !== shown) { shown = src; $('#blur').style.backgroundImage = `url(${src})`; img(src).then(() => { if (shown !== src) return; b.src = src; b.className = 'on'; setTimeout(() => { if (shown === src) { a.src = src; b.className = ''; } }, 380); root.querySelectorAll('.edge').forEach(e => (e.src = src)); }, () => {}); }
    st.T = t; if (move && !matchMedia('(prefers-reduced-motion:reduce)').matches) leadIn(t); paint();
  }
  function stopLead() { cancelAnimationFrame(lead); clearTimeout(stopLead.t); stopLead.t = 0; lead = 0; if (stopLead.go) film.removeEventListener('seeked', stopLead.go); film.pause(); film.className = ''; }
  function leadIn(t) {
    film.muted = true; const from = Math.max(0, t - 1.9), go = () => { film.removeEventListener('seeked', go); if (st.play || !stopLead.t) return; film.play().then(() => {
      const tick = () => { if (st.play || film.paused) return; if (film.currentTime >= t - .04) { st.T = t; stopLead(); now(); return; } if (film.currentTime > from + .05) { film.className = 'on'; st.T = film.currentTime; now(); } lead = requestAnimationFrame(tick); }; tick(); }, () => {}); };
    stopLead.t = setTimeout(() => { stopLead(); st.T = t; paint(); }, 4000); film.addEventListener('seeked', (stopLead.go = go)); try { film.currentTime = from; } catch (e) {}
  }

  /* 走步骤 */
  function show(i, o = {}) {
    blur(); st.i = i; st.look = 'font'; st.own = false; st.sheet = ''; const s = step(), n = FINAL(); app.classList.toggle('final', i === n);
    $('#prog').innerHTML = C.steps.map((_, k) => `<li class="${k <= i ? 'on' : ''}"></li>`).join(''); $('#prog').style.visibility = i > n ? 'hidden' : ''; 
    $('#title').textContent = tr(s ? s.title : S.end); const sub = !s ? S.endsub : i === 0 && !st.from ? S.price : ''; $('#sub').textContent = sub; $('#sub').hidden = !sub;
    render(); const p = s || C.last; scene(p.t, p.still, !o.quiet && s && s.kind !== 'look'); aim(o.jump); if (i === n && o.play) roll(); save();
  }
  const next = () => { if (st.from) { st.from = 0; show(FINAL(), { quiet: 1 }); } else show(st.i + 1, { play: 1 }); };
  function back() { if (st.play) return finish(); if (st.sheet === 'link') return stage2('got'); if (st.sheet === 'make' || st.sheet === 'got') return leave(); if (st.sheet) { st.sheet = ''; return render(), aim(); } if (st.own) { st.own = false; blur(); return render(), aim(); } if (st.from) return next(); if (st.i > 0) return show(st.i - 1, { quiet: 1 }); o.fire('back'); }
  const blur = () => root.activeElement && root.activeElement.blur();

  /* 每一步底下那一张 */
  const VIEW = {
    text(s) { const b = el(`<div class="block up"><div class="rows">${s.rows.map(row).join('')}</div><button class="ok" type="button">${S.done}</button></div>`); wire(b, s, () => check(s, b) && (blur(), next())); return [b]; },
    wish(s) {
      if (st.own) {
        const b = el(`<div><p class="tip"><span>${S.own}</span><em></em><button type="button">${S.ready}</button></p><div class="block"><textarea id="own" data-k="${s.k}" maxlength="${s.max}" enterkeyhint="done"></textarea><button class="ok" type="button">${S.done}</button></div></div>`), t = b.querySelector('textarea'), n = b.querySelector('em'), cap = () => (hasCJK(t.value) ? Math.ceil(s.max * .6) : s.max), count = () => { n.textContent = `${t.value.length}/${cap()}`; n.className = t.value.length >= cap() ? 'full' : ''; }, trim = e => { if (!e.isComposing && t.value.length > cap()) t.value = t.value.slice(0, cap()); };
        t.value = get(s.k); count(); const done = () => { if (!t.value.trim()) return toast(S.miss), t.focus(); blur(); next(); };
        t.addEventListener('compositionend', () => { trim({}); t.dispatchEvent(new Event('input')); }); t.addEventListener('input', e => { trim(e); set(s.k, t.value.replace(/\n/g, ' ')); count(); changed(); }); t.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); done(); } });
        const [a, z] = b.querySelectorAll('button'); a.onclick = () => { st.own = false; blur(); render(); aim(); }; z.onclick = done; return [b];
      }
      const list = tr(s.wishes).map(w => wish(w, s.max, s.hello)).map(w => w.slice(0, s.max)), g = el(`<div class="wishes up">${list.map(w => `<button type="button">${esc(w)}</button>`).join('')}</div>`), o = el(`<button class="own up" type="button">${S.own}</button>`);
      [...g.children].forEach((b, i) => { if (list[i] === get(s.k)) b.className = 'on'; b.onclick = () => { if (g.dataset.go) return; g.dataset.go = 1; [...g.children].forEach(x => (x.className = '')); b.className = 'on'; set(s.k, list[i]); changed(); setTimeout(next, 750); }; });
      o.onclick = () => { st.own = true; render(); $('#own').focus(); aim(); }; return [g, o];
    },
    photo(s) {
      const mine = st.photo, b = el(`<div class="block col up"><div class="photo"><img alt="" src="${mine ? mine.src : B(C.sample)}"><p>${mine ? S.mine : S.sample}</p>${mine ? `<button class="tone" type="button">${st.raw ? S.tone : S.raw}</button>` : ''}</div>${s.rows.length ? `<div class="rows">${s.rows.map(row).join('')}</div>` : ''}</div>`), two = el(`<div class="two"><input id="file" type="file" accept="image/*" hidden>${mine ? `<button type="button">${S.other}</button><button class="main" type="button">${S.use}</button>` : `<button class="main" type="button">${S.pick}</button>`}</div>`), f = two.querySelector('input'), bs = two.querySelectorAll('button');
      const tone = b.querySelector('.tone'); if (tone && C.tone === 'none') tone.remove(); else if (tone) tone.onclick = () => { st.raw = !st.raw; tone.textContent = st.raw ? S.tone : S.raw; paint(); };
      wire(b, s, () => { blur(); }); bs[0].onclick = () => f.click(); if (bs[1]) bs[1].onclick = () => { blur(); next(); }; f.onchange = () => f.files[0] && take(f.files[0]); return [b, two];
    },
    voice(s) {
      const v = st.voice, b = el(`<div class="block mic up"><button type="button" aria-label="${v ? S.play : S.rec}">${v ? PLAY : MIC}</button><div><b>${v ? S.got : S.rec}</b><small>${v ? Math.max(1, Math.round(v.sec)) + (EN ? ' s' : ' 秒') : S.max(s.max)}</small><i></i></div></div>`), two = el(`<div class="two">${v ? `<button type="button">${S.again}</button><button class="main" type="button">${S.keep}</button>` : `<button type="button">${S.next}</button>`}</div>`), bs = two.querySelectorAll('button');
      b.querySelector('button').onclick = () => (v ? hear(b) : record(b, s)); if (v) { bs[0].onclick = () => { st.voice = null; render(); }; bs[1].onclick = next; } else bs[0].onclick = () => { stopRec(true); next(); }; return [b, two];
    },
    look(s) { // 字体、相框（有的卡还有配色）放在一屏里，点哪个卡片上就换成哪个
      const cj = hasCJK(Object.values(values()).join('')), word = (cj ? [...who()].filter(hasCJK).slice(0, 2).join('') || '祝福' : who().split(/[\s,&]/)[0].slice(0, 6) || 'Hello'), g = el(`<div class="look up"></div>`);
      const strip = (id, label, list, cur, pick) => { const p = el(`<p>${label}</p>`), d = el(`<div class="strip ${id}" role="group" aria-label="${label}">${list.map(([k, h, n]) => `<button type="button" data-v="${k}">${h}<span>${n}</span></button>`).join('')}</div>`), mark = () => [...d.children].forEach(b => { b.className = b.dataset.v === cur() ? 'on' : ''; b.setAttribute('aria-pressed', b.dataset.v === cur()); }); [...d.children].forEach(b => (b.onclick = () => { st.look = id; pick(b.dataset.v); mark(); LAID.clear(); rects = {}; name(); paint(); aim(); save(); })); mark(); g.append(p, d); };
      if (C.fonts.length > 1) strip('font', EN ? 'Font' : '字体', C.fonts.map(f => [f[0], `<b style='font-family:${stack(f)}'>${esc(word)}</b>`, tr(cj ? f[4] : f[3])]), () => pen()[0], f => { st.font = f; need(); });
      if (C.frames.length > 1) strip('frame', EN ? 'Frame' : '相框', C.frames.map(({ id: f, name: n }) => [f, `<u style="background-image:url(${B('cover.jpg')})">${f === 'none' ? '' : `<img alt="" src="${frame(f)}">`}</u>`, esc(tr(n))]), framed, f => { st.frame = f; });
      if (s.palette) strip('palette', EN ? 'Colour' : '配色', s.palette.map(([k, c, n]) => [k, `<s style="background:${c}"></s>`, esc(tr(n))]), pal, k => { st.palette = k; if (reelOf() !== film.dataset.from) { reel(); scene(s.t, s.still); } });
      need(C.fonts.map(f => [cj ? f[2] : f[1], word])); const d = el(`<div class="two"><button class="main" type="button">${S.take}</button></div>`); d.firstElementChild.onclick = next; return [g, d];
    },
  };
  const MIC = '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>', PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>', STOP = '<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor"/></svg>';
  const row = r => `<label class="r"><span>${esc(tr(r.label))}</span><input id="in-${r.k}" data-k="${r.k}" maxlength="${r.max}" autocomplete="off" autocapitalize="words" placeholder="${esc(tr(r.ex).replace('{to}', who()))}" enterkeyhint="next"><em></em></label>`;
  function wire(b, s, done) {
    const ins = [...b.querySelectorAll('input[data-k]')]; ins.forEach((x, i) => {
      const r = s.rows[i], n = x.nextElementSibling, count = () => { const l = x.value.length; n.textContent = l > r.max * .75 ? `${l}/${r.max}` : ''; n.className = l >= r.max ? 'full' : ''; }; x.value = get(r.k); count(); if (i === ins.length - 1) x.enterKeyHint = 'done';
      x.addEventListener('input', () => { set(r.k, x.value); count(); x.parentNode.classList.remove('bad'); changed(); }); x.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); ins[i + 1] ? ins[i + 1].focus() : done(); } });
    }); const ok = b.querySelector('.ok'); if (ok) ok.onclick = done;
  }
  function check(s, b) { const r = s.rows.find(r => r.req && !get(r.k).trim()); if (!r) return true; const x = b.querySelector(`#in-${r.k}`), l = x.parentNode; l.classList.remove('bad'); void l.offsetWidth; l.classList.add('bad'); x.focus(); return false; }
  function done() { // 最后一屏：想改哪里点哪里，改完直接回来
    const list = all(), g = el(`<div class="chips n${list.length > 6 ? 5 : list.length}">${list.map((s, i) => `<button type="button" data-i="${i}">${esc(tr(s.name))}</button>`).join('')}</div>`), r = el(`<button class="replay" type="button">${S.replay}</button>`), b = el(`<button class="big" type="button"><span class="go">${S.make}<small>${o.price} Spark</small></span></button>`);
    [...g.children].forEach((x, i) => (x.onclick = () => { st.from = 1; show(i < FINAL() ? i : i + 1, { quiet: 1 }); })); r.onclick = roll; b.onclick = make; return o.user().signedIn || !o.gift ? [r, g, b] : [r, g, b, el(`<p class="gift">${esc(tr(o.gift))}</p>`)];
  }
  const ask2 = (t, p, yes, go) => { const b = el(`<div class="up"><div class="pay"><b>${t}</b><p>${p}</p></div><div class="two"><button type="button">${S.edit}</button><button class="main" type="button">${yes}</button></div></div>`), [a, z] = b.querySelectorAll('button'); a.onclick = back; z.onclick = go; return [b]; };
  const SHEET = {
    short() { return ask2(S.short, S.left(Math.max(0, Math.floor(o.user().balance || 0))), S.topup, () => o.topup()); },
    make() { return [el(`<div class="up job"><p class="by"><img alt="" src="${B('cover.jpg')}"><span role="status">${S.making}</span></p><p class="num"><b>0%</b><span></span></p><div class="bar" role="progressbar" aria-label="${S.making}" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>`)]; },
    got() { // iPhone 上还没存进相册时，先把“存”放亮；存好了，或者已经自动存了，就把“分享”放亮
      const link = o.canShare(), keep = !link || (PHONE && !clip.saved), b = el(`<div class="up"><div class="two even"><button${keep ? ' class="main"' : ''} type="button">${PHONE ? S.album : clip.saved ? S.dl2 : S.dl}</button>${link ? `<button class="share${keep ? '' : ' main'}" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8M6 11.5H5v9h14v-9h-1"/></svg>${S.share}</button>` : ''}</div></div>`), [z, h] = b.querySelectorAll('button'); z.onclick = () => store(false); if (h) h.onclick = send;
      const r = el(`<div class="replays"><button class="replay" type="button">${S.replay}</button><button class="replay" type="button">${S.edit}</button></div>`), [p, a] = r.children; p.onclick = () => { out.currentTime = 0; out.play().catch(() => {}); }; a.onclick = back; return [r, b];
    },
    link() { // 分享：先生成链接，好了再复制
      if (!clip.link) { const b = el(`<div class="up job"><p class="by"><span role="status">${S.linking}</span></p><p class="num"><b></b></p><div class="bar" role="progressbar" aria-label="${S.linking}" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>`); linked(b); return [b]; }
      const b = el(`<div class="up"><input class="link" type="text" readonly aria-label="${S.linked}"><div class="two"><button class="main" type="button">${S.copy}</button></div></div>`), x = b.querySelector('input'), y = b.querySelector('button'); x.value = clip.link; x.onclick = y.onclick = () => copy(x, y); return [b];
    },
  };

  /* 制作：就在这台手机里做，卡片上显示做到百分之几，做完直接存 */
  const out = $('#out'), mk = $('#mk'), PHONE = /iPhone|iPad/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1); let clip = null, job = 0; const PRICE = o.price, FIRST = .4, ROLL = 4600; // 写字放照片占进度的四成；逐帧合成至少放慢到 4.6 秒，手机本来就慢的不再等
  const order = () => JSON.stringify([C.id, values(), pen()[0], framed(), (st.voice || {}).url, (st.photo || {}).src, st.raw, pal()]), head = (t, s) => { $('#title').textContent = t; $('#sub').textContent = s; $('#sub').hidden = !s; };
  function compose(rim, v, photo = kit.photo, cj) { // 一帧画面：底片、字和照片、相框
    const f = framed(), [hx, hy, hw, hh] = hole(), [x, y, w, h] = rimOf(f).inner, W = MOVIE.W, H = MOVIE.H, k = W / 1080;
    return (g, src, t) => {
      g.setTransform(1, 0, 0, 1, 0, 0); g.save(); if (rim) { g.beginPath(); g.rect(x * k, y * k, w * k, h * k); g.clip(); } g.drawImage(src, hx * W, hy * H, hw * W, hh * H); g.translate(hx * W, hy * H); g.scale(hw * W / C.w, hh * H / C.h); draw(g, t, v, photo, cj); g.restore();
      if (rim) g.drawImage(rim, 0, 0, W, H); if (f === 'polaroid') { g.save(); g.font = `${W * .1}px ${stack(pen())}`; g.fillStyle = '#2b2622'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(v.to ? nameOf(v.to) : tr(C.name), W / 2, H * .921, W * .92); g.restore(); }
    };
  }
  /* 谁在做：商家那边真的接了单，才写上名字和头像；没接、没接上就只写正在制作，也不耽误合成 */
  const ids = {}, idOf = key => (ids[key] ||= crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());
  async function taken(key, me) {
    const m = await Promise.resolve(o.accept({ id: idOf(key), slug: C.slug })).catch(() => null), p = $('.by'); if (!m || !m.name || !p || me !== job) return;
    p.innerHTML = `${m.avatar ? `<img alt="" src="${esc(m.avatar)}">` : `<b>${esc(m.name[0])}</b>`}<span role="status">${esc(S.by(m.name))}</span>`; p.className = 'by on'; $('#hand b').textContent = m.name;
  }
  /* 制作动画：光标在卡上一项一项写字、放照片，放的就是用户填的内容。每一步画“没有这一项”和“有这一项”两张，不一样的地方就是要写的地方 */
  const rest = ms => new Promise(r => setTimeout(r, ms)), ease = x => (x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2), RANK = { to: 0, msg: 1, sign: 2, photo: 3 };
  function spots(a, b) { // 两张图不一样的地方，按行分开
    const read = c => { pg.setTransform(1, 0, 0, 1, 0, 0); pg.drawImage(c, 0, 0, 270, 480); return pg.getImageData(0, 0, 270, 480).data; }, p = read(a), q = read(b), rows = [];
    for (let y = 0; y < 480; y++) { let x0 = 270, x1 = -1; for (let x = 0; x < 270; x++) { const i = (y * 270 + x) * 4; if (Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]) > 40) { if (x < x0) x0 = x; x1 = x; } } if (x1 < 0) continue; const l = rows[rows.length - 1]; if (l && (y - l[3] <= 2 || l[3] - l[1] < 5)) { l[0] = Math.min(l[0], x0); l[2] = Math.max(l[2], x1); l[3] = y; } else rows.push([x0, y, x1, y]); }
    return rows.map(([x0, y0, x1, y1]) => [Math.max(0, x0 - 2) / 270, Math.max(0, y0 - 2) / 480, Math.min(270, x1 + 3) / 270, Math.min(480, y1 + 3) / 480]);
  }
  async function plan(rim, v) {
    const cj = zh(v), hid = new Set(), list = C.steps.filter(s => /text|wish|photo/.test(s.kind)).flatMap(s => [...(s.kind === 'photo' ? ['photo'] : []), ...(s.k ? [s.k] : []), ...(s.rows || []).map(r => r.k)].map(k => ({ k, t: s.t, still: s.still }))).sort((a, b) => a.t - b.t || (RANK[a.k] ?? 4) - (RANK[b.k] ?? 4)); list.forEach(f => hid.add(f.k));
    const view = async f => { const c = document.createElement('canvas'), w = { ...v }; c.width = MOVIE.W; c.height = MOVIE.H; hid.forEach(k => k in w && (w[k] = hasCJK(w[k]) ? '\u3000' : ' ')); compose(rim, w, hid.has('photo') ? null : kit.photo, cj)(c.getContext('2d'), await img(still(f.still)), f.t); return c; };
    const out = []; let a = null, at = null; for (const f of list) { if (!a || at !== f.t) { a = await view(f); at = f.t; } hid.delete(f.k); const b = await view(f), l = spots(a, b); if (l.length) out.push({ k: f.k, a, b, box: [Math.min(...l.map(r => r[0])), l[0][1], Math.max(...l.map(r => r[2])), l[l.length - 1][3]], lines: f.k === 'photo' || l.length > 5 ? null : l }); a = b; await rest(0); }
    out.forEach(b => (b.sec = b.k === 'msg' ? 1.15 + .25 * Math.min(2, (b.lines || [0]).length - 1) : b.k === 'photo' ? 1.2 : b.k in RANK ? .95 : .7)); const all = out.reduce((n, b) => n + b.sec, 0), k = Math.min(1, 4 / all); out.forEach(b => (b.sec *= k)); return out;
  }
  function craft(beats, off, tell) { // 返回 { sec 一共几秒, part() 做到几成, done 做完 }
    const m = mk.getContext('2d'), W = mk.width, H = mk.height, hand = $('#hand'), pick = $('#pick'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, sec = beats.reduce((n, b) => n + b.sec, 0) + .35, t0 = performance.now(), part = () => Math.min(1, (performance.now() - t0) / 1000 / sec); let from = [.86, 1.02], was = -1;
    const patch = (c, [x0, y0, x1, y1], dx = 0) => { const x = x0 * W, y = y0 * H, w = (x1 - x0) * W, h = (y1 - y0) * H; if (w > 1 && h > 1) m.drawImage(c, x, y, w, h, x + dx, y, w, h); }, put = ([x, y]) => { hand.style.left = x * 100 + '%'; hand.style.top = y * 100 + '%'; hand.classList.toggle('flip', x > .5); };
    const tick = () => {
      if (off()) return; let t = (performance.now() - t0) / 1000, i = 0; while (i < beats.length && t > beats[i].sec) t -= beats[i++].sec; const b = beats[i]; tell(part(), b);
      if (!b) { m.drawImage(beats[beats.length - 1].b, 0, 0, W, H); hand.className = ''; pick.className = ''; return part() < 1 ? requestAnimationFrame(tick) : 0; }
      const go = Math.min(1, t / (b.sec * .3)), e = Math.max(0, Math.min(1, (t / b.sec - .3) / .6)), [x0, y0, x1, y1] = b.box; let to;
      if (was !== i) { if (was >= 0) from = beats[was].end; was = i; Object.assign(pick.style, { left: (x0 - .012) * 100 + '%', top: (y0 - .006) * 100 + '%', width: (x1 - x0 + .024) * 100 + '%', height: (y1 - y0 + .012) * 100 + '%' }); }
      m.globalAlpha = 1; m.drawImage(b.a, 0, 0, W, H);
      if (b.lines) { const len = b.lines.map(l => l[2] - l[0]), sum = len.reduce((n, x) => n + x, 0); let s = e * sum; to = [b.lines[0][0], b.lines[0][3] - .006]; b.end = [b.lines[len.length - 1][2], b.lines[len.length - 1][3] - .006]; b.lines.forEach((l, j) => { const w = Math.max(0, Math.min(len[j], s)); s -= len[j]; if (w <= 0) return; patch(b.b, [l[0], l[1], l[0] + w, l[3]]); to = [l[0] + w, l[3] - .006 - Math.abs(Math.sin(t * 26)) * .006]; }); }
      else { const q = ease(e), c = [(x0 + x1) / 2, (y0 + y1) / 2]; m.globalAlpha = q; patch(b.b, b.box, (1 - q) * W * .12); m.globalAlpha = 1; to = [c[0] + (1 - q) * .12, c[1]]; b.end = c; }
      if (e >= 1) m.drawImage(b.b, 0, 0, W, H);
      const g = ease(go); put([from[0] + (to[0] - from[0]) * g, from[1] + (to[1] - from[1]) * g]); if (!calm) hand.classList.add('on'); pick.className = go >= .7 && e < 1 ? 'on' : ''; requestAnimationFrame(tick);
    };
    tick(); return { part, done: rest(sec * 1000) };
  }
  let want = false; const login = () => { want = true; o.login(); }; // 没登录就直接开网站的登录框，登录好接着导出；没登录就关掉了，网站再设一次 user，就不等了
  async function make() { // 只有导出要登录、收 50 Spark；内容没改，再点一次不重做也不再收
    const key = order(); if (clip && clip.key === key) return settle(); const u = o.user(); if (!u.signedIn) return login(); if (u.balance !== null && u.balance < PRICE) { st.sheet = 'short'; render(); return aim(); } const me = ++job, off = () => me !== job, Ctx = window.AudioContext || window.webkitAudioContext, ac = new Ctx(), v = values(), at = (C.voice || {}).at, m = mk.getContext('2d'); if (ac.resume) ac.resume().catch(() => {});
    film.pause(); $('#still').src = still(C.last.still); m.clearRect(0, 0, mk.width, mk.height); st.sheet = 'make'; app.classList.add('making'); $('#hand').className = $('#pick').className = ''; $('#hand b').textContent = ''; head(v.to ? S.to + v.to : tr(C.name), S.wait); render(); aim(); taken(key, me);
    const bar = foot.querySelector('.bar'), num = foot.querySelector('.num b'), at100 = x => { const p = (top100 = Math.max(top100, x)), n = Math.round(p * 100); num.textContent = n + '%'; bar.firstElementChild.style.width = p * 100 + '%'; bar.setAttribute('aria-valuenow', n); }, doing = foot.querySelector('.num span'); let seen = 0, t0 = 0, top100 = 0;
    try {
      await need(); await document.fonts.ready;
      const rim = framed() === 'none' ? null : await img(frame(framed())), beats = await plan(rim, v).catch(e => (console.warn('plan', e), [])); if (off()) return;
      const act = beats.length ? craft(beats, off, (p, x) => { at100(p * FIRST); doing.textContent = x ? S.doing[x.k] || S.doing.text : ''; }) : { part: () => 1, done: Promise.resolve() };
      const b = await MOVIE.make({ ready: act.done.then(() => { t0 = performance.now(); }), early: p => !document.hidden && performance.now() - t0 < p * ROLL,  src: reelOf(), audio: B(C.base.audio || 'base.mp3'), voice: st.voice ? { url: st.voice.url, at, sec: st.voice.sec } : null, hold: C.hold, ac, off, paint: compose(rim, v), progress: (p, c) => { if (off() || act.part() < 1) return; at100(FIRST + p * (1 - FIRST)); doing.textContent = S.doing.film; const n = performance.now(); if (n - seen > 30) { seen = n; m.drawImage(c, 0, 0, mk.width, mk.height); } } });
      if (off()) return; at100(1); foot.querySelector('.by span').textContent = S.made; foot.querySelector('.job').classList.add('full'); clip = { key, blob: b, url: URL.createObjectURL(b), saved: false, paid: false, slug: C.slug, order: brief(v) }; await new Promise(r => setTimeout(r, 600)); if (off()) return; settle();
    } catch (e) { if (off() || e.code === 'off') return; console.warn('make', e); leave(); toast(e.code === 'no' ? S.cant : S.cut); } finally { ac.close().catch(() => {}); }
  }
  /* 做完才扣：导出中断不收钱。同一份内容只收一次（id 不变，服务器照它去重） */
  async function settle() {
    const c = clip; if (!c.paid) { c.id ||= idOf(c.key); const r = await o.charge({ id: c.id, slug: c.slug, price: PRICE, brief: c.order.values, files: c.order.files }).catch(() => 'fail'); if (c !== clip) return; if (r !== 'ok') { leave(); if (r === 'login') login(); else if (r === 'short') { st.sheet = 'short'; render(); aim(); } else toast(S.nopay); return; } c.paid = true; }
    const first = !c.saved; got(); if (first) store(true); o.fire('exported', { slug: c.slug, id: c.id });
  }
  /* 接单表单要的内容：字段名就是 card.json 里的名字 */
  function brief(v) {
    const look = C.steps.some(s => s.kind === 'look'), values = Object.fromEntries(Object.keys(F).filter(k => F[k].type !== 'photo' && v[k]).map(k => [k, String(v[k]).slice(0, F[k].max || 60)])); if (look) { values.font = pen()[0]; values.frame = framed(); if (C.palettes) values.palette = pal(); }
    return { values, files: { photo: st.photo ? st.photo.src : null, voice: st.voice ? st.voice.blob : null } };
  }
  function got() { st.sheet = 'got'; app.classList.remove('making'); app.classList.add('got'); if (out.src !== clip.url) out.src = clip.url; out.currentTime = 0; out.muted = false; out.play().catch(() => { out.muted = true; out.play().catch(() => {}); }); stage2('got'); }
  function stage2(k) { st.sheet = k; k === 'got' ? head(S.got2, clip.saved ? S.saved : PHONE ? S.tap : '') : head(clip.link ? S.linked : S.sharing, S.linksub); render(); aim(); } // 成片屏和分享屏来回换，片子不断
  function leave() { job++; out.pause(); app.classList.remove('making', 'got'); st.sheet = ''; head(S.end, S.endsub); render(); aim(); }
  /* 存：安卓和电脑做完就自动下载；iPhone 要自己点一下，才能进相册 */
  const ask = (name, blob) => new Promise(y => { if (parent === self) return y('none'); const c = new MessageChannel(), t = setTimeout(() => y('none'), 1200); c.port1.onmessage = e => { clearTimeout(t); if (e.data !== 'wait') y(e.data); }; try { parent.postMessage({ save: name, blob }, '*', [c.port2]); } catch (e) { y('none'); } }); // 放在预览页里时，请外面那层来存
  const named = () => `solgrid-${C.id}.mp4`, pack = () => new File([clip.blob], named(), { type: 'video/mp4' }), can = f => !!(navigator.share && navigator.canShare && navigator.canShare({ files: [f] }));
  /* 分享：把成片的网址给用户，对方点开就进网站。链接由网站给（share），同一张卡只生成一次；生成时可以先退回去，好了再点就直接复制 */
  const linked = (b = foot.querySelector('.job')) => { const p = clip.up, i = b && b.querySelector('.bar'); if (!i) return; b.classList.toggle('idle', p === undefined); if (p === undefined) return; const n = Math.round(p * 100); b.querySelector('.num b').textContent = n + '%'; i.firstElementChild.style.width = n + '%'; i.setAttribute('aria-valuenow', n); };
  async function send() {
    const c = clip; stage2('link'); if (c.link || c.busy) return; c.busy = true; c.up = undefined; const live = () => c === clip && st.sheet === 'link';
    const tell = p => { if (!c.busy || !(p >= 0)) return; c.up = Math.max(c.up || 0, Math.min(.99, p)); if (live()) linked(); }; // 网站不报进度，就只显示正在进行，不编数字
    let url = null; try { url = await o.share({ id: c.id, slug: c.slug, file: pack(), report: tell }); } catch (e) { console.warn('share', e); }
    if (!/^https?:\/\//.test(url || '')) { c.busy = false; if (live()) { stage2('got'); toast(S.nolink); } return; }
    if (c.up !== undefined && live()) { c.up = 1; linked(); await rest(450); } c.busy = false; c.link = url; if (live()) stage2('link');
  }
  async function copy(x, b) {
    let ok = false; try { await navigator.clipboard.writeText(clip.link); ok = true; } catch (e) { x.focus(); x.select(); x.setSelectionRange(0, x.value.length); try { ok = document.execCommand('copy'); } catch (e) {} } // App 自带的浏览器常常不给剪贴板权限，换老办法再试一次
    if (!ok) return toast(S.nocopy); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19.5 7.5"/></svg><span role="status">${S.copied}</span>`; b.classList.add('done'); clearTimeout(copy.t); copy.t = setTimeout(() => { b.textContent = S.copy; b.classList.remove('done'); }, 2400); o.fire('shared', { slug: clip.slug, id: clip.id, url: clip.link });
  }
  async function store(auto) {
    const c = clip, name = named(), file = pack(), sheet = PHONE && can(file), ok = () => { c.saved = true; if (st.sheet === 'got') { head(S.got2, S.saved); render(); } };
    if (sheet && self === top) { if (auto) return; try { await navigator.share({ files: [file] }); return ok(); } catch (e) { if (/Abort|InvalidState/.test(e.name)) return; } } // 系统不让分享，就改成下载
    const r = await ask(name, c.blob); if (r === 'ok') return ok(); if (r !== 'none') return; if (PHONE && auto) return; const a = document.createElement('a'); a.href = c.url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); ok();
  }

  function render() { stopRec(true); const s = step(); foot.replaceChildren(...(st.sheet ? SHEET[st.sheet]() : s ? VIEW[s.kind](s) : done())); $('#back').setAttribute('aria-label', S.back); }
  function changed() { name(); paint(); clearTimeout(changed.t); changed.t = setTimeout(() => { rects = {}; aim(); save(); }, 260); }
  const frame = f => (rimOf(f).file ? B(rimOf(f).file) : 'data:image/svg+xml,' + encodeURIComponent(frameSVG(f)));
  function name() { need(); const f = framed(), p = $('#forname'); $('#frame').hidden = f === 'none'; root.querySelectorAll('.edge').forEach(e => (e.hidden = f !== 'none')); if (f !== 'none') $('#frame').src = frame(f); p.hidden = f !== 'polaroid'; p.textContent = who() ? nameOf(who()) : tr(C.name); p.style.fontFamily = stack(pen()); }

  /* 照片：缩到 1400 像素以内再用，只留在这台设备上 */
  function take(file) {
    const url = URL.createObjectURL(file); img(url).then(i => { const k = Math.min(1, 1400 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return img(c.toDataURL('image/jpeg', .88)); })
      .then(i => { URL.revokeObjectURL(url); st.photo = kit.photo = i; st.raw = false; rects = {}; render(); paint(); aim(); }, () => toast(S.bad));
  }

  /* 录音 */
  let mic = null; const voice = new Audio();
  async function record(b, s) {
    if (mic) return mic.stop(); let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return toast(S.nomic); }
    const bits = [], m = (mic = new MediaRecorder(stream)), t0 = performance.now(), btn = b.querySelector('button'), bar = b.querySelector('i'), sec = () => Math.min(s.max, (performance.now() - t0) / 1000); b.classList.add('rec'); btn.innerHTML = STOP; b.querySelector('b').textContent = S.on;
    const tick = () => { if (mic !== m) return; bar.style.setProperty('--p', sec() / s.max * 100 + '%'); b.querySelector('small').textContent = `${sec().toFixed(1)} / ${s.max}`; if (sec() >= s.max) return m.stop(); requestAnimationFrame(tick); };
    m.ondataavailable = e => e.data.size && bits.push(e.data); m.onstop = () => { stream.getTracks().forEach(t => t.stop()); const n = sec(); mic = null; if (m.drop || n < .5) return m.drop || render(); const blob = new Blob(bits, { type: m.mimeType }); st.voice = { blob, url: URL.createObjectURL(blob), sec: n }; render(); }; m.start(); tick();
  }
  function stopRec(drop) { voice.pause(); if (mic) { mic.drop = drop; const m = mic; mic = null; try { m.stop(); } catch (e) {} } }
  function hear(b) { voice.src = st.voice.url; voice.currentTime = 0; voice.play().catch(() => {}); voice.ontimeupdate = () => b.querySelector('i').style.setProperty('--p', Math.min(100, voice.currentTime / st.voice.sec * 100) + '%'); }

  /* 放一遍完整的片子，字和照片跟着片子走；录音在自己的位置响起 */
  let raf = 0;
  function roll() {
    stopLead(); const v = C.steps.find(s => s.kind === 'voice'); let said = false, still = 0, at = -1, over = 0; st.play = true; app.classList.add('playing'); $('#skip').hidden = false; aim(); film.muted = false; film.volume = 1; film.currentTime = 0; film.play().catch(() => { film.muted = true; film.play().catch(finish); });
    const tick = () => {
      if (!st.play) return; const t = film.currentTime; if (t > .02) { film.className = 'on'; st.T = t; now(); } if (v && st.voice && !said && t >= v.at) { said = true; film.volume = .3; voice.ontimeupdate = null; voice.src = st.voice.url; voice.currentTime = 0; voice.play().catch(() => {}); voice.onended = () => (film.volume = 1); }
      still = t === at ? still + 1 : 0; at = t; if (film.ended) { over ||= performance.now(); st.T = t + (performance.now() - over) / 1000; now(); if (st.T >= t + (C.hold || 0) && (!st.voice || voice.paused || voice.ended)) return finish(); } else if (still > 480) return finish(); raf = requestAnimationFrame(tick);
    }; raf = requestAnimationFrame(tick);
  }
  function finish() { if (!st.play) return; st.play = false; cancelAnimationFrame(raf); voice.pause(); $('#skip').hidden = true; app.classList.remove('playing'); scene(C.last.t, C.last.still); $('#still').src = still(C.last.still); aim(); }

  /* 尺寸和键盘：键盘弹出来，整页缩到键盘上面，卡片跟着推近 */
  const vv = window.visualViewport; let guess = 0;
  function size() { const typing = app.classList.contains('typing'), full = window.innerHeight; if (!isMobile()) { app.style.removeProperty('--h'); app.style.top = ''; app.classList.remove('tight'); return aim(); } let h = vv ? vv.height : full; if (typing && coarse && h > full * .8) h = guess ? full * .55 : h; app.style.setProperty('--h', Math.round(h) + 'px'); app.style.top = vv ? vv.offsetTop + 'px' : 0; app.classList.toggle('tight', tight()); aim(); }
  on(app, 'scroll', () => { app.scrollTop = app.scrollLeft = 0; }); // 老浏览器不认 overflow:clip，被滚偏了就拉回来
  on(window, 'resize', size); if (vv) { on(vv, 'resize', size); on(vv, 'scroll', size); }
  foot.addEventListener('focusin', e => { if (!/INPUT|TEXTAREA/.test(e.target.tagName) || e.target.type === 'file' || e.target.readOnly || !isMobile()) return; app.classList.add('typing'); guess = coarse && self !== window.top; size(); });
  foot.addEventListener('focusout', () => setTimeout(() => { const a = root.activeElement; if (a && foot.contains(a) && /INPUT|TEXTAREA/.test(a.tagName)) return; app.classList.remove('typing'); guess = 0; size(); }, 60));
  foot.addEventListener('pointerdown', e => { if (e.target.closest('.ok,.main') && app.classList.contains('typing')) e.preventDefault(); });

  function toast(t) { const e = $('#toast'); e.textContent = t; e.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => (e.className = ''), 2200); }
  const reels = {}; // 整段先下载好再放：手机上跳到某一秒、来回放都稳
  function reel() { const u = reelOf(); film.dataset.from = u; film.removeAttribute('src'); (reels[u] ||= fetch(u).then(x => { if (!x.ok) throw 0; return x.blob(); }).then(b => URL.createObjectURL(new Blob([b], { type: 'video/mp4' }))).catch(() => u)).then(x => { if (film.dataset.from === u) film.src = x; }); }
  const KEY = 'solgrid-video-card:' + C.slug, KEEP = ['val', 'font', 'frame', 'palette'];
  function save() { try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(KEEP.map(k => [k, st[k]])))); } catch (e) {} }
  if (!o.fresh) try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  $('#back').onclick = back; $('#skip').textContent = S.skip; $('#skip').onclick = finish;
  size(); reel(); load.p = load(); name(); show(0, { jump: 1 });
  return { st, show, where, name, pic: () => shown, ready: () => Promise.all([load.p, need.p, img(shown)]).then(() => new Promise(y => requestAnimationFrame(() => requestAnimationFrame(y)))), // ready 给检查脚本用：图和字都到齐、画完了
     C, values, draw, make, brief: () => brief(values()),
    user() { const u = o.user(), go = want || st.sheet === 'short'; want = false; if (go && u.signedIn) { if (u.balance === null || u.balance >= PRICE) { st.sheet = ''; make(); } else { st.sheet = 'short'; render(); aim(); } } else if (!step() && !st.sheet) { render(); aim(); } }, // 登录好、充值好就接着导出
    stop() { job++; stopLead(); st.play = false; cancelAnimationFrame(raf); film.pause(); out.pause(); stopRec(true); } };
}
