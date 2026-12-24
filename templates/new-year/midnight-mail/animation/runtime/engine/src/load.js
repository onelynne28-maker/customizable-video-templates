// 把商家写的 card.json 整理成界面要用的样子。写错了就直接说哪里不对，不猜
const T = (zh, en) => ({ zh, en }), NAME = { to: T('名字', 'Name'), sign: T('署名', 'From'), msg: T('祝福', 'Message'), photo: T('照片', 'Photo'), look: T('样式', 'Look'), voice: T('录音', 'Voice') };
// 五组字体，每组一款英文配一款中文：[id, 英文, 中文, 只写英文时叫什么, 写了中文时叫什么, 英文放大多少, 中文放大多少]
const FONTS = [['hand', 'Caveat', 'XM Kai', T('手写', 'Hand'), T('楷体', 'Kai'), 1.24, 1.02], ['script', 'Dancing Script', 'XM Mao', T('连笔', 'Script'), T('毛笔', 'Brush'), 1.08, 1.08], ['formal', 'Great Vibes', 'XM Xing', T('花体', 'Formal'), T('行书', 'Running'), 1.18, 1.18], ['elegant', 'Cormorant', 'XM Song', T('优雅', 'Elegant'), T('宋体', 'Serif'), 1.14, .96], ['round', 'vc-patrick', 'XM Yuan', T('圆润', 'Round'), T('圆体', 'Round'), 1.02, .98]];
function loadCard(J) {
  const bad = m => { throw new Error('card.json：' + m); }, has = (o, k, w) => (o && o[k] !== undefined ? o[k] : bad(`${w || ''}缺 ${k}`));
  const F = has(J, 'fields'), [w, h] = has(J, 'canvas'), base = has(J, 'base'), end = has(J, 'end'); if (Math.abs(w / h - 9 / 16) > .01) bad('canvas 要是 9:16');
  const varied = /\{palette\}/.test(base.video || ''), stillOf = t => `still/${+t}${varied ? '-{palette}' : ''}.jpg`; if (varied && !J.palettes) bad('base.video 里写了 {palette}，但没有 palettes'); // 每种配色一条底片
  const field = k => F[k] || bad(`fields 里没有 ${k}`), row = k => { const f = field(k); return { k, label: f.label || NAME[k] || T(k, k), ex: f.example ?? f.default ?? '', def: f.default, max: f.max || 24, req: f.required ? 1 : 0 }; };
  const step = (s, i) => {
    const fill = [].concat(has(s, 'fill', `steps 第 ${i + 1} 步`)), t = s.at ?? end, o = { t, still: stillOf(t), title: s.title, min: s.min, up: s.up, whole: s.whole, focus: s.focus };
    if (fill[0] === 'look') return { ...o, id: 'look', kind: 'look', name: s.name || NAME.look, title: s.title || (J.palettes ? T('挑字体、相框和配色', 'Font, frame, colour') : T('挑字体和相框', 'Font and frame')), palette: J.palettes ? Object.entries(J.palettes).map(([k, p]) => [k, p.dot, p.name]) : null };
    if (fill[0] === 'voice') { const v = has(J, 'voice', '有录音这一步，但'); return { ...o, t: s.at ?? v.at, still: stillOf(s.at ?? v.at), id: 'voice', kind: 'voice', name: s.name || NAME.voice, title: s.title || T('录一段话给 TA', 'Add your voice'), at: v.at, max: v.max }; }
    const photo = fill.find(k => field(k).type === 'photo'), wish = fill.find(k => F[k].wishes);
    if (photo) return { ...o, id: 'photo', kind: 'photo', name: s.name || F[photo].label || NAME.photo, title: s.title || T('放一张照片', 'Add a photo'), rows: fill.filter(k => k !== photo).map(row) };
    if (wish) return { ...o, id: wish, kind: 'wish', k: wish, name: s.name || F[wish].label || NAME.msg, title: s.title || T('挑一句祝福', 'Pick a message'), max: F[wish].max || 60, wishes: F[wish].wishes, hello: F[wish].hello };
    return { ...o, id: s.id || (fill[0] === 'to' ? 'names' : fill[0]), kind: 'text', name: s.name || (fill.length > 1 && fill[0] === 'to' ? T('名字', 'Names') : F[fill[0]].label || NAME[fill[0]] || T(fill[0], fill[0])), title: s.title || T('填一下', 'Fill this in'), rows: fill.map(row) };
  };
  const photo = Object.keys(F).find(k => F[k].type === 'photo'), font = (J.fonts || {}).default || 'hand', fonts = ((J.fonts || {}).choices || FONTS.map(f => f[0])).map(id => FONTS.find(f => f[0] === id) || bad(`没有叫 ${id} 的字体`)), files = new Set(); if (!fonts.some(f => f[0] === font)) bad('fonts.default 不在 choices 里');
  (function walk(l) { l.forEach(x => { if (x.type === 'image') { const f = has(x, 'file', 'image 层'); if (/\{palette\}/.test(f)) Object.keys(J.palettes || bad(`${f} 里写了 {palette}，但没有 palettes`)).forEach(k => files.add(f.replace('{palette}', k))); else files.add(f); } if (x.type === 'group') walk(has(x, 'layers', 'group 层')); if (!DRAW[x.type]) bad(`没有 ${x.type} 这种 layer`); }); })(has(J, 'layers'));
  const frames = (J.frames || ['none', 'polaroid', 'paper', 'gold']).map(f => { if (typeof f === 'string') return FRAMES[f] ? { id: f, name: FRAMES[f].name, inner: FRAMES[f].inner } : bad(`没有叫 ${f} 的相框`); return { ...f, inner: has(f, 'inner', '自己的相框') }; });
  return { slug: has(J, 'slug'), id: J.slug, name: J.name, price: J.price ?? 50, w, h, base, hold: base.hold || 0, fields: F, photo, tone: photo ? F[photo].tone || {} : 'none', sample: photo ? F[photo].sample : null, voice: J.voice || null, palettes: J.palettes || null, layers: J.layers, images: [...files], font, fonts, frames, last: { t: end, still: stillOf(end) }, steps: has(J, 'steps').map(step), extra: (J.more || []).map(step), hot: J.occasion || null };
}
// 网站的接单表单：字段名、字数、必填和 card.json 一致，不用手抄两遍
function briefSchema(J) {
  const en = x => (typeof x === 'string' ? x : x ? x.en || x.zh : ''), C = loadCard(J), out = [], add = (key, type, label, props, more) => out.push({ key, type, label, props, required: false, ...more });
  for (const s of [...C.steps, ...C.extra]) {
    if (s.kind === 'look') { add('font', 'select', 'Font', { options: C.fonts.map(f => ({ label: f[3].en, value: f[0] })) }, { defaultValue: C.font }); add('frame', 'select', 'Frame', { options: C.frames.map(f => ({ label: en(f.name), value: f.id })) }, { defaultValue: C.frames[0].id }); if (C.palettes) add('palette', 'select', 'Color Palette', { options: Object.entries(C.palettes).map(([k, p]) => ({ label: en(p.name), value: k })) }, { defaultValue: Object.keys(C.palettes)[0] }); continue; }
    if (s.kind === 'voice') { add('voice', 'audio-record', 'Optional Voice Greeting', { maxDuration: s.max }, { description: `Up to ${s.max} seconds.`, defaultValue: [] }); continue; }
    if (s.kind === 'photo') add(C.photo, 'upload', en(C.fields[C.photo].label) || 'Photo', { accept: ['image/*'], maxCount: 1 }, { required: !!C.fields[C.photo].required });
    if (s.kind === 'wish') add(s.k, 'textarea', en(C.fields[s.k].label) || 'Message', { rows: 3, maxLength: s.max, placeholder: C.fields[s.k].wishes.en[0] }, { required: !!C.fields[s.k].required, defaultValue: C.fields[s.k].wishes.en[0] });
    for (const r of s.rows || []) add(r.k, 'input', en(r.label), { maxLength: r.max, placeholder: en(r.ex) }, { required: !!r.req, ...(r.def !== undefined ? { defaultValue: en(r.def) } : {}) });
  }
  return { version: 1, fields: out };
}
