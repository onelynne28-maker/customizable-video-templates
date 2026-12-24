// 在手机里把卡片做成 mp4：底片一帧一帧解开，画上字、照片和相框，再编回去；短片的声音和用户的录音混成一条。
// 装 mp4 的部分来自SolGrid 的小工具。手机没有编码器时，改成放一遍边放边录。
const MOVIE = (() => {
  'use strict';
  const W = 720, H = 1280, FPS = 30, RATE = 3600000, AAC = 48000;
  const CODEC = ['avc1.640028', 'avc1.4d0028', 'avc1.42e028', 'avc1.640020', 'avc1.4d001f', 'avc1.42e01f'], TYPE = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4'];
  const Ctx = window.AudioContext || window.webkitAudioContext, fail = c => Object.assign(new Error(c), { code: c }), rest = ms => new Promise(r => setTimeout(r, ms));
  const type = () => (window.MediaRecorder && Ctx && HTMLCanvasElement.prototype.captureStream ? TYPE.find(t => { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } }) : '');
  async function config() { // 逐个问手机支持哪种 H.264
    if (!window.VideoEncoder || !window.VideoDecoder || !window.AudioEncoder) return null;
    for (const codec of CODEC) { const f = { codec, width: W, height: H, bitrate: RATE, framerate: FPS, avc: { format: 'avc' } }; try { if ((await VideoEncoder.isConfigSupported(f)).supported) return f; } catch (e) {} }
    return null;
  }

  /* 拆底片：只认自己压的 mp4 */
  function open(buf) {
    const d = new DataView(buf), kids = (a, z) => { const o = []; while (a + 8 <= z) { let n = d.getUint32(a), h = 8; if (n === 1) { n = Number(d.getBigUint64(a + 8)); h = 16; } if (!n) n = z - a; o.push({ k: String.fromCharCode(d.getUint8(a + 4), d.getUint8(a + 5), d.getUint8(a + 6), d.getUint8(a + 7)), a: a + h, z: a + n }); a += n; } return o; };
    const get = (b, ...path) => path.reduce((x, k) => x && kids(x.a, x.z).find(c => c.k === k), b), moov = kids(0, buf.byteLength).find(b => b.k === 'moov');
    const trak = kids(moov.a, moov.z).filter(b => b.k === 'trak').find(b => { const h = get(b, 'mdia', 'hdlr'); return d.getUint32(h.a + 8) === 0x76696465; }), md = get(trak, 'mdia', 'mdhd'), scale = d.getUint32(md.a + (d.getUint8(md.a) ? 20 : 12)), st = get(trak, 'mdia', 'minf', 'stbl');
    const rows = (k, w) => { const b = get(st, k); if (!b) return []; return Array.from({ length: d.getUint32(b.a + 4) }, (_, i) => Array.from({ length: w }, (_, j) => d.getInt32(b.a + 8 + (i * w + j) * 4))); }, flat = l => l.flatMap(([n, v]) => Array(n).fill(v));
    const sz = get(st, 'stsz'), size = Array.from({ length: d.getUint32(sz.a + 8) }, (_, i) => d.getUint32(sz.a + 12 + i * 4)), dur = flat(rows('stts', 2)), off = flat(rows('ctts', 2)), key = new Set(rows('stss', 1).map(r => r[0] - 1)), at = rows('stco', 1).map(r => r[0]), sc = rows('stsc', 3);
    const s = []; let i = 0, t = 0; at.forEach((p, c) => { const per = sc.filter(r => r[0] <= c + 1).pop()[1]; for (let j = 0; j < per && i < size.length; j++, i++) { s.push({ b: new Uint8Array(buf, p, size[i]), t: Math.round((t + (off[i] || 0)) / scale * 1e6), key: key.has(i) }); p += size[i]; t += dur[i]; } });
    const e = get(st, 'stsd'), avc1 = kids(e.a + 8, e.z)[0], cc = kids(avc1.a + 78, avc1.z).find(b => b.k === 'avcC'), conf = new Uint8Array(buf.slice(cc.a, cc.z)), hex = n => n.toString(16).padStart(2, '0');
    return { samples: s, config: { codec: 'avc1.' + hex(conf[1]) + hex(conf[2]) + hex(conf[3]), description: conf } };
  }

  /* 装成 mp4 */
  const u8 = a => (a instanceof Uint8Array ? a : new Uint8Array(a)), join = l => { const o = new Uint8Array(l.reduce((n, a) => n + a.length, 0)); let i = 0; l.forEach(a => { o.set(a, i); i += a.length; }); return o; };
  const list = l => { const o = new Uint8Array(l.length * 4), d = new DataView(o.buffer); l.forEach((v, i) => d.setUint32(i * 4, v)); return o; }, n4 = (...a) => list(a), n2 = (...a) => { const o = new Uint8Array(a.length * 2), d = new DataView(o.buffer); a.forEach((v, i) => d.setUint16(i * 2, v)); return o; };
  const str = s => u8([...s].map(c => c.charCodeAt(0))), box = (name, ...a) => { const b = join(a.map(u8)); return join([n4(b.length + 8), str(name), b]); }, MAT = n4(0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000);
  const runs = l => { const o = []; l.forEach(v => { const e = o[o.length - 1]; if (e && e[1] === v) e[0]++; else o.push([1, v]); }); return o; }, bytes = x => (x.buffer ? new Uint8Array(x.buffer.slice(x.byteOffset, x.byteOffset + x.byteLength)) : new Uint8Array(x));
  function pack(vs, conf, snd) { // vs：编好的画面 {b, key}；snd：编好的声音 {frames, asc}
    const step = 90000 / FPS, all = vs.length * step, ms = Math.round(all / 90), as = snd.frames, group = (l, sec) => { const g = []; l.forEach((b, i) => (g[Math.floor(sec(i))] ||= []).push(b)); return g; }, vg = group(vs.map(s => s.b), i => i / FPS), ag = group(as, i => i * 1024 / AAC);
    const order = []; for (let k = 0; k < Math.max(vg.length, ag.length); k++) { if (vg[k]) order.push(['v', vg[k]]); if (ag[k]) order.push(['a', ag[k]]); } // 每一秒画面后面跟一秒声音
    const c = conf.colorSpace || {}, P = { bt709: 1, bt470bg: 5, smpte170m: 6 }, M = { rgb: 0, bt709: 1, bt470bg: 5, smpte170m: 6 }, X = { bt709: 1, smpte170m: 6, 'iec61966-2-1': 13 }, colr = c.primaries in P && c.matrix in M && c.transfer in X ? box('colr', str('nclx'), n2(P[c.primaries], X[c.transfer], M[c.matrix]), [c.fullRange ? 128 : 0]) : [];
    const avc = box('avc1', n4(0), n2(0, 1), n4(0, 0, 0, 0), n2(W, H), n4(0x480000, 0x480000, 0), n2(1), new Uint8Array(32), n2(24, 0xffff), box('avcC', bytes(conf.description)), colr), n = snd.asc.length;
    const mp4a = box('mp4a', n4(0), n2(0, 1), n4(0, 0), n2(2, 16, 0, 0), n4(AAC * 65536), box('esds', n4(0), [3, 23 + n, 0, 2, 0, 4, 15 + n, 0x40, 0x15, 0, 0, 0, 0, 1, 0xf4, 0, 0, 1, 0xf4, 0, 5, n, ...snd.asc, 6, 1, 2]));
    const track = (id, v, scale, length, entry, durs, sizes, keys, chunks, edit) => {
      const per = chunks.map(x => x.n), sc = []; per.forEach((n, i) => { if (!i || per[i - 1] !== n) sc.push(i + 1, n, 1); }); const r = runs(durs);
      const stbl = [box('stsd', n4(0, 1), entry), box('stts', n4(0, r.length), list(r.flat())), box('stsc', n4(0, sc.length / 3), list(sc)), box('stsz', n4(0, 0, sizes.length), list(sizes)), box('stco', n4(0, chunks.length), list(chunks.map(x => x.at)))]; if (keys) stbl.push(box('stss', n4(0, keys.length), list(keys)));
      return box('trak', box('tkhd', n4(3, 0, 0, id, 0, ms, 0, 0), n2(0, 0, v ? 0 : 0x100, 0), MAT, n4(v ? W * 65536 : 0, v ? H * 65536 : 0)), box('edts', box('elst', n4(0, 1, ms, edit, 0x10000))),
        box('mdia', box('mdhd', n4(0, 0, 0, scale, length), n2(0x55c4, 0)), box('hdlr', n4(0, 0), str(v ? 'vide' : 'soun'), n4(0, 0, 0), str(v ? 'Video\0' : 'Sound\0')), box('minf', v ? box('vmhd', n4(1), n2(0, 0, 0, 0)) : box('smhd', n4(0, 0)), box('dinf', box('dref', n4(0, 1), box('url ', n4(1)))), box('stbl', ...stbl))));
    };
    const ftyp = box('ftyp', str('isom'), n4(512), str('isomiso2avc1mp41')), keys = vs.flatMap((s, i) => (s.key ? [i + 1] : []));
    const moov = base => { let at = base; const vc = [], ac = []; order.forEach(([k, l]) => { (k === 'v' ? vc : ac).push({ at, n: l.length }); at += l.reduce((n, b) => n + b.length, 0); });
      return box('moov', box('mvhd', n4(0, 0, 0, 1000, ms, 0x10000), n2(0x100, 0), n4(0, 0), MAT, n4(0, 0, 0, 0, 0, 0, 3)), track(1, true, 90000, all, avc, vs.map(() => step), vs.map(s => s.b.length), keys, vc, 0), track(2, false, AAC, as.length * 1024, mp4a, as.map(() => 1024), as.map(b => b.length), null, ac, 1024)); };
    const head = moov(ftyp.length + moov(0).length + 8), body = join(order.flatMap(o => o[1])); return new Blob([ftyp, head, n4(body.length + 8), str('mdat'), body], { type: 'video/mp4' });
  }

  /* 声音：录音响起时把短片压低 */
  const data = u => fetch(u).then(r => r.arrayBuffer()), duck = (g, at, sec) => { g.setValueAtTime(1, at); g.linearRampToValueAtTime(.3, at + .15); g.setValueAtTime(.3, at + sec); g.linearRampToValueAtTime(1, at + sec + .3); };
  async function sound(o, long) {
    const c = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, Math.ceil(long * AAC), AAC), film = await c.decodeAudioData(await data(o.audio)), g = c.createGain(), a = c.createBufferSource(); a.buffer = film; a.connect(g); g.connect(c.destination); a.start(0);
    if (o.voice) { const b = c.createBufferSource(); b.buffer = await c.decodeAudioData(await data(o.voice.url)); b.connect(c.destination); b.start(o.voice.at); duck(g.gain, o.voice.at, b.buffer.duration); }
    const mix = await c.startRendering(), frames = []; let asc = null, bad = null; const enc = new AudioEncoder({ output: (k, m) => { const b = new Uint8Array(k.byteLength); k.copyTo(b); frames.push(b); if (m && m.decoderConfig && m.decoderConfig.description) asc = bytes(m.decoderConfig.description); }, error: e => (bad = e) });
    enc.configure({ codec: 'mp4a.40.2', sampleRate: AAC, numberOfChannels: 2, bitrate: 128000 }); const L = mix.getChannelData(0), R = mix.getChannelData(1); let top = 0; for (let i = 0; i < L.length; i++) top = Math.max(top, Math.abs(L[i]), Math.abs(R[i])); if (top > .95) for (let i = 0, k = .95 / top; i < L.length; i++) { L[i] *= k; R[i] *= k; } // 录音太响会破音，整条压下来
    for (let i = 0; i < mix.length; i += 4800) { const n = Math.min(4800, mix.length - i), p = new Float32Array(n * 2); p.set(L.subarray(i, i + n)); p.set(R.subarray(i, i + n), n); const d = new AudioData({ format: 'f32-planar', sampleRate: AAC, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i / AAC * 1e6), data: p }); enc.encode(d); d.close(); }
    await enc.flush(); enc.close(); if (bad || !frames.length) throw bad || fail('sound'); return { frames, asc: asc || new Uint8Array([0x11, 0x90]) };
  }

  const whole = (o, film) => Math.max(film + (o.hold || 0), o.voice ? o.voice.at + o.voice.sec + .6 : 0); // 录音比片子长，就停在最后一个画面等它说完

  /* 画面：解一帧、画一帧、编一帧，不用等片子放完 */
  async function encode(o, cfg) {
    const film = open(await data(o.src)), N = film.samples.length, all = Math.round(whole(o, N / FPS) * FPS), snd = await sound(o, all / FPS), early = p => !!o.early && o.early(p), c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { alpha: false }); g.imageSmoothingQuality = 'high';
    const vs = [], end = document.createElement('canvas'); end.width = W; end.height = H; let conf = null, bad = null, n = 0;
    const one = f => { o.paint(g, f, n / FPS); const x = new VideoFrame(c, { timestamp: Math.round(n / FPS * 1e6), duration: Math.round(1e6 / FPS) }); enc.encode(x, { keyFrame: n % 60 === 0 }); x.close(); n++; o.progress(n / all * .99, c); };
    if (o.ready) await o.ready; if (o.off()) throw fail('off');
    const enc = new VideoEncoder({ output: (k, m) => { const b = new Uint8Array(k.byteLength); k.copyTo(b); vs.push({ b, key: k.type === 'key' }); if (m && m.decoderConfig && m.decoderConfig.description) conf = m.decoderConfig; }, error: e => (bad = e) }); enc.configure({ ...cfg, latencyMode: 'quality' });
    const dec = new VideoDecoder({ output: f => { try { if (!bad) { if (n === N - 1) end.getContext('2d').drawImage(f, 0, 0, W, H); one(f); } } catch (e) { bad = e; } f.close(); }, error: e => (bad = e) }); dec.configure(film.config);
    try {
      for (const s of film.samples) { while (!bad && !o.off() && (dec.decodeQueueSize > 4 || enc.encodeQueueSize > 6 || early(n / all))) await rest(4); if (bad) throw bad; if (o.off()) throw fail('off'); dec.decode(new EncodedVideoChunk({ type: s.key ? 'key' : 'delta', timestamp: s.t, data: s.b })); }
      await dec.flush(); while (n < all && !bad) { if (o.off()) throw fail('off'); if (enc.encodeQueueSize > 6 || early(n / all)) await rest(4); else one(end); } await enc.flush(); if (bad) throw bad; if (!conf || vs.length !== all) throw fail('few' + vs.length); return pack(vs, conf, snd);
    } finally { if (dec.state !== 'closed') dec.close(); if (enc.state !== 'closed') enc.close(); }
  }
  async function record(o, mime) { // 备用：放一遍，边放边录
    const v = document.createElement('video'), c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { alpha: false }), ac = o.ac, out = ac.createMediaStreamDestination(), gain = ac.createGain();
    v.playsInline = true; v.preload = 'auto'; v.src = o.src; v.style.cssText = 'position:absolute;left:0;top:0;width:9px;height:16px;opacity:.01;pointer-events:none;z-index:-1'; document.body.appendChild(v); ac.createMediaElementSource(v).connect(gain); gain.connect(out);
    const say = o.voice && (await ac.decodeAudioData(await data(o.voice.url))), st = c.captureStream(FPS); out.stream.getAudioTracks().forEach(t => st.addTrack(t)); const rec = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: RATE, audioBitsPerSecond: 128000 }), parts = []; let raf = 0, tm = 0, said = false, over = 0;
    try {
      return await new Promise((ok, bad) => {
        let at = -1, still = 0; tm = setInterval(() => { still = !over && v.currentTime === at ? still + 1 : 0; at = v.currentTime; if (still > 12) bad(fail('stuck')); if (o.off()) bad(fail('off')); if (document.hidden) bad(fail('hidden')); }, 500);
        rec.ondataavailable = e => e.data && e.data.size && parts.push(e.data); rec.onerror = e => bad(e.error || e); rec.onstop = () => { const b = new Blob(parts, { type: 'video/mp4' }); b.size < 20000 ? bad(fail('empty')) : ok(b); };
        const step = () => { raf = requestAnimationFrame(step); if (v.readyState < 2) return; const t = v.currentTime + (over ? (performance.now() - over) / 1000 : 0), all = whole(o, v.duration); try { o.paint(g, v, t); } catch (e) { return bad(e); } if (rec.state === 'inactive' && !over && t > 0) rec.start(1000); if (say && !said && t >= o.voice.at) { said = true; const b = ac.createBufferSource(); b.buffer = say; b.connect(out); b.start(); duck(gain.gain, ac.currentTime, say.duration); } o.progress(Math.min(.99, t / all), c); if (over && t >= all && rec.state !== 'inactive') rec.stop(); };
        raf = requestAnimationFrame(step); v.onended = () => (over = performance.now()); v.onerror = () => bad(fail('film')); v.play().catch(bad);
      });
    } finally { cancelAnimationFrame(raf); clearInterval(tm); v.pause(); v.remove(); rec.onstop = null; if (rec.state !== 'inactive') rec.stop(); st.getTracks().forEach(t => t.stop()); }
  }
  /* o：{src 底片, audio 声音, voice {url, at, sec} 或空, hold 片尾多停几秒, ac 点按时建好的 AudioContext, paint(g, 画面, 秒), progress(0–1, 画布), off() 取消了没有，ready 等它好了再开始画（可不给），early(0–1) 做到这里算不算太早，太早就等一等（可不给）} */
  async function make(o) {
    const cfg = await config(), m = type(); if (!cfg && !m) throw fail('no');
    if (cfg) try { return await encode(o, cfg); } catch (e) { if (e.code === 'off' || !m) throw e; console.warn('改用边放边录', e); }
    return record(o, m);
  }
  return { make, W, H };
})();
