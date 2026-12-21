/* Nhận giọng tiếng Trung OFFLINE (Vosk + mô hình nhỏ ~33 MB) để chấm "đúng chữ".
   Tải một lần, lưu trong Cache Storage của trình duyệt, sau đó chạy hoàn toàn trên máy.
   So sánh theo CÁCH ĐỌC (pinyin không thanh) và nới cho các cặp âm người Việt hay lẫn. */
(function () {
  const H = window.H;
  const CACHE = 'hanyu-runtime-v1'; // trùng RUNTIME trong sw.js để không bị xoá khi cập nhật app
  const FILES = [
    { u: 'vosk/vosk.js', size: 5804767, type: 'text/javascript' },
    { u: 'vosk/pinyin-pro.js', size: 325698, type: 'text/javascript' },
    { u: 'vosk/model-cn.tar.gz', size: 33235437, type: 'application/gzip' },
  ];
  const TOTAL = FILES.reduce((a, f) => a + f.size, 0);
  const A = H.asr = { model: null, loading: null, busy: false };

  A.supported = () => !!(window.WebAssembly && window.Worker && window.caches && window.OfflineAudioContext);
  A.installed = async () => {
    try { const c = await caches.open(CACHE); for (const f of FILES) if (!(await c.match(f.u))) return false; return true; } catch (e) { return false; }
  };

  /* Tải về + lưu cache, báo tiến trình 0..1 */
  A.download = async onP => {
    const c = await caches.open(CACHE); let done = 0;
    for (const f of FILES) {
      if (await c.match(f.u)) { done += f.size; onP && onP(done / TOTAL); continue; }
      const r = await fetch(f.u, { cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const rd = r.body && r.body.getReader ? r.body.getReader() : null, parts = []; let got = 0;
      if (rd) { for (; ;) { const x = await rd.read(); if (x.done) break; parts.push(x.value); got += x.value.length; onP && onP((done + got) / TOTAL); } }
      else { const b = await r.blob(); parts.push(b); got = b.size; }
      await c.put(f.u, new Response(new Blob(parts, { type: f.type }), { headers: { 'content-type': f.type } }));
      done += f.size; onP && onP(done / TOTAL);
    }
  };
  A.remove = async () => {
    try { if (A.model) { A.model.terminate(); A.model = null; A.loading = null; } const c = await caches.open(CACHE); for (const f of FILES) await c.delete(f.u); } catch (e) { }
  };

  const loadScript = async name => {
    const c = await caches.open(CACHE), r = await c.match(name); if (!r) throw new Error('missing ' + name);
    const url = URL.createObjectURL(await r.blob());
    await new Promise((res, rej) => { const s = document.createElement('script'); s.src = url; s.onload = res; s.onerror = () => rej(new Error('script ' + name)); document.head.appendChild(s); });
  };
  /* Nạp thư viện + mô hình (một lần mỗi lần mở app) */
  A.ensure = () => {
    if (A.model) return Promise.resolve(A.model);
    if (A.loading) return A.loading;
    A.loading = (async () => {
      if (!window.Vosk) await loadScript('vosk/vosk.js');
      if (!window.pinyinPro) await loadScript('vosk/pinyin-pro.js');
      const c = await caches.open(CACHE), r = await c.match('vosk/model-cn.tar.gz'); if (!r) throw new Error('missing model');
      const url = URL.createObjectURL(await r.blob());
      const m = await Promise.race([window.Vosk.createModel(url), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 90000))]);
      A.model = m; return m;
    })().catch(e => { A.loading = null; throw e; });
    return A.loading;
  };

  /* Nhận dạng AudioBuffer → chuỗi chữ Hán */
  A.recognize = async buf => {
    const m = await A.ensure();
    const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(buf.duration * 16000)), 16000);
    const s = off.createBufferSource(); s.buffer = buf; s.connect(off.destination); s.start();
    const data = (await off.startRendering()).getChannelData(0);
    const rec = new m.KaldiRecognizer(16000);
    return new Promise(res => {
      const texts = []; let t = null, finished = false;
      const fin = () => { if (finished) return; finished = true; clearTimeout(t); clearTimeout(cap); try { rec.remove(); } catch (e) { } res(texts.join(' ').trim()); };
      const cap = setTimeout(fin, 9000);
      rec.on('result', msg => { if (msg.result && msg.result.text) texts.push(msg.result.text); clearTimeout(t); t = setTimeout(fin, 900); });
      rec.on('error', fin);
      rec.acceptWaveformFloat(data, 16000); rec.retrieveFinalResult();
      t = setTimeout(fin, 2500);
    });
  };

  /* ---------- So sánh theo cách đọc ---------- */
  const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const INI = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w'];
  const split = s => { const i = INI.find(x => s.startsWith(x)); return i ? [i, s.slice(i.length)] : ['', s]; };
  const CI = [['n', 'l'], ['zh', 'z'], ['ch', 'c'], ['sh', 's'], ['r', 'l'], ['r', 'z'], ['x', 's'], ['j', 'zh'], ['q', 'ch'], ['f', 'h']];
  const CF = [['an', 'ang'], ['en', 'eng'], ['in', 'ing'], ['ian', 'iang'], ['uan', 'uang'], ['un', 'ong'], ['e', 'o'], ['i', 'u'], ['ie', 'ei'], ['ou', 'u']];
  const inPair = (L, a, b) => a === b || L.some(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
  const sylSim = (a, b) => {
    if (a === b) return 1;
    const [ia, fa] = split(a), [ib, fb] = split(b);
    if (fa === fb && inPair(CI, ia, ib)) return 0.75;
    if (ia === ib && inPair(CF, fa, fb)) return 0.7;
    if (fa === fb) return 0.4;
    if (ia === ib) return 0.3;
    return 0;
  };
  const toSyl = text => {
    const arr = window.pinyinPro.pinyin(text, { toneType: 'none', type: 'array' }) || [];
    return arr.map(x => strip(x).replace(/[^a-z]/g, '')).filter(Boolean);
  };
  /* Trả về { score 0..1, said, saidPy } hoặc null nếu không có chữ */
  A.score = (text, targetPy) => {
    if (!text || !window.pinyinPro) return null;
    const a = toSyl(text.replace(/\s+/g, '')), b = H.syls(targetPy).map(x => strip(x).replace(/[^a-z]/g, '')).filter(Boolean);
    if (!a.length || !b.length) return null;
    const n = a.length, m = b.length, d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = 0; i <= n; i++) d[i][0] = i; for (let j = 0; j <= m; j++) d[0][j] = j;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (1 - sylSim(a[i - 1], b[j - 1])));
    return { score: Math.max(0, 1 - d[n][m] / Math.max(n, m)), said: text, saidPy: a.join(' ') };
  };
})();
