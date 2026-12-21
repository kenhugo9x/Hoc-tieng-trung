/* Chấm thanh điệu offline: phân tích đường cao độ (F0) của giọng đọc và so với thanh điệu cần có.
   Chấm "chuẩn hoặc gần chuẩn là đạt". Không kiểm tra từng âm, chỉ kiểm tra thanh điệu + có đọc đủ số âm tiết. */
(function () {
  const H = (typeof window !== 'undefined' ? window : globalThis).H || ((typeof window !== 'undefined' ? window : globalThis).H = {});
  const TNAME = { 1: 'thanh 1 (đều, cao)', 2: 'thanh 2 (đi lên)', 3: 'thanh 3 (xuống rồi lên)', 4: 'thanh 4 (xuống mạnh)' };

  /* ---------- 1. Theo dõi cao độ ---------- */
  function track(buf) {
    const sr = buf.sampleRate, x = buf.getChannelData(0);
    const dec = Math.max(1, Math.round(sr / 16000)), fs = sr / dec, n = Math.floor(x.length / dec);
    const y = new Float32Array(n);
    for (let i = 0; i < n; i++) { let s = 0; for (let k = 0; k < dec; k++) s += x[i * dec + k]; y[i] = s / dec; }
    const fl = Math.round(0.04 * fs), hop = Math.round(0.01 * fs);
    const minLag = Math.round(fs / 400), maxLag = Math.round(fs / 70);
    const rms = [], f0 = [];
    for (let st = 0; st + fl + maxLag < n; st += hop) {
      let m = 0; for (let j = 0; j < fl; j++) m += y[st + j]; m /= fl;
      let e0 = 0; for (let j = 0; j < fl; j++) { const v = y[st + j] - m; e0 += v * v; }
      rms.push(Math.sqrt(e0 / fl));
      let best = 0, bestLag = 0; const ns = new Float32Array(maxLag + 2);
      for (let lag = minLag; lag <= maxLag; lag++) {
        let r = 0, el = 0;
        for (let j = 0; j < fl; j++) { const a = y[st + j] - m, b = y[st + j + lag] - m; r += a * b; el += b * b; }
        const v = (e0 + el) > 0 ? 2 * r / (e0 + el) : 0; ns[lag] = v;
        if (v > best) { best = v; bestLag = lag; }
      }
      // chọn lag nhỏ nhất có độ tương quan gần đỉnh để tránh nhảy quãng tám
      let pick = bestLag;
      for (let lag = minLag + 1; lag < maxLag; lag++) {
        if (ns[lag] >= 0.88 * best && ns[lag] >= ns[lag - 1] && ns[lag] >= ns[lag + 1]) { pick = lag; break; }
      }
      f0.push(best >= 0.5 ? fs / pick : 0);
    }
    return { rms, f0 };
  }

  const median = a => { const b = a.slice().sort((p, q) => p - q); return b.length ? b[b.length >> 1] : 0; };
  const mean = a => a.length ? a.reduce((p, q) => p + q, 0) / a.length : 0;

  /* ---------- 2. Cắt âm tiết + phân loại thanh ---------- */
  function analyze(buf, nSyl) {
    const { rms, f0 } = track(buf);
    const sorted = rms.slice().sort((a, b) => a - b);
    const noise = sorted[Math.floor(sorted.length * 0.15)] || 0, p95 = sorted[Math.floor(sorted.length * 0.95)] || 0;
    const thr = Math.max(noise * 2.5, p95 * 0.18, 0.004);
    let voiced = f0.map((f, i) => (rms[i] > thr && f > 0) ? f : 0);
    // lọc nhảy quãng tám / nhiễu: loại điểm lệch >7 bán cung so với trung vị cục bộ
    const med = median(voiced.filter(v => v > 0));
    if (!med) return { ok: false, reason: 'quiet' };
    voiced = voiced.map((f, i) => {
      if (!f) return 0;
      const nb = voiced.slice(Math.max(0, i - 4), i + 5).filter(v => v > 0);
      const m = median(nb);
      return Math.abs(12 * Math.log2(f / m)) > 7 ? 0 : f;
    });
    const idx = []; voiced.forEach((f, i) => { if (f > 0) idx.push(i); });
    if (idx.length < 8) return { ok: false, reason: 'quiet' };
    const a = idx[0], b = idx[idx.length - 1] + 1;
    const st = voiced.map(f => f > 0 ? 12 * Math.log2(f / med) : null);
    // đường bao năng lượng đã làm mượt
    const env = rms.map((_, i) => mean(rms.slice(Math.max(0, i - 3), i + 4)));
    // tìm điểm cắt = các cực tiểu cục bộ sâu nhất
    const cuts = [];
    if (nSyl > 1) {
      const mins = [];
      for (let i = a + 6; i < b - 6; i++) {
        let isMin = true; for (let k = -5; k <= 5; k++) if (env[i + k] < env[i]) { isMin = false; break; }
        if (isMin) mins.push(i);
      }
      mins.sort((p, q) => env[p] - env[q]);
      for (const m of mins) { if (cuts.length >= nSyl - 1) break; if (cuts.every(c => Math.abs(c - m) >= 12)) cuts.push(m); }
      for (let k = 1; cuts.length < nSyl - 1 && k < nSyl; k++) { // bù bằng chia đều
        const c = Math.round(a + (b - a) * k / nSyl); if (cuts.every(q => Math.abs(q - c) >= 8)) cuts.push(c);
      }
      cuts.sort((p, q) => p - q);
    }
    const bounds = [a, ...cuts, b], sylls = [];
    for (let s = 0; s < nSyl; s++) {
      const seg = []; for (let i = bounds[s]; i < bounds[s + 1]; i++) if (st[i] !== null) seg.push(st[i]);
      sylls.push(classify(seg));
    }
    return { ok: true, sylls, med };
  }

  function classify(seg) {
    if (seg.length < 4) return { tone: 0, unknown: true };
    // làm mượt trung bình trượt 3 điểm
    const s = seg.map((_, i) => mean(seg.slice(Math.max(0, i - 1), i + 2)));
    const q = Math.max(1, Math.round(s.length * 0.2));
    const start = mean(s.slice(0, q)), end = mean(s.slice(-q));
    const mn = Math.min(...s), mx = Math.max(...s), range = mx - mn, slope = end - start;
    const dip = Math.min(start, end) - mn;
    let tone;
    if (dip >= 1.8 && Math.min(start, end) - mn >= 1.8 && range >= 3) tone = 3;
    else if (slope >= 2.2) tone = 2;
    else if (slope <= -2.8) tone = 4;
    else if (range < 4.5 && Math.abs(slope) < 2.2) tone = 1;
    else tone = slope > 0.5 ? 2 : (slope < -0.5 ? 4 : 1);
    return { tone, slope, range, dip };
  }

  /* ---------- 3. Thanh điệu mong đợi (có biến điệu cơ bản) ---------- */
  function expected(py) {
    const syl = H.syls(py);
    const raw = syl.map(H.toneOf); const flex = syl.map(x => /^y[iī]/i.test(x) && /[ī]/.test(x));
    const exp = raw.slice();
    for (let i = 0; i < exp.length - 1; i++) {
      if (raw[i] === 3 && raw[i + 1] === 3) exp[i] = 2;
      if (/^bù$/i.test(syl[i]) && raw[i + 1] === 4) exp[i] = 2;
    }
    return { syl, exp, flex };
  }

  /* Điểm từng âm: 1 = chuẩn, .6 = gần chuẩn (được chấp nhận), 0 = sai */
  function pairScore(want, got) {
    if (want === 0 || got === want) return 1;
    const near = { '2-3': .7, '3-2': .7, '3-4': .6, '4-3': .6, '1-2': .4, '2-1': .4, '3-1': .6 };
    return near[want + '-' + got] || 0;
  }

  function grade(buf, py) {
    const { syl, exp, flex } = expected(py);
    if (!syl.length) return { ok: false, reason: 'nopy' };
    const r = analyze(buf, syl.length);
    if (!r.ok) return r;
    const rows = syl.map((sy, i) => {
      const got = r.sylls[i], want = exp[i];
      if (flex[i] || want === 0 || got.unknown) return { sy, want, got: got.tone, score: 1, skip: true };
      return { sy, want, got: got.tone, score: pairScore(want, got.tone) };
    });
    const graded = rows.filter(x => !x.skip);
    const avg = graded.length ? mean(graded.map(x => x.score)) : 1;
    const verdict = avg >= 0.85 ? 'good' : (avg >= 0.6 ? 'near' : 'retry');
    return { ok: true, rows, avg, verdict };
  }

  H.tone = { track, analyze, classify, expected, grade, TNAME };
})();
