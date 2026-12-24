// 把 engine/src/ 合成一个文件 engine/video-card.js（自带样式，不依赖别的库）。只有改了引擎才要跑：node engine/build.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; const HERE = path.dirname(fileURLToPath(import.meta.url)), r = f => fs.readFileSync(path.join(HERE, 'src', f), 'utf8'), q = s => JSON.stringify(s).replace(/\u2028|\u2029/g, '');
const css = r('card.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').trim(), html = r('card.html').replace(/>\s+</g, '><').trim(), out = path.join(HERE, 'video-card.js');
fs.writeFileSync(out, `/* SolGrid 视频贺卡引擎 <solgrid-video-card>，由 engine/build.mjs 从 engine/src/ 合成，别直接改这个文件 */\n(() => {\n'use strict';\nconst CSS_TEXT = ${q(css)}, HTML_TEXT = ${q(html)};\n${['cjk.js', 'draw.js', 'photo.js', 'frames.js', 'load.js', 'movie.js', 'card.js', 'element.js'].map(r).join('\n')}\n})();\n`);
console.log('engine/video-card.js', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
