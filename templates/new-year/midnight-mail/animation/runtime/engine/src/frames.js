// 相框：卡片画面缩进中间的洞里，外面一圈换样式。画布 1080×1920，inner = [x, y, w, h] 是放画面的洞。
// 商家自己的相框：card.json 的 frames 里写 { id, name, inner, file }，file 是中间透明的 PNG 或 SVG（1080×1920）
const { FRAMES, frameSVG } = (function () {
  const W = 1080, H = 1920;
  const hole = ([x, y, w, h], r = 0) => `M0 0H${W}V${H}H0Z M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
  const rng = s => () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const F = {
    none: { name: { zh: '不加', en: 'None' }, inner: [0, 0, W, H], svg: () => '' },
    polaroid: { name: { zh: '拍立得', en: 'Instant' }, inner: [64, 64, 952, 1560], svg: o => {
      return `<defs><linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf8f1"/><stop offset="1" stop-color="#efe9dc"/></linearGradient></defs>
      <path d="${hole([64, 64, 952, 1560], 6)}" fill="url(#pp)" fill-rule="evenodd"/>
      <rect x="64" y="64" width="952" height="1560" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="3"/>`; } },
    paper: { name: { zh: '卡纸', en: 'Mat' }, inner: [90, 90, 900, 1740], svg: () => `
      <path d="${hole([90, 90, 900, 1740], 4)}" fill="#f4efe4" fill-rule="evenodd"/>
      <rect x="90" y="90" width="900" height="1740" rx="4" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="5"/>
      <rect x="66" y="66" width="948" height="1788" fill="none" stroke="#b9ab90" stroke-width="2"/>` },
    gold: { name: { zh: '金边', en: 'Gold' }, inner: [96, 96, 888, 1728], svg: () => `
      <path d="${hole([96, 96, 888, 1728], 10)}" fill="#0c0a07" fill-rule="evenodd"/>
      <rect x="36" y="36" width="1008" height="1848" rx="20" fill="none" stroke="#d8b46a" stroke-width="5"/>
      <rect x="62" y="62" width="956" height="1796" rx="14" fill="none" stroke="#d8b46a" stroke-width="2" opacity=".8"/>
      <rect x="94" y="94" width="892" height="1732" rx="12" fill="none" stroke="#f3d99a" stroke-width="3"/>
      ${[[62, 62], [1018, 62], [62, 1858], [1018, 1858]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="16" fill="#0c0a07" stroke="#d8b46a" stroke-width="3"/><path d="M0 -9L2.6 -2.6L9 0L2.6 2.6L0 9L-2.6 2.6L-9 0L-2.6 -2.6Z" fill="#f3d99a"/></g>`).join('')}
      <g transform="translate(540 50)"><path d="M0 -26L7 -7L26 0L7 7L0 26L-7 7L-26 0L-7 -7Z" fill="#f3d99a"/></g>` },
    candy: { name: { zh: '拐杖糖', en: 'Candy' }, inner: [78, 78, 924, 1764], svg: () => `
      <defs><pattern id="cs" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="64" height="64" fill="#fffaf5"/><rect width="30" height="64" fill="#d42a2f"/><rect x="30" width="6" height="64" fill="#1f7a4a"/></pattern></defs>
      <path d="${hole([78, 78, 924, 1764], 18)}" fill="url(#cs)" fill-rule="evenodd"/>
      <rect x="78" y="78" width="924" height="1764" rx="18" fill="none" stroke="#fffaf5" stroke-width="10"/>` },
    pine: { name: { zh: '松枝', en: 'Pine' }, inner: [92, 92, 896, 1736], svg: () => {
      const r = rng(11); let g = '';
      const sprig = (x, y, a, s) => { let p = ''; for (let i = 0; i < 9; i++) { const t = i / 8, px = x + Math.cos(a) * 90 * s * t, py = y + Math.sin(a) * 90 * s * t;
        for (const d of [-1, 1]) { const b = a + d * 1.0; p += `<line x1="${px}" y1="${py}" x2="${px + Math.cos(b) * 26 * s * (1 - t * .5)}" y2="${py + Math.sin(b) * 26 * s * (1 - t * .5)}"/>`; } }
        return `<g stroke="${r() < .5 ? '#2e7d4f' : '#3f9a63'}" stroke-width="${5 * s}" stroke-linecap="round"><line x1="${x}" y1="${y}" x2="${x + Math.cos(a) * 90 * s}" y2="${y + Math.sin(a) * 90 * s}"/>${p}</g>`; };
      const edge = []; for (let x = 40; x < W; x += 70) { edge.push([x, 46, .3], [x, H - 46, -.3]); } for (let y = 110; y < H - 60; y += 70) { edge.push([46, y, 1.2], [W - 46, y, 1.9]); }
      edge.forEach(([x, y, a]) => { g += sprig(x, y, a + (r() - .5) * 1.4, .7 + r() * .5); });
      let berries = ''; [[90, 90], [990, 90], [90, 1830], [990, 1830]].forEach(([cx, cy]) => { for (let i = 0; i < 5; i++) berries += `<circle cx="${cx + (r() - .5) * 60}" cy="${cy + (r() - .5) * 60}" r="${11 + r() * 6}" fill="#c8202a" stroke="#7d1016" stroke-width="2"/>`; });
      let snow = ''; for (let i = 0; i < 160; i++) { const side = i % 4, t = r(); const x = side === 0 ? t * W : side === 1 ? t * W : side === 2 ? r() * 88 : W - r() * 88, y = side === 0 ? r() * 88 : side === 1 ? H - r() * 88 : t * H;
        snow += `<circle cx="${x}" cy="${y}" r="${1.5 + r() * 3.5}" fill="#fff" opacity="${.5 + r() * .5}"/>`; }
      return `<path d="${hole([92, 92, 896, 1736], 14)}" fill="#14301f" fill-rule="evenodd"/>${g}${berries}${snow}
      <rect x="92" y="92" width="896" height="1736" rx="14" fill="none" stroke="#e9f2ea" stroke-width="4" opacity=".7"/>`; } },
    lights: { name: { zh: '灯串', en: 'Lights' }, inner: [100, 100, 880, 1720], svg: () => {
      const cols = ['#ffcf5a', '#ff5a4f', '#5fe08a', '#5aa8ff', '#ff9ad5']; let b = '', wire = ''; let k = 0;
      const pts = []; for (let x = 70; x <= W - 70; x += 78) pts.push([x, 52], [x, H - 52]); for (let y = 130; y <= H - 130; y += 78) pts.push([52, y], [W - 52, y]);
      pts.forEach(([x, y]) => { const c = cols[k++ % cols.length]; b += `<circle cx="${x}" cy="${y}" r="30" fill="${c}" opacity=".28" filter="url(#gl)"/><ellipse cx="${x}" cy="${y}" rx="11" ry="15" fill="${c}"/><rect x="${x - 6}" y="${y - 22}" width="12" height="9" rx="2" fill="#2b2b2b"/>`; });
      wire = `<rect x="52" y="52" width="${W - 104}" height="${H - 104}" rx="30" fill="none" stroke="#2b2b2b" stroke-width="4"/>`;
      return `<defs><filter id="gl" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="10"/></filter></defs>
      <path d="${hole([100, 100, 880, 1720], 16)}" fill="#0a0d16" fill-rule="evenodd"/>${wire}${b}`; } },
  };
  const frameSVG = (k, o = {}) => { const f = F[k] || F.none; const body = f.svg ? f.svg(o) : ''; return body ? `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">${body}</svg>` : ''; };
  return { FRAMES: F, frameSVG };
})();
