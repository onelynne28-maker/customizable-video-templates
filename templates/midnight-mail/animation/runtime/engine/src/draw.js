// 照 card.json 里的 layers 把字、照片、图画到底片上。预览和导出用的是同一份代码，所以看到什么就导出什么。
// 坐标都在 card.json 的 canvas 尺寸里；时间都是片子的第几秒。

/* ---------- 字体 ---------- */
// 固定字体：[英文, 配哪款中文]。layer.font 写左边的名字；写 user 或不写，就跟着用户在“样式”那一步挑的走
const FACE = {
  serif: ['vc-bask', 'XM Song'], script: ['vc-vibes', 'XM Xing'], hand: ['vc-kalam', 'XM Kai'], round: ['vc-patrick', 'XM Yuan'], caveat: ['Caveat', 'XM Kai'], dancing: ['Dancing Script', 'XM Mao'], elegant: ['Cormorant', 'XM Song'],
  bold: ['vc-barlow', 'XM Yuan'], semi: ['vc-barlow-semi', 'XM Yuan'], mono: ['vc-plex', 'XM Song'],
};
const FONT_FILES = [['vc-patrick', 'PatrickHand.ttf'], ['vc-vibes', 'GreatVibes.ttf'], ['vc-bask', 'LibreBaskerville.ttf'], ['vc-kalam', 'Kalam.ttf'], ['vc-barlow', 'BarlowCondensed-ExtraBold.ttf'], ['vc-barlow-semi', 'BarlowCondensed-SemiBold.ttf'], ['vc-plex', 'IBMPlexMono-Bold.ttf'],
  ['Caveat', 'Caveat-500-normal.woff2'], ['Dancing Script', 'DancingScript-500-normal.woff2'], ['Great Vibes', 'GreatVibes.ttf'], ['Cormorant', 'CormorantGaramond-500-italic.woff2']];
// 五款中文各切成五十来片，浏览器只下载写到的字在的那几片
const CJK_ALL = new Set(CJK_CUT.join(''));
function registerFonts(base) {
  if (registerFonts.done) return; registerFonts.done = 1; const add = (f, file, d) => document.fonts.add(new FontFace(f, `url(${base}fonts/${file})`, d)), range = s => [...s].map(c => 'U+' + c.codePointAt(0).toString(16)).join();
  FONT_FILES.forEach(([f, file]) => add(f, file)); const cut = CJK_CUT.map(range);
  [['XM Xing', 'xing'], ['XM Mao', 'mao'], ['XM Song', 'song'], ['XM Kai', 'kai'], ['XM Yuan', 'yuan']].forEach(([f, k]) => cut.forEach((r, i) => add(f, `cjk/${k}-${i}.woff2`, { unicodeRange: r })));
  CJK_MORE.forEach((s, i) => add('XM Kai', `cjk/kai-${CJK_CUT.length + i}.woff2`, { unicodeRange: range(s) }));
}

/* ---------- 小工具 ---------- */
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), seg = (t, a, b) => (b > a ? clamp((t - a) / (b - a)) : +(t >= a)), DEG = Math.PI / 180;
const ease = x => 1 - (1 - x) ** 3, smooth = x => x * x * (3 - 2 * x), back = (x, s = 1.7) => { x -= 1; return x * x * ((s + 1) * x + s) + 1; };
const hasCJK = s => /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/.test(s);
const sizeOf = i => [i.naturalWidth || i.width, i.naturalHeight || i.height], layer = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
const scaleOf = ctx => { const m = ctx.getTransform(); return Math.hypot(m.a, m.b) || 1; };
const nameOf = to => (hasCJK(to) ? `送给 ${to}` : `For ${to}`);
// {to} 填的字；{to|dear} Dear Emma, ／ 亲爱的小雨：；{to|for} For Emma ／ 送给 小雨；{to|to} To Emma ／ 送给 小雨
const CALL = { dear: s => (hasCJK(s) ? `亲爱的${s}：` : `Dear ${s},`), for: s => (hasCJK(s) ? `送给 ${s}` : `For ${s}`), to: s => (hasCJK(s) ? `送给 ${s}` : `To ${s}`), upper: s => s.toUpperCase() };
const wording = (x, cj) => (typeof x === 'string' ? x : x ? (cj ? x.zh || x.en : x.en || x.zh) || '' : '');
const fillIn = (tpl, v, cj) => wording(tpl, cj).replace(/\{(\w+)(?:\|(\w+))?\}/g, (_, k, m) => { const s = v[k] === undefined ? '' : String(v[k]); return m && s.trim() ? (CALL[m] || (x => x))(s) : s; });

/* ---------- 排字：整句自动折行，在留好的格子里用放得下的最大字号 ---------- */
const STYLE = { fam: 'Caveat', cjk: 'XM Kai', ke: 1, kc: 1, own: false }; // 用户挑的字体；own = 自己挑过；ke、kc 把各款字的个头调成一样大
const REST = '"XM Kai","PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif';
function face(l, s) { const user = !l.font || l.font === 'user' || (l.follow && STYLE.own); if (user) return [STYLE.fam, STYLE.cjk, hasCJK(s) ? STYLE.kc : STYLE.ke]; const f = FACE[l.font] || FACE.serif; return [f[0], f[1], 1]; }
const setFont = (ctx, f, z) => { ctx.font = `${z * f[2]}px "${f[0]}","${f[1]}",${REST}`; };
const WORD = /\s+|[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef][，。！？、；：”’）》…]*|[^\s\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]+/g;
function flow(ctx, s, w) { // 英文按词、中文按字，标点不落在行首
  const out = []; for (const part of String(s).split('\n')) { let cur = ''; for (const x of part.trim().match(WORD) || []) { if (cur && !/^\s/.test(x) && ctx.measureText((cur + x).trimEnd()).width > w) { out.push(cur.trimEnd()); cur = x; } else if (cur || !/^\s/.test(x)) cur += /^\s/.test(x) ? ' ' : x; } if (cur.trim()) out.push(cur.trimEnd()); }
  return out;
}
const CUT = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('zh', { granularity: 'word' }) : null;
function breakCJK(ctx, s, w, n) { // 中文按词断行，尽量断在标点后面，几行长短差不多；断不成就返回 null
  if (!CUT || n < 2 || s.includes('\n')) return null; const u = [];
  for (const { segment: x } of CUT.segment(s)) { if (u.length && (/^[\s，。！？、：；…—～”’）》,.!?:;)]+$/.test(x) || /[“‘（《(]$/.test(u[u.length - 1]))) u[u.length - 1] += x; else u.push(x); }
  const N = u.length; if (N < n) return null; const wide = (i, j) => ctx.measureText(u.slice(i, j).join('').trim()).width, aim = wide(0, N) / n, memo = {};
  const best = (i, k) => { const id = i + '/' + k; if (memo[id]) return memo[id]; let r = [1e9, []]; for (let j = i + 1; j <= N - k + 1; j++) { if (k === 1) j = N; const x = wide(i, j); if (x > w) break; const c = ((x - aim) / aim) ** 2 + (j === N || /[，。！？、；,.!?;]\s*$/.test(u[j - 1]) ? 0 : .12), q = k === 1 ? [0, []] : best(j, k - 1); if (c + q[0] < r[0]) r = [c + q[0], [u.slice(i, j).join('').trim(), ...q[1]]]; } return (memo[id] = r); };
  const r = best(0, n); return r[0] < 1e8 ? r[1] : null;
}
const LAID = new Map(), TIGHT = new Set(); // LAID：同一句话不用每帧重算，字体加载好以后要清掉。TIGHT：缩到最小还放不下的，给检查脚本看
function lay(ctx, l, s) {
  const f = face(l, s), [, , w, h] = l.box, lh = l.line || 1.2, one = l.lines === 1, min = l.min || Math.max(12, l.size * .32), key = [...f, s, w, h, l.size, min, lh, one].join('|'); if (LAID.has(key)) return LAID.get(key); let z = l.size, a = [], ok = false;
  for (; z >= min; z -= 1) { setFont(ctx, f, z); a = one ? [s.replace(/\s*\n\s*/g, ' ').trim()] : flow(ctx, s, w); if ((one || a.length * z * lh <= h) && a.every(x => ctx.measureText(x).width <= w)) { ok = true; break; } } z = Math.max(z, min); setFont(ctx, f, z);
  if (!ok) { TIGHT.add(s); if (one) { z *= Math.min(1, w / ctx.measureText(a[0]).width); setFont(ctx, f, z); } } const nice = !one && hasCJK(s) && breakCJK(ctx, String(s).trim(), w, a.length);
  if (nice) a = nice; else if (a.length > 1) { let p = w * .3, q = w; for (let i = 0; i < 8; i++) { const m = (p + q) / 2, r = flow(ctx, s, m); if (r.length <= a.length && r.every(x => ctx.measureText(x).width <= m)) q = m; else p = m; } a = flow(ctx, s, q); } // 英文把几行调得差不多长
  const r = { z, l: a, f, step: z * lh, ok }; if (LAID.size > 500) LAID.clear(); LAID.set(key, r); return r;
}
function put(ctx, s, x, y, side) { // x 按左中右对，y 是这一行的正中
  const m = ctx.measureText(s), a = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent, d = m.fontBoundingBoxDescent ?? m.actualBoundingBoxDescent; ctx.textAlign = side; ctx.textBaseline = 'alphabetic'; ctx.fillText(s, x, y + (a - d) / 2);
}
function wipe(ctx, s, x, y, side, p, f, z, paint) { // 手写：从左往右软边擦出
  if (p <= 0 || !s) return; setFont(ctx, f, z); if (p >= 1) { paint(ctx); return put(ctx, s, x, y, side); } const w = ctx.measureText(s).width, S = scaleOf(ctx), pad = z, left = side === 'right' ? x - w : side === 'center' ? x - w / 2 : x, c = layer((w + pad * 2) * S, z * 3 * S), g = c.getContext('2d'); g.scale(S, S);
  setFont(g, f, z); paint(g); put(g, s, pad, z * 1.5, 'left'); const e = pad + (w + 40) * p, m = g.createLinearGradient(e - 40, 0, e, 0); m.addColorStop(0, '#000'); m.addColorStop(1, 'rgba(0,0,0,0)'); g.globalCompositeOperation = 'destination-in'; g.fillStyle = m; g.fillRect(0, 0, w + pad * 2, z * 3); ctx.drawImage(c, left - pad, y - z * 1.5, w + pad * 2, z * 3);
}

/* ---------- 照片 ---------- */
// 照片框跟着照片的比例变，放进给定的区域居中；差得不多就修一点边填满，最多修掉 trim；上下要修时多留头顶那边。trim=1 就是照着框裁满
function slot(img, x, y, w, h, trim = .15) {
  if (!img) return { x, y, w, h }; const [iw, ih] = sizeOf(img), r = iw / ih, R = w / h, t = trim >= 1 ? R : r < R ? Math.min(R, r / (1 - trim)) : Math.max(R, r * (1 - trim)), sw = Math.min(iw, ih * t), sh = Math.min(ih, iw / t), fw = Math.min(w, h * t), fh = fw / t;
  return { x: x + (w - fw) / 2, y: y + (h - fh) / 2, w: fw, h: fh, sx: (iw - sw) / 2, sy: (ih - sh) * .3, sw, sh };
}
function mount(ctx, img, s, r = 0) { // 四边压一圈很淡的影子，照片就陷进纸里
  if (!img) return; ctx.save(); ctx.beginPath(); ctx.roundRect(s.x, s.y, s.w, s.h, r); ctx.clip(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, s.sx, s.sy, s.sw, s.sh, s.x, s.y, s.w, s.h);
  const e = Math.min(s.w, s.h) * .035; for (const [x0, y0, x1, y1, a] of [[s.x, s.y, s.x, s.y + e, .24], [s.x, s.y, s.x + e, s.y, .16], [s.x, s.y + s.h, s.x, s.y + s.h - e, .07], [s.x + s.w, s.y, s.x + s.w - e, s.y, .07]]) { const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(48,28,14,${a})`); g.addColorStop(1, 'rgba(48,28,14,0)'); ctx.fillStyle = g; ctx.fillRect(s.x, s.y, s.w, s.h); }
  ctx.restore();
}

/* ---------- 进场、退场、跟着底片走 ---------- */
// in.kind：fade 淡入 · rise 往上浮出 · drop 从上面落下 · pop 弹出 · zoom 由小变大 · stamp 盖章 · write 一行行写出来 · type 打字（后两种只给字用）
function moving(ctx, l, t, [cx, cy, h], fn) {
  const a = l.in, z = l.out; let al = l.alpha ?? 1, dy = 0, k = 1;
  if (a) { const p = seg(t, a.at, a.at + (a.for ?? .5)); if (p <= 0) return; if (a.kind === 'rise') { al *= smooth(p); dy = (1 - smooth(p)) * (a.from ?? 12); } else if (a.kind === 'drop') dy = -(1 - ease(p)) * (a.from ?? cy + h / 2 + 20); else if (a.kind === 'pop') { k = back(p); al *= Math.min(1, p * 4); } else if (a.kind === 'zoom') { k = .25 + .75 * ease(p); al *= Math.min(1, p * 2.5); } else if (a.kind === 'stamp') { k = 1.6 - .6 * ease(p); al *= Math.min(1, p * 3); } else if (!/write|type/.test(a.kind)) al *= smooth(p); }
  if (z) { const q = seg(t, z.at, z.at + (z.for ?? .4)); if (q >= 1) return; al *= 1 - q; }
  ctx.save(); ctx.globalAlpha *= al; if (dy || k !== 1 || l.rotate) { ctx.translate(cx, cy + dy); if (l.rotate) ctx.rotate(l.rotate * DEG); ctx.scale(k, k); ctx.translate(-cx, -cy); } fn(); ctx.restore();
}
// 四个角：corners 写 [左上, 右上, 左下, 右下] 四个点，一组东西就按透视贴进去；会动就写 track，每行 [秒, 四个角的 x y 共 8 个数]
function quadAt(l, t) {
  const T = l.track; if (l.corners) return l.corners; if (!T || !T.length || T[0].length < 9) return null; const full = r => [0, 1, 2, 3].map(i => [r[1 + i * 2], r[2 + i * 2]]); if (t <= T[0][0]) return full(T[0]); const i = T.findIndex(r => r[0] > t); if (i < 0) return full(T[T.length - 1]);
  const a = full(T[i - 1]), b = full(T[i]), p = seg(t, T[i - 1][0], T[i][0]); return a.map((v, j) => [v[0] + (b[j][0] - v[0]) * p, v[1] + (b[j][1] - v[1]) * p]);
}
function warp(ctx, c, Q) { // 透视：切成小格，每格用两个三角形贴上去
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = Q, dx1 = x1 - x3, dx2 = x2 - x3, sx = x0 - x1 + x3 - x2, dy1 = y1 - y3, dy2 = y2 - y3, sy = y0 - y1 + y3 - y2, D = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / D, h = (dx1 * sy - sx * dy1) / D, N = Math.abs(g) + Math.abs(h) < .02 ? 1 : 8, W = c.width, H = c.height;
  const at = (u, v) => { const w = g * u + h * v + 1; return [((x1 - x0 + g * x1) * u + (x2 - x0 + h * x2) * v + x0) / w, ((y1 - y0 + g * y1) * u + (y2 - y0 + h * y2) * v + y0) / w]; };
  const tri = (p, s) => { const [a, b, d] = p, [q, r, e] = s, den = (r[0] - q[0]) * (e[1] - q[1]) - (e[0] - q[0]) * (r[1] - q[1]), mx = (a[0] + b[0] + d[0]) / 3, my = (a[1] + b[1] + d[1]) / 3, m = i => [((b[i] - a[i]) * (e[1] - q[1]) - (d[i] - a[i]) * (r[1] - q[1])) / den, ((d[i] - a[i]) * (r[0] - q[0]) - (b[i] - a[i]) * (e[0] - q[0])) / den], X = m(0), Y = m(1);
    ctx.save(); ctx.beginPath(); p.forEach(([x, y], i) => { const l = Math.hypot(x - mx, y - my) || 1, k = 1 + .7 / l; ctx[i ? 'lineTo' : 'moveTo'](mx + (x - mx) * k, my + (y - my) * k); }); ctx.closePath(); ctx.clip(); ctx.transform(X[0], Y[0], X[1], Y[1], a[0] - X[0] * q[0] - X[1] * q[1], a[1] - Y[0] * q[0] - Y[1] * q[1]); ctx.drawImage(c, 0, 0); ctx.restore(); };
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const u = i / N, v = j / N, U = (i + 1) / N, V = (j + 1) / N, A = at(u, v), B = at(U, v), C = at(u, V), E = at(U, V), a = [u * W, v * H], b = [U * W, v * H], d = [u * W, V * H], e = [U * W, V * H]; tri([A, B, C], [a, b, d]); tri([B, E, C], [b, e, d]); }
}
function spot(l, t) { // track：[[秒, 中心x, 中心y, 缩放, 角度]…]，中间匀速补；没有 track 就用 center / scale / rotate
  const T = l.track; if (!T || !T.length) return [...l.center, l.scale ?? 1, l.rotate ?? 0]; const full = r => [r[1], r[2], r[3] ?? 1, r[4] ?? 0]; if (t <= T[0][0]) return full(T[0]); const i = T.findIndex(r => r[0] > t); if (i < 0) return full(T[T.length - 1]);
  const a = full(T[i - 1]), b = full(T[i]), p = seg(t, T[i - 1][0], T[i][0]); return a.map((v, j) => v + (b[j] - v) * p);
}
const shade = (ctx, s, S) => { if (!s) return; const o = s === true ? {} : s; ctx.shadowColor = o.color || 'rgba(0,0,0,.35)'; ctx.shadowBlur = (o.blur ?? 14) * S; ctx.shadowOffsetX = (o.x ?? 0) * S; ctx.shadowOffsetY = (o.y ?? 6) * S; }; // canvas 的影子不跟着缩放，要自己乘

const DRAW = {
  text(ctx, l, t, v, A) {
    let s = fillIn(l.text, v, A.cj); if (l.upper) s = s.toUpperCase(); if (!s.trim()) return; const [x, y, w, h] = l.box, side = l.align || 'center', m = lay(ctx, l, s), all = m.l.length * m.step, top = l.valign === 'top' ? y : l.valign === 'bottom' ? y + h - all : y + (h - all) / 2, px = side === 'left' ? x : side === 'right' ? x + w : x + w / 2, S = scaleOf(ctx);
    const p = l.in && /write|type/.test(l.in.kind) ? seg(t, l.in.at, l.in.at + (l.in.for ?? 1)) : 1, paint = g => { g.fillStyle = A.col(l.color); if (l.shadow) shade(g, l.shadow, scaleOf(g)); };
    if (A.seen) { const wide = Math.max(...m.l.map(q => (setFont(ctx, m.f, m.z), ctx.measureText(q).width))); A.seen({ text: s, z: m.z, ok: m.ok, lines: m.l.length, box: [side === 'left' ? px : side === 'right' ? px - wide : px - wide / 2, top, wide, all], key: typeof l.text === 'string' ? l.text : l.text.en }); }
    moving(ctx, l, t, [x + w / 2, y + h / 2, h], () => {
      if (l.glow) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = A.col(l.glow); setFont(ctx, m.f, m.z); for (const b of [48, 30, 14]) { ctx.shadowColor = A.col(l.glow); ctx.shadowBlur = b * S; m.l.forEach((q, i) => put(ctx, q, px, top + (i + .5) * m.step, side)); } ctx.restore(); }
      if (p < 1 && l.in.kind === 'write') { setFont(ctx, m.f, m.z); const len = m.l.map(q => ctx.measureText(q).width), sum = len.reduce((a, b) => a + b, 0); let go = p * sum; m.l.forEach((q, i) => { wipe(ctx, q, px, top + (i + .5) * m.step, side, len[i] ? clamp(go / len[i]) : 0, m.f, m.z, paint); go -= len[i]; }); return; }
      setFont(ctx, m.f, m.z); paint(ctx); let n = p < 1 ? Math.floor(m.l.join('').length * p) : 1e9; m.l.forEach((q, i) => { const part = q.slice(0, Math.max(0, n)); n -= q.length; if (part) put(ctx, part, px, top + (i + .5) * m.step, side); });
    });
  },
  photo(ctx, l, t, v, A) { // box 是连纸边在内最多占多大；paper 是照片外面那圈纸；tall 是竖照片可以往上多占多少
    let [x, y, w, h] = l.box; if (A.photo && l.tall) { const [iw, ih] = sizeOf(A.photo), more = l.tall * clamp((1 - iw / ih) / .2); y -= more; h += more; } const p = l.paper || {}, e = p.side ?? 0, top = p.top ?? e, bot = p.bottom ?? e, s = slot(A.photo, x + e, y + top, w - 2 * e, h - top - bot, l.fit === 'fill' ? 1 : .15), pw = Math.max(s.w + 2 * e, p.min || 0), ph = s.h + top + bot, px = s.x + s.w / 2 - pw / 2, py = s.y - top, S = scaleOf(ctx);
    moving(ctx, l, t, [px + pw / 2, py + ph / 2, ph], () => {
      if (p.color) { ctx.save(); shade(ctx, l.shadow, S); ctx.fillStyle = A.col(p.color); ctx.beginPath(); ctx.roundRect(px, py, pw, ph, p.radius || 0); ctx.fill(); ctx.restore(); if (p.stroke) { ctx.strokeStyle = A.col(p.stroke); ctx.lineWidth = p.width || 2; ctx.stroke(); } }
      mount(ctx, A.photo, s, l.radius || 0); if (l.caption) DRAW.text(ctx, { font: 'user', color: '#2b2622', ...l.caption, in: null, box: [px + 14, s.y + s.h + 4, pw - 28, bot - 8], lines: l.caption.lines ?? 1 }, t, v, A);
    });
  },
  image(ctx, l, t, v, A) { const i = A.img[l.file.replace('{palette}', v.palette)], [x, y, w, h] = l.box; if (i) moving(ctx, l, t, [x + w / 2, y + h / 2, h], () => { shade(ctx, l.shadow, scaleOf(ctx)); ctx.drawImage(i, x, y, w, h); }); },
  rect(ctx, l, t, v, A) { // fill 可以是一个颜色，也可以是 [上面的颜色, 下面的颜色]
    const [x, y, w, h] = l.box; moving(ctx, l, t, [x + w / 2, y + h / 2, h], () => { ctx.beginPath(); ctx.roundRect(x, y, w, h, l.radius || 0); if (l.fill) { ctx.save(); shade(ctx, l.shadow, scaleOf(ctx)); if (Array.isArray(l.fill)) { const g = ctx.createLinearGradient(0, y, 0, y + h); l.fill.forEach((c, i) => g.addColorStop(i / (l.fill.length - 1), A.col(c))); ctx.fillStyle = g; } else ctx.fillStyle = A.col(l.fill); ctx.fill(); ctx.restore(); } if (l.stroke) { ctx.setLineDash(l.dash || []); ctx.strokeStyle = A.col(l.stroke); ctx.lineWidth = l.width || 2; ctx.stroke(); ctx.setLineDash([]); } });
  },
  line(ctx, l, t, v, A) { const [x0, y0] = l.from, [x1, y1] = l.to; moving(ctx, l, t, [(x0 + x1) / 2, (y0 + y1) / 2, 0], () => { ctx.setLineDash(l.dash || []); ctx.strokeStyle = A.col(l.color); ctx.lineWidth = l.width || 2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.setLineDash([]); }); },
  group(ctx, l, t, v, A) { // 一组东西当成一张纸：里面的坐标从这张纸的左上角算；整张可以跟着底片里的东西走
    const quad = quadAt(l, t); if (quad) { // 贴在有透视的面上（翻开的卡、斜放的信）
      const [w, h] = l.size, S = scaleOf(ctx), side = Math.max(...[[0, 1, w], [2, 3, w], [0, 2, h], [1, 3, h]].map(([a, b, n]) => Math.hypot(quad[a][0] - quad[b][0], quad[a][1] - quad[b][1]) / n)), Q = Math.max(.2, S * side), xs = quad.map(p => p[0]), ys = quad.map(p => p[1]), x = Math.min(...xs) - 2, y = Math.min(...ys) - 2, W = Math.max(...xs) - x + 2, H = Math.max(...ys) - y + 2;
      return moving(ctx, l, t, [x + W / 2, y + H / 2, H], () => { const c = layer(w * Q, h * Q), g = c.getContext('2d'); g.scale(c.width / w, c.height / h); paintLayers(g, l.layers, t, v, { ...A, seen: A.seen && (b => A.seen({ ...b, in: [w, h], on: b.on || l, k: side * (b.k || 1) })) }); const o = layer(W * S, H * S), q = o.getContext('2d'); q.imageSmoothingQuality = 'high'; warp(q, c, quad.map(([a, b]) => [(a - x) * S, (b - y) * S])); shade(ctx, l.shadow, S); ctx.drawImage(o, x, y, W, H); });
    }
    const [w, h] = l.size, [cx, cy, k, deg] = spot(l, t), S = scaleOf(ctx), Q = S * Math.max(k, .2);
    moving(ctx, { ...l, rotate: 0 }, t, [cx, cy, h * k], () => { const c = layer(w * Q, h * Q), g = c.getContext('2d'); g.scale(Q, Q); paintLayers(g, l.layers, t, v, { ...A, seen: A.seen && (b => A.seen({ ...b, in: [w, h], on: b.on || l, k: k * (b.k || 1) })) }); ctx.save(); if (l.clip) { ctx.beginPath(); ctx.rect(...l.clip); ctx.clip(); } ctx.translate(cx, cy); ctx.rotate(deg * DEG); shade(ctx, l.shadow, S); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c, -w * k / 2, -h * k / 2, w * k, h * k); ctx.restore(); });
  },
};
// A：{ photo 照片, img 卡片自带的图, col(颜色名或色值), cj 用户写的是不是中文, seen 检查时回报每段字排成什么样 }
function paintLayers(ctx, layers, t, v, A) { for (const l of layers) { if (l.when && !String(v[l.when] || '').trim()) continue; const f = DRAW[l.type]; if (f) f(ctx, l, t, v, A); } }
