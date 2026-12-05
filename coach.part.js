/* ---------- pronunciation coach: record → recognise → score each syllable + tone contour ---------- */
const TONE_SHAPE = { 1: [[0, .85], [1, .85]], 2: [[0, .45], [1, .9]], 3: [[0, .35], [.5, .08], [1, .25]], 4: [[0, .95], [1, .15]], 5: [[0, .45], [1, .4]] };
const pyArr = (s, pattern) => { try { return pinyinPro.pinyin(s, { type: 'array', toneType: 'num', toneSandhi: false, pattern: pattern || 'pinyin', nonZh: 'removed' }); } catch { return []; } };
const zhSyl = s => { const zh = [...s].filter(c => /[㐀-鿿]/.test(c)).join(''); const py = pyArr(zh), ini = pyArr(zh, 'initial'), fin = pyArr(zh, 'final'), sandhi = (() => { try { return pinyinPro.pinyin(zh, { type: 'array', toneType: 'num', toneSandhi: true }); } catch { return py; } })(); return [...zh].map((c, i) => { const p = py[i] || ''; const tone = +(p.match(/\d$/)?.[0] || 5); return { c, p: p.replace(/\d$/, ''), tone: tone === 0 ? 5 : tone, spoken: +((sandhi[i] || '').match(/\d$/)?.[0] || tone) || 5, ini: (ini[i] || '').replace(/\d$/, ''), fin: (fin[i] || '').replace(/\d$/, ''), mark: pyAll(c)[0]?.pinyin || p }; }).map((x, i, A) => (x.tone === 3 && A[i + 1]?.tone === 3 && x.spoken === 3 ? { ...x, spoken: 2 } : x)); };
const viSyl = s => s.toLowerCase().replace(/[^\p{L}\s]/gu, ' ').split(/\s+/).filter(Boolean).map(w => ({ c: w, p: w.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'), tone: w.normalize('NFD').match(/[̣̀́̃̉]/)?.[0] || '', mark: w }));
/* global alignment of two syllable lists on their toneless sound */
function alignSyl(A, B) {
  const m = A.length, n = B.length, D = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => i + j ? (i ? (j ? 0 : i) : j) : 0));
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (A[i - 1].p === B[j - 1].p ? 0 : A[i - 1].ini === B[j - 1].ini || A[i - 1].fin === B[j - 1].fin ? .6 : 1));
  const out = Array(m).fill(null); let i = m, j = n;
  while (i > 0 && j > 0) {
    const c = A[i - 1].p === B[j - 1].p ? 0 : A[i - 1].ini === B[j - 1].ini || A[i - 1].fin === B[j - 1].fin ? .6 : 1;
    if (D[i][j] === D[i - 1][j - 1] + c) { out[i - 1] = c < 1 ? B[j - 1] : null; i--; j--; } else if (D[i][j] === D[i - 1][j] + 1) i--; else j--;
  }
  return out;
}
const SOUND_TIPS = [
  [['zh', 'z'], ['Uốn lưỡi cho zh: đầu lưỡi cong lên phía sau lợi trên.', '“zh”要卷舌。']], [['ch', 'c'], ['Uốn lưỡi cho ch và bật hơi.', '“ch”要卷舌并送气。']], [['sh', 's'], ['Uốn lưỡi cho sh, đừng đọc thành s.', '“sh”要卷舌。']],
  [['z', 'zh'], ['z không uốn lưỡi: đầu lưỡi thẳng, sát răng.', '“z”不卷舌。']], [['c', 'ch'], ['c không uốn lưỡi: đầu lưỡi thẳng, bật hơi.', '“c”不卷舌。']], [['s', 'sh'], ['s không uốn lưỡi.', '“s”不卷舌。']],
  [['x', 's'], ['x: mặt lưỡi áp vòm cứng, môi bành như cười — không phải s.', '“x”是舌面音。']], [['x', 'sh'], ['x không uốn lưỡi; mặt lưỡi phẳng, môi bành.', '“x”不卷舌。']], [['r', 'l'], ['r: uốn lưỡi, không chạm lợi như l.', '“r”要卷舌。']],
  [['q', 'j'], ['q phải bật hơi mạnh.', '“q”要送气。']], [['p', 'b'], ['p phải bật hơi (giấy trước miệng phải bay).', '“p”要送气。']], [['t', 'd'], ['t phải bật hơi.', '“t”要送气。']], [['k', 'g'], ['k phải bật hơi.', '“k”要送气。']],
];
const toneName = n => ({ 1: t('tone1s'), 2: t('tone2s'), 3: t('tone3s'), 4: t('tone4s'), 5: t('tone5s') }[n] || '');
/* classify one syllable's pitch (semitones around the speaker's median) into a Mandarin tone */
function guessTone(st) {
  const v = st.filter(x => x != null); if (v.length < 4) return 0;
  const k = Math.max(1, Math.floor(v.length / 4)), a = v.slice(0, k).reduce((x, y) => x + y) / k, b = v.slice(-k).reduce((x, y) => x + y) / k;
  const lo = Math.min(...v), mean = v.reduce((x, y) => x + y) / v.length, li = v.indexOf(lo) / (v.length - 1);
  if (a - b > 2.5) return 4; if (b - a > 2) return li < .45 ? 2 : 3;
  if (mean < -1.5 || (li > .25 && li < .75 && Math.min(a, b) - lo > 1.5)) return 3;
  return Math.abs(b - a) < 2 && mean > -1 ? 1 : 0;
}
function openCoach(text, meaning = '') {
  const zh = isZh() || /[㐀-鿿]/.test(text) && !/[a-zàáảãạăâđêôơư]/i.test(text);
  const lang = zh ? 'zh-CN' : 'vi-VN', target = zh ? zhSyl(text) : viSyl(text);
  let rec = null, stream = null, ac = null, raf = 0, url = '', heard = '', frames = [], busy = false;
  const bg = sheet(`<div class="coach">
    <p class="muted" style="font-size:15px">${t('coachT')}</p>
    <div class="coach-t ${zh ? 'han' : ''}">${zh ? ruby(text) : colorVi(text)}</div>
    ${meaning ? `<p class="muted">${esc(meaning)}</p>` : ''}
    <div class="ctrl" style="margin:16px 0"><button class="icon-btn play" id="cMod" aria-label="${t('listen')}">${ICON.play}</button><button class="icon-btn" id="cSlow" aria-label="${t('slow')}">${ICON.slow}</button>
      <button class="btn" id="cRec">${ICON.mic.replace('<svg', '<svg width="18" height="18"')} ${t('record')}</button><button class="btn soft" id="cMine" hidden>${t('yours')}</button></div>
    <div class="coach-live" id="cLive"></div>
    <div id="cOut"></div>
    <canvas class="pitch" id="cPitch" ${zh ? '' : 'hidden'}></canvas>
    <p class="muted" style="font-size:13px;margin-top:8px">${t('coachNote')}</p></div>`, () => stopAll());
  const live = $('#cLive', bg), out = $('#cOut', bg), cv = $('#cPitch', bg);
  const stopAll = () => { cancelAnimationFrame(raf); try { rec?.state === 'recording' && rec.stop(); } catch {} stream?.getTracks().forEach(x => x.stop()); try { ac?.close(); } catch {} };
  $('#cMod', bg).onclick = () => speak(text, { lang }); $('#cSlow', bg).onclick = () => speak(text, { lang, rate: .6 });
  $('#cMine', bg).onclick = () => url && new Audio(url).play();
  const drawPitch = (sy = []) => {
    if (!zh) return; const W = cv.clientWidth || 300, H = cv.clientHeight || 120, d = devicePixelRatio || 1; cv.width = W * d; cv.height = H * d; const c = cv.getContext('2d'); c.scale(d, d);
    const n = target.length || 1, cw = (W - 20) / n;
    target.forEach((s, i) => { const sh = TONE_SHAPE[s.spoken] || TONE_SHAPE[5]; c.strokeStyle = 'rgba(134,134,139,.45)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); sh.forEach(([x, y], k) => { const X = 10 + i * cw + 6 + x * (cw - 12), Y = 10 + (1 - y) * (H - 20); k ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke(); });
    if (sy.length) { c.strokeStyle = getComputedStyle(document.body).getPropertyValue('--blue') || '#0066cc'; c.lineWidth = 3;
      sy.forEach((seg, i) => { const v = seg.map((x, k) => [k, x]).filter(p => p[1] != null); if (v.length < 2) return; c.beginPath(); v.forEach(([k, x], j) => { const X = 10 + i * cw + 6 + k / (seg.length - 1) * (cw - 12), Y = 10 + (1 - Math.max(0, Math.min(1, (x + 7) / 14))) * (H - 20); j ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke(); }); }
  };
  requestAnimationFrame(() => drawPitch());
  const finish = () => {
    stopAll(); busy = false; $('#cRec', bg).innerHTML = `${ICON.mic.replace('<svg', '<svg width="18" height="18"')} ${t('again')}`;
    /* pitch → semitones around the median, cut the voiced span into one slice per syllable */
    let segs = [];
    if (zh && frames.length) {
      const v = frames.map(f => f.f).filter(Boolean).sort((a, b) => a - b), med = v[Math.floor(v.length / 2)] || 200;
      const first = frames.findIndex(f => f.f), last = frames.length - 1 - [...frames].reverse().findIndex(f => f.f);
      if (first >= 0 && last > first) { const span = frames.slice(first, last + 1).map(f => f.f ? 12 * Math.log2(f.f / med) : null), n = target.length; segs = target.map((_, i) => span.slice(Math.floor(i * span.length / n), Math.floor((i + 1) * span.length / n))); }
    }
    const got = zh ? zhSyl(heard) : viSyl(heard), al = heard ? alignSyl(target, got) : target.map(() => null);
    let sum = 0; const tips = new Set();
    const cells = target.map((s, i) => {
      const g = al[i], pt = segs[i] && target.length <= 12 ? guessTone(segs[i]) : 0;
      let cls = 'bad', why = heard ? t('coachMiss') : '';
      if (g && g.p === s.p && (zh ? g.tone === s.tone : g.tone === s.tone)) { cls = 'ok'; why = ''; sum += 1; }
      else if (g && g.p === s.p) { cls = 'tone'; sum += .6; why = zh ? `${t('coachTone')}: ${toneName(g.tone)} → ${toneName(s.tone)}` : t('coachMark'); }
      else if (g) { cls = 'bad'; sum += .3; why = `${t('coachHeard')} ${g.mark}`; const tip = SOUND_TIPS.find(([[a, b]]) => s.ini === a && g.ini === b); if (tip) tips.add(tip[1][S.ui === 'zh' ? 1 : 0]); if (s.fin !== g.fin && /n$/.test(s.fin) !== /n$/.test(g.fin)) tips.add(t('coachNng')); }
      if (!heard && pt) { const okT = pt === s.spoken || s.spoken === 5; cls = okT ? 'ok' : 'tone'; sum += okT ? 1 : .5; why = okT ? '' : `${t('coachPitch')}: ${toneName(pt)}`; }
      else if (zh && cls === 'ok' && pt && s.spoken !== 5 && pt !== s.spoken && !(s.spoken === 3 && pt === 2)) { why = `${t('coachPitch')}: ${toneName(pt)}?`; cls = 'ok soft'; }
      if (zh && cls === 'tone' && s.tone === 3) tips.add(t('coachT3'));
      if (zh && cls === 'tone' && s.tone === 2) tips.add(t('coachT2'));
      return `<span class="csy ${cls}" title="${esc(why)}"><span class="cp">${esc(s.mark)}</span><span class="${zh ? 'han' : ''} cc">${esc(zh ? s.c : s.c)}</span>${why ? `<span class="cw">${esc(why)}</span>` : ''}</span>`;
    });
    const score = Math.round(sum / Math.max(1, target.length) * 100);
    const lab = score >= 85 ? t('coachGreat') : score >= 65 ? t('coachGood') : t('coachMore');
    out.innerHTML = `<div class="cscore"><b class="${score >= 85 ? 'g' : score >= 65 ? 'm' : 'b'}">${score}</b><span>${lab}</span></div>
      <div class="csyl">${cells.join('')}</div>
      ${heard ? `<p class="muted" style="font-size:14px;margin-top:10px">${t('heard')}: <span class="${zh ? 'han' : ''}">${esc(heard)}</span></p>` : `<p class="muted" style="font-size:14px;margin-top:10px">${t(window.SpeechRecognition || window.webkitSpeechRecognition ? 'coachNone' : 'coachNoSR')}</p>`}
      ${tips.size ? `<div class="tips" style="margin-top:12px">${[...tips].map(x => `<div><p>${esc(x)}</p></div>`).join('')}</div>` : ''}`;
    drawPitch(segs); if (score >= 65) addXP(score >= 85 ? 10 : 5);
    S.coach ||= {}; S.coach[text] = Math.max(S.coach[text] || 0, score); save();
  };
  $('#cRec', bg).onclick = async () => {
    if (busy) { finish(); return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch { toast(t('noMic')); return; }
    stopSpeak(); busy = true; heard = ''; frames = []; out.innerHTML = ''; $('#cMine', bg).hidden = true;
    $('#cRec', bg).innerHTML = `${ICON.stop.replace('<svg', '<svg width="18" height="18"')} ${t('stopBtn')}`; live.textContent = t('listening');
    const chunks = []; rec = new MediaRecorder(stream); rec.ondataavailable = e => chunks.push(e.data);
    rec.onstop = () => { url && URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })); $('#cMine', bg).hidden = false; };
    rec.start();
    ac = new AudioContext(); const an = ac.createAnalyser(); an.fftSize = 2048; ac.createMediaStreamSource(stream).connect(an);
    const buf = new Float32Array(an.fftSize), t0 = performance.now(); let lastVoice = t0;
    const maxMs = 2500 + target.length * 650;
    const tick = () => { an.getFloatTimeDomainData(buf); const f = pitchOf(buf, ac.sampleRate); frames.push({ f: f > 60 && f < 500 ? f : 0 }); if (f) lastVoice = performance.now();
      const now = performance.now(); if (now - t0 > maxMs || (frames.some(x => x.f) && now - lastVoice > 1300)) { if (!SRi) finish(); else { try { SRi.stop(); } catch {} cancelAnimationFrame(raf); } return; }
      raf = requestAnimationFrame(tick); };
    tick();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let SRi = null;
    if (SR) { SRi = new SR(); SRi.lang = lang; SRi.interimResults = true; SRi.maxAlternatives = 1;
      SRi.onresult = e => { heard = [...e.results].map(r => r[0].transcript).join(''); live.textContent = heard; };
      SRi.onerror = () => {}; SRi.onend = () => { if (busy) finish(); };
      try { SRi.start(); } catch { SRi = null; } }
  };
  return bg;
}
