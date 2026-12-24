/* ---------- 照片颜色自动往卡片靠一点；脸和景物都不改，用户随时能点“用原色” ---------- */
// tone 写在照片那一项里：{ paper 纸色（照片最亮处）, ink 墨色（最暗处）}，或者 'sepia' 旧报纸，或者 'none' 不调
const hex3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
// 看一眼照片：最暗、中间、最亮在哪，整张有没有偏色。只看缩略图，几毫秒
function readPhoto(img) {
  const [iw, ih] = sizeOf(img), k = Math.min(1, 160 / Math.max(iw, ih)), c = layer(iw * k, ih * k), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, c.width, c.height);
  const p = g.getImageData(0, 0, c.width, c.height).data, h = new Uint32Array(256), sum = [0, 0, 0]; let n = p.length / 4, wt = 0, chroma = 0;
  for (let i = 0; i < p.length; i += 4) {
    const r = p[i], gr = p[i + 1], b = p[i + 2], mx = Math.max(r, gr, b), mn = Math.min(r, gr, b), l = 0.299 * r + 0.587 * gr + 0.114 * b; h[Math.round(l)]++; chroma += mx - mn;
    if (l > 30 && mx < 250) { const w = (1 - (mx - mn) / (mx + 1)) ** 2; sum[0] += r * w; sum[1] += gr * w; sum[2] += b * w; wt += w; } // 越接近灰的地方越能说明光的颜色
  }
  const at = q => { let s = 0; for (let i = 0; i < 256; i++) if ((s += h[i]) >= n * q) return i; return 255; }, avg = (sum[0] + sum[1] + sum[2]) / 3 || 1;
  return { lo: at(0.01), mid: at(0.5), hi: at(0.985), cast: wt ? sum.map(v => v / avg) : [1, 1, 1], gray: chroma / n < 6 };
}
// 每一步都有上限：和纸色差得多才修偏色，最多一成二，暖光留着；提亮看的是照片里最亮的地方，不看人脸，免得把肤色改浅
function printPhoto(img, tone) {
  let m = printPhoto.done.get(img); if (!m) printPhoto.done.set(img, (m = {})); const key = JSON.stringify(tone); if (m[key]) return m[key];
  const s = m.read ||= readPhoto(img), [iw, ih] = sizeOf(img), k = Math.min(1, 1100 / Math.max(iw, ih)), c = layer(iw * k, ih * k), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, c.width, c.height);
  const d = g.getImageData(0, 0, c.width, c.height), p = d.data, sepia = tone === 'sepia', [paper, ink] = [tone.paper || '#ffffff', tone.ink || '#000000'].map(hex3);
  const pa = (paper[0] + paper[1] + paper[2]) / 3, warm = paper.map(v => 1 + (v / pa - 1) * 1.6);
  const lo = Math.min(24, Math.max(0, s.lo - 6) * 0.6), up = clamp(244 / Math.max(1, s.hi), 1, 1.28), dark = s.mid < 48 && s.hi < 215 ? 0.86 : s.mid > 205 ? 1.14 : 1;
  const lut = [0, 1, 2].map(ch => { const off = s.cast[ch] - warm[ch], fix = s.gray ? 1 : clamp(1 - Math.sign(off) * Math.max(0, Math.abs(off) - 0.08) * 0.6, 0.88, 1.12), t = new Uint8ClampedArray(256); for (let i = 0; i < 256; i++) { const v = clamp(((i - lo) * 255 / (255 - lo)) * fix * up / 255), q = v ** dark, deep = ink[ch] * 0.45; t[i] = sepia ? q * 255 : deep + q * (paper[ch] - deep); } return t; });
  for (let i = 0; i < p.length; i += 4) {
    const r = lut[0][p[i]], gr = lut[1][p[i + 1]], b = lut[2][p[i + 2]], l = 0.299 * r + 0.587 * gr + 0.114 * b;
    if (sepia) { p[i] = Math.min(255, l * 0.88 + 30); p[i + 1] = l * 0.82 + 18; p[i + 2] = l * 0.68; } else { p[i] = l + (r - l) * 1.04; p[i + 1] = l + (gr - l) * 1.04; p[i + 2] = l + (b - l) * 1.04; }
  }
  g.putImageData(d, 0, 0); return (m[key] = c);
}
printPhoto.done = new WeakMap();
