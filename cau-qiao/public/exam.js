/* Thi thử HSK (HSK 3.0) — danh sách đề, phòng thi (thi thật / luyện tập), chấm điểm, xem lại. Dữ liệu đề ở exams/*.js. */
(() => {
  const C = window.CQ; if (!C) return;
  const { $, $$, esc, toast, S, save, ruby, speak, addXP } = C;
  const zhUI = () => S.ui === 'zh';
  const T = (vi, zh) => zhUI() ? zh : vi;
  const L = 'ABCDEF';
  /* cấu trúc HSK 3.0 (汉考国际, 2025-12) — dùng cho trang danh sách, kể cả cấp chưa có đề */
  const PLAN = [
    { id: 'hsk1', name: 'HSK 1', q: 40, sec: [['Nghe', 20, 12], ['Đọc', 20, 20]] },
    { id: 'hsk2', name: 'HSK 2', q: 60, sec: [['Nghe', 25, 17], ['Đọc', 25, 25], ['Viết', 10, 10]] },
    { id: 'hsk3', name: 'HSK 3', q: 70, sec: [['Nghe', 30, 23], ['Đọc', 30, 30], ['Viết', 10, 20]] },
    { id: 'hsk4', name: 'HSK 4', q: 70, sec: [['Nghe', 32, 20], ['Đọc', 32, 30], ['Viết', 6, 25]] },
    { id: 'hsk5', name: 'HSK 5', q: 72, sec: [['Nghe', 35, 25], ['Đọc', 35, 35], ['Viết', 2, 40]] },
    { id: 'hsk6', name: 'HSK 6', q: 82, sec: [['Nghe', 40, 30], ['Đọc', 40, 40], ['Viết', 2, 45]] },
    { id: 'hsk79', name: 'HSK 7–9', q: 98, sec: [['Nghe', 40, 30], ['Đọc', 47, 60], ['Viết', 2, 55], ['Dịch', 4, 41], ['Nói', 5, 24]] },
  ];
  const SEC_ZH = { 'Nghe': '听力', 'Đọc': '阅读', 'Viết': '书写', 'Dịch': '翻译', 'Nói': '口语' };

  function vExam(main) {
    S.exam ||= {};
    const id = location.hash.startsWith('#exam-') ? location.hash.slice(6) : null;
    if (id && window.EXAMS?.[id]) return room(main, window.EXAMS[id]);
    if (S.mode !== 'zh') {
      main.innerHTML = `<div class="page wrap"><div class="page-head"><h1>${T('Thi thử', '模拟考试')}</h1><p>${T('Thi thử HSK dành cho khóa học tiếng Trung. Chuyển sang chế độ "Học tiếng Trung" ở đầu trang để dùng.', '模拟考试目前提供 HSK（中文）。越南语水平模拟考试即将推出。')}</p></div></div>`; return;
    }
    main.innerHTML = `<div class="page wrap"><div class="page-head"><h1>${T('Thi thử HSK', 'HSK 模拟考试')}</h1>
      <p>${T('Đề theo cấu trúc HSK 3.0 (thi chính thức toàn cầu từ 13/12/2026): đúng số phần, số câu, dạng câu và thời gian; bài nghe có giọng nam nữ, HSK 1–3 nghe hai lần. Đề do Cầu · 桥 tự soạn, không phải đề thi chính thức.', '按照 HSK 3.0 考试结构编写：部分、题量、题型和时间与正式考试一致；听力有男女声对话。试题为 Cầu · 桥 原创，并非官方真题。')}</p></div>
      <div class="exlist">${PLAN.map(p => { const E = window.EXAMS?.[p.id], best = S.exam[p.id];
        return `<${E ? 'a href="#exam-' + p.id + '"' : 'div'} class="excard${E ? '' : ' soon'}"><div class="exn">${esc(p.name)}</div>
          <div class="exm">${p.q ? `${p.q} ${T('câu', '题')} · ${p.sec.reduce((a, s) => a + s[2], 0)} ${T('phút', '分钟')}` : T('Bài thi chung cấp 7, 8, 9', '一次考试，评定七至九级')}</div>
          <div class="exs">${p.sec.map(s => `<span>${esc(T(s[0], SEC_ZH[s[0]]))} ${s[1]}</span>`).join('')}</div>
          <div class="exf">${E ? (best != null ? `${T('Điểm cao nhất', '最高分')}: <b>${best}%</b>` : T('Sẵn sàng · ' + E.set, '可以开始 · ' + E.set)) : T('Đang soạn đề', '试题编写中')}</div></${E ? 'a' : 'div'}>`; }).join('')}</div></div>`;
  }

  /* ---------- phòng thi ---------- */
  /* xáo trộn thứ tự phương án (cố định theo đề) để đáp án không dồn vào một chữ cái */
  function shuffled(E0) {
    const E = JSON.parse(JSON.stringify(E0)); let x = [...E.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 2147483647 || 1;
    const r = () => (x = x * 16807 % 2147483647) / 2147483647;
    E.sections.forEach(s => s.parts.forEach(p => { p.items.forEach(it => { const ty = it.type || p.type; if ((ty !== 'mc' && ty !== 'pic') || !it.opts) return;
      const idx = it.opts.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [idx[i], idx[j]] = [idx[j], idx[i]]; }
      it.opts = idx.map(i => it.opts[i]); it.ans = idx.indexOf(it.ans); }); }));
    return E;
  }
  function room(main, E0) {
    const E = shuffled(E0);
    const st = { mode: null, sec: 0, ans: {}, done: false, timer: null, left: 0, playing: 0, showPy: E.py };
    const key = (s, p, i) => `${s}.${p}.${i}`;
    let qn = 0; const NUM = {};
    E.sections.forEach((s, si) => s.parts.forEach((p, pi) => p.items.forEach((it, ii) => { NUM[key(si, pi, ii)] = ++qn; })));
    /* từ vượt cấp: hiện pinyin nhỏ phía trên + nghĩa khi rê chuột, như đề thật đánh dấu 超纲词 */
    const GL = (window.EXAM_GLOSS || {})[E.id] || {}, GW = Object.keys(GL).sort((a, b) => b.length - a.length);
    const GRE = GW.length ? new RegExp(GW.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g') : null;
    const gloss = h => GRE ? h.replace(GRE, w => `<ruby class="exg" title="${esc(GL[w][1])}">${w}<rt>${esc(GL[w][0])}</rt></ruby>`) : h;
    const text = s => st.showPy ? ruby(s) : gloss(esc(s));
    const intro = () => {
      main.innerHTML = `<div class="page wrap"><a class="btn soft sm" href="#exam">‹ ${T('Thi thử', '模拟考试')}</a>
        <div class="page-head" style="margin-top:14px"><h1>${esc(E.name)} · ${esc(E.set)}</h1><p>${E.total} ${T('câu', '题')} · ${E.sections.map(s => `${s.name} ${s.parts.reduce((a, p) => a + p.items.length, 0)} ${T('câu', '题')} / ${s.min} ${T('phút', '分钟')}`).join(' · ')}</p></div>
        <div class="exmodes">
          <button class="exmode" data-m="real"><b>${T('Thi thật', '正式模拟')}</b><span>${T('Bấm giờ từng phần như phòng thi. Bài nghe tự phát liên tục, không dừng, không nghe lại. Nộp bài xong mới xem đáp án.', '按正式考试计时；听力自动连续播放，不能暂停或重听；交卷后才能看答案。')}</span></button>
          <button class="exmode" data-m="prac"><b>${T('Luyện tập', '练习模式')}</b><span>${T('Không giới hạn giờ, nghe lại từng câu tùy ý, xem lời thoại khi cần.', '不限时间，可随时重听每题，可查看听力原文。')}</span></button>
        </div>
        <p class="muted" style="font-size:14px;margin-top:14px">${T('Mẹo: dùng tai nghe; phần Viết cần bộ gõ tiếng Trung để gõ chữ Hán.', '提示：建议使用耳机；书写部分需要中文输入法。')}</p></div>`;
      $$('.exmode', main).forEach(b => b.onclick = () => { st.mode = b.dataset.m; st.sec = 0; draw(); });
    };
    const optTile = (v, sel, name, isPic) => `<label class="exopt${isPic ? ' pic' : ''}"><input type="radio" name="${name}" value="${v.i}" ${sel === v.i ? 'checked' : ''}><span class="l">${L[v.i]}</span><span class="v">${v.html}</span></label>`;
    const bankHTML = p => `<div class="exbank">${p.bank.map((b, i) => `<div class="exb"><span class="l">${L[i]}</span>${typeof b === 'string' ? `<span class="han">${text(b)}</span>` : b.e ? `<span class="emo">${b.e}</span>` : `<span class="han">${text(b.t)}</span>`}</div>`).join('')}</div>`;
    const itemHTML = (si, pi, ii, p, it, listen) => {
      const k = key(si, pi, ii), n = NUM[k], a = st.ans[k], nm = 'q' + k.replace(/\./g, '_');
      const play = listen && it.a ? (st.mode === 'prac' ? `<button class="icon-btn explay" data-k="${k}" aria-label="${T('Nghe', '听')}">▶</button>` : `<span class="exear">🎧</span>`) : '';
      const follow = listen && !it.a ? `<p class="muted exfollow">${T('Cùng đoạn nghe với câu trên', '与上题同一段录音')}</p>` : '';
      const tr = listen && it.a && st.mode === 'prac' ? `<details class="extr"><summary>${T('Xem lời', '原文')}</summary><div class="han">${it.a.map(([w, l]) => `${w ? w + '：' : ''}${text(l)}`).join('<br>')}${it.q ? `<br>${T('Hỏi', '问')}：${text(it.q)}` : ''}</div></details>` : '';
      let body = ''; const ty = it.type || p.type, showQ = listen && (p.type === 'mix' || ty === 'fillin');
      if (ty === 'tf') body = `<p class="exq han">${text(it.s)}</p><div class="exopts">${['√', '×'].map((o, i) => optTile({ i, html: `<b>${o}</b>` }, a, nm)).join('')}</div>`;
      else if (ty === 'fillin') body = `${it.t ? `<div class="expass han">${text(it.t)}</div>` : ''}<p class="exq2 han">${text(it.q)}</p><input class="exin wide2 han" data-k="${k}" maxlength="20" value="${esc(a || '')}" placeholder="${T('Điền câu trả lời', '填写答案')}" lang="zh">`;
      else if (ty === 'trans') body = `<p class="exsrc">${esc(it.src)}</p><textarea class="exta han" data-k="${k}" rows="6" lang="zh" placeholder="${T('Bản dịch tiếng Trung…', '中文译文……')}">${esc(a || '')}</textarea><div class="excount" data-c="${k}">0 / ${it.min} ${T('chữ', '字')}</div>`;
      else if (ty === 'speak') body = `${it.src ? `<p class="exsrc">${esc(it.src)}</p>` : ''}${it.prompt ? `<div class="expass han">${esc(it.prompt).replace(/\n/g, '<br>')}</div>` : ''}${it.a ? `<button class="btn soft sm exsay" data-k="${k}">▶ ${T('Nghe tài liệu', '听材料')}</button>` : ''}${it.q ? `<p class="exq2 han">${esc(it.q)}</p>` : ''}
        <div class="exrec" data-k="${k}" data-sec="${it.sec || 60}"><button class="btn sm exrecb">● ${T('Ghi âm', '录音')} (${Math.round((it.sec || 60) / 60 * 10) / 10} ${T('phút', '分钟')})</button><span class="exrect muted"></span><audio controls hidden></audio></div>
        <details class="extr"><summary>${T('Xem bài mẫu', '参考答案')}</summary><div class="han">${esc(it.model || '')}</div></details>`;
      else if (p.type === 'pic') body = `<div class="exopts">${it.opts.map((o, i) => optTile({ i, html: `<span class="emo">${o}</span>` }, a, nm, true)).join('')}</div>`;
      else if (p.type === 'bank' || p.type === 'fill') body = `${it.t ? `<p class="exq han">${text(it.t)}</p>` : ''}<div class="exabc">${(p.bank).map((_, i) => `<label><input type="radio" name="${nm}" value="${i}" ${a === i ? 'checked' : ''}><span>${L[i]}</span></label>`).join('')}</div>`;
      else if (ty === 'mc') body = `${it.t ? `<${it.t.length > 80 ? 'div class="expass han"' : 'p class="exq han"'}>${text(it.t)}</${it.t.length > 80 ? 'div' : 'p'}>` : ''}${it.q && (!listen || showQ) ? `<p class="exq2 han">${text(it.q)}</p>` : ''}<div class="exopts txt">${it.opts.map((o, i) => optTile({ i, html: `<span class="han">${text(o)}</span>` }, a, nm)).join('')}</div>`;
      else if (p.type === 'char') body = `<p class="exq han">${esc(it.t)}</p><input class="exin han" data-k="${k}" maxlength="2" value="${esc(a || '')}" placeholder="${T('chữ Hán', '汉字')}" lang="zh">`;
      else if (p.type === 'sent') body = `<div class="exsent"><span class="emo">${it.e || ''}</span><b class="han">${esc(it.w)}</b></div><textarea class="exta han" data-k="${k}" rows="2" lang="zh" placeholder="${T('Viết một câu có từ', '用这个词写一个句子')} ${esc(it.w)}">${esc(a || '')}</textarea>`;
      else if (p.type === 'essay') body = `<p class="exq">${esc(it.prompt)}</p>${it.pics ? `<div class="expics">${it.pics.map(x => `<span class="emo">${x}</span>`).join('')}</div>` : ''}${it.chart ? chartHTML(it.chart) : ''}<textarea class="exta han" data-k="${k}" rows="8" lang="zh">${esc(a || '')}</textarea><div class="excount" data-c="${k}">0 / ${it.min} ${T('chữ', '字')}</div>`;
      else if (p.type === 'order') body = `<div class="exord">${it.s.map((x, i) => `<p><b>${L[i]}</b> <span class="han">${text(x)}</span></p>`).join('')}</div><input class="exin wide" data-k="${k}" maxlength="5" value="${esc(a || '')}" placeholder="${T('Ví dụ: BAECD', '例如：BAECD')}">`;
      return `<div class="exitem" id="it-${k.replace(/\./g, '_')}"><div class="exno">${n}${play}</div><div class="exbody">${follow}${body}${tr}</div></div>`;
    };
    const chartHTML = rows => { const max = Math.max(...rows.map(r => r[1])), years = [...new Set(rows.map(r => r[0]))], ser = [...new Set(rows.map(r => r[2]))];
      return `<div class="exchart"><div class="exlegend">${ser.map((x, i) => `<span><i class="s${i}"></i>${esc(x)}</span>`).join('')}</div><div class="exbars">${years.map(y => `<div class="exyr"><div class="excol">${ser.map((x, i) => { const r = rows.find(q => q[0] === y && q[2] === x); return `<span class="s${i}" style="height:${r[1] / max * 100}%" title="${r[1]}"><b>${r[1]}</b></span>`; }).join('')}</div><small>${esc(y)}</small></div>`).join('')}</div></div>`; };
    const draw = () => {
      const s = E.sections[st.sec], listen = s.id === 'L';
      main.innerHTML = `<div class="exroom"><div class="exbar"><div class="wrap"><b>${esc(E.name)}</b><span class="exsecs">${E.sections.map((x, i) => `<span class="${i === st.sec ? 'on' : i < st.sec ? 'past' : ''}">${esc(x.name)}</span>`).join('')}</span>
        <span class="extime" id="exTime">${st.mode === 'prac' ? T('Luyện tập', '练习') : ''}</span>
        ${E.py ? `<label class="chk"><input type="checkbox" id="exPy" ${st.showPy ? 'checked' : ''}> Pinyin</label>` : ''}
        <button class="btn sm" id="exNext">${st.sec < E.sections.length - 1 ? T('Phần tiếp ›', '下一部分 ›') : T('Nộp bài', '交卷')}</button></div></div>
        <div class="page wrap"><div class="page-head"><h1>${esc(s.name)} <span class="muted" style="font-size:.6em">${esc(T(s.vi, ''))}</span></h1>
        ${listen && st.mode === 'real' ? `<div class="exlisten"><button class="btn" id="exGo">▶ ${T('Bắt đầu phần nghe', '开始听力')}</button><span id="exNow" class="muted"></span></div>` : ''}</div>
        ${s.parts.map((p, pi) => `<section class="expart"><h2>${esc(p.title)}</h2><p class="exins"><span class="han">${esc(p.ins)}</span><br><span class="muted">${esc(p.vi)}</span></p>
          ${p.bank && p.type !== 'fill' ? bankHTML(p) : ''}${p.type === 'fill' ? `<div class="exbank words">${p.bank.map((b, i) => `<div class="exb"><span class="l">${L[i]}</span><span class="han">${text(b)}</span></div>`).join('')}</div>` : ''}
          ${p.items.map((it, ii) => itemHTML(st.sec, pi, ii, p, it, listen)).join('')}</section>`).join('')}
        <div class="ctrl" style="justify-content:flex-end;margin:24px 0 60px"><button class="btn" id="exNext2">${st.sec < E.sections.length - 1 ? T('Sang phần tiếp ›', '下一部分 ›') : T('Nộp bài', '交卷')}</button></div></div></div>`;
      wire(s, listen);
    };
    const wire = (s, listen) => {
      main.querySelectorAll('input[type=radio]').forEach(r => r.onchange = () => { st.ans[r.name.slice(1).replace(/_/g, '.')] = +r.value; });
      main.querySelectorAll('.exin,.exta').forEach(x => x.oninput = () => { st.ans[x.dataset.k] = x.value.trim().toUpperCase ? (x.classList.contains('wide') ? x.value.trim().toUpperCase() : x.value.trim()) : x.value; const c = main.querySelector(`[data-c="${x.dataset.k}"]`); if (c) c.firstChild.textContent = `${hanCount(x.value)} / `; });
      $('#exPy', main)?.addEventListener('change', e => { st.showPy = e.target.checked; draw(); });
      const next = () => { if (st.mode === 'real' && !confirmNext()) return; stopAll(); if (st.sec < E.sections.length - 1) { st.sec++; draw(); scrollTo(0, 0); } else finish(); };
      $('#exNext', main).onclick = next; $('#exNext2', main).onclick = next;
      $$('.explay', main).forEach(b => b.onclick = () => playItem(b.dataset.k, false));
      $$('.exsay', main).forEach(b => b.onclick = () => { const [si, pi, ii] = b.dataset.k.split('.'); stopAll(); const id = runId; if (st.mode === 'real') b.disabled = true; playFile(`tts/exam/${E.id}/${E.sections[si].id}${pi}-${ii}.mp3`, id); });
      $$('.exrec', main).forEach(box => wireRec(box));
      if (listen && st.mode === 'real') { $('#exGo', main).onclick = () => { $('#exGo', main).disabled = true; runListening(); }; }
      if (!listen && st.mode === 'real') startTimer(s.min * 60, () => { toast(T('Hết giờ phần này', '本部分时间到')); stopAll(); if (st.sec < E.sections.length - 1) { st.sec++; draw(); scrollTo(0, 0); } else finish(); });
    };
    let rec = null;
    const wireRec = box => { const btn = $('.exrecb', box), lab = $('.exrect', box), au = $('audio', box), sec = +box.dataset.sec;
      btn.onclick = async () => {
        if (rec) { rec.stop(); return; }
        let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { toast(T('Cần cho phép micro để ghi âm.', '需要允许使用麦克风。')); return; }
        const chunks = []; rec = new MediaRecorder(stream); rec.ondataavailable = e => chunks.push(e.data);
        let left = sec; lab.textContent = `${left}s`; const tm = setInterval(() => { left--; lab.textContent = `${left}s`; if (left <= 0) rec?.stop(); }, 1000);
        rec.onstop = () => { clearInterval(tm); stream.getTracks().forEach(t => t.stop()); au.src = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })); au.hidden = false; rec = null; st.ans[box.dataset.k] = 'rec'; btn.textContent = '● ' + T('Ghi lại', '重录'); lab.textContent = T('Đã ghi — nghe lại bên dưới', '已录音，可在下方回听'); };
        rec.start(); btn.textContent = '■ ' + T('Dừng', '停止'); };
    };
    const confirmNext = () => { const s = E.sections[st.sec]; let miss = 0; s.parts.forEach((p, pi) => p.items.forEach((_, ii) => { if (st.ans[key(st.sec, pi, ii)] == null || st.ans[key(st.sec, pi, ii)] === '') miss++; }));
      return !miss || confirm(T(`Còn ${miss} câu chưa làm. Vẫn chuyển phần tiếp?`, `还有 ${miss} 题没有作答，确定进入下一部分吗？`)); };
    const hanCount = v => [...String(v || '')].filter(c => /[㐀-鿿]/.test(c)).length;
    /* âm thanh */
    let audio = null, runId = 0;
    const head = k => { let [si, pi, ii] = k.split('.').map(Number); while (ii > 0 && !E.sections[si].parts[pi].items[ii].a) ii--; return [si, pi, ii]; };
    const src = k => { const [si, pi, ii] = head(k); return `tts/exam/${E.id}/${pi}-${ii}.mp3`; };
    const playFile = (url, id) => new Promise(res => { if (id !== runId) return res(); audio = new Audio(url); audio.onended = res; audio.onerror = () => { toast(T('Không tải được âm thanh', '音频加载失败')); res(); }; audio.play().catch(res); });
    const wait = (ms, id) => new Promise(r => setTimeout(r, id === runId ? ms : 0));
    const stopAll = () => { runId++; if (audio) { audio.pause(); audio = null; } clearInterval(st.timer); };
    const playItem = async (k, twice) => { stopAll(); const id = runId; await playFile(src(k), id); if (twice) { await wait(2500, id); await playFile(src(k), id); } };
    const runListening = async () => {
      stopAll(); const id = runId, s = E.sections[st.sec];
      for (let pi = 0; pi < s.parts.length; pi++) {
        const p = s.parts[pi]; $('#exNow', main) && ($('#exNow', main).textContent = p.title);
        await playFile(`tts/exam/${E.id}/${pi}-intro.mp3`, id); await wait(1200, id);
        for (let ii = 0; ii < p.items.length; ii++) {
          if (id !== runId) return; const k = key(st.sec, pi, ii), el = $('#it-' + k.replace(/\./g, '_'), main);
          $$('.exitem.now', main).forEach(x => x.classList.remove('now')); el?.classList.add('now'); el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          $('#exNow', main) && ($('#exNow', main).textContent = `${T('Đang phát câu', '正在播放第')} ${NUM[k]}${zhUI() ? ' 题' : ''}`);
          if (!p.items[ii].a) continue;
          await playFile(src(k), id); if (p.twice) { await wait(2500, id); await playFile(src(k), id); }
          let nq = 1; while (p.items[ii + nq] && !p.items[ii + nq].a) nq++;
          await wait((E.id === 'hsk1' || E.id === 'hsk2' ? 6000 : 8000) * (nq > 1 ? 0.75 * nq : 1), id);
        }
      }
      if (id !== runId) return; $$('.exitem.now', main).forEach(x => x.classList.remove('now'));
      $('#exNow', main).textContent = T('Hết phần nghe. Kiểm tra lại đáp án rồi sang phần Đọc.', '听力结束。检查答案后进入阅读部分。');
    };
    const startTimer = (sec, onEnd) => { clearInterval(st.timer); st.left = sec; const el = $('#exTime', main);
      const tick = () => { const m = Math.floor(st.left / 60), s2 = st.left % 60; if (el) { el.textContent = `⏱ ${m}:${String(s2).padStart(2, '0')}`; el.classList.toggle('warn', st.left <= 60); } if (st.left-- <= 0) { clearInterval(st.timer); onEnd(); } };
      tick(); st.timer = setInterval(tick, 1000); };
    C.onCleanup(stopAll);
    /* chấm */
    const grade = () => {
      const res = E.sections.map((s, si) => { let got = 0, tot = 0, pend = 0; const rows = [];
        s.parts.forEach((p, pi) => p.items.forEach((it, ii) => { const k = key(si, pi, ii), a = st.ans[k]; let ok = null, note = '';
          const ty = it.type || p.type;
          if (['pic', 'bank', 'fill', 'mc', 'tf'].includes(ty)) ok = a === it.ans;
          else if (ty === 'fillin') { const nz = v => String(v || '').replace(/[\s，。、,.!?！？“”"《》（）()]/g, '').replace(/的$/, ''); const v = nz(a); ok = !!v && it.ans.some(x => { const y = nz(x); return v === y || (v.includes(y) && v.length <= y.length + 4) || (y.includes(v) && v.length >= y.length - 1); }); if (!ok && v) note = T('Đáp án tham khảo: ', '参考答案：') + it.ans[0]; }
          else if (ty === 'trans') { const n = hanCount(a); ok = null; note = T(`${n} chữ. Phần dịch không chấm tự động; hãy so với bản dịch mẫu.`, `${n} 字。笔译不自动评分，请对照参考译文。`); }
          else if (ty === 'speak') { ok = null; note = T('Phần nói không chấm tự động; nghe lại bản ghi và so với bài mẫu.', '口语不自动评分，请回听录音并对照参考答案。'); }
          else if (p.type === 'char') ok = (a || '').trim() === it.ans;
          else if (p.type === 'order') ok = (a || '').replace(/\s/g, '').toUpperCase() === it.ans;
          else if (p.type === 'sent') { const v = a || ''; const has = v.includes(it.w), n = hanCount(v), end = /[。！？!?.]$/.test(v); ok = has && n >= 6 && end ? true : false; note = !v ? '' : !has ? T(`Câu chưa dùng từ “${it.w}”.`, `句子里没有用“${it.w}”。`) : n < 6 ? T('Câu quá ngắn.', '句子太短。') : !end ? T('Thiếu dấu câu cuối câu.', '句末缺少标点。') : T('Đạt yêu cầu cơ bản (đúng từ, đủ dài). Nên nhờ giáo viên xem ngữ pháp.', '基本合格（用了指定词，长度足够）。语法请老师再看。'); }
          else if (p.type === 'essay') { const n = hanCount(a); ok = n >= it.min; note = T(`${n} chữ / yêu cầu tối thiểu ${it.min}. Máy chỉ kiểm tra độ dài; nội dung nên nhờ giáo viên chấm.`, `${n} 字 / 至少 ${it.min} 字。系统只检查字数，内容请老师评分。`); }
          if (ok !== null) { tot++; if (ok) got++; } rows.push({ k, p, it, a, ok, note }); }));
        return { s, got, tot, pct: tot ? Math.round(got / tot * 100) : null, rows }; });
      return res;
    };
    const finish = () => {
      stopAll(); st.done = true; const R = grade(); const pct = Math.round(R.reduce((a, r) => a + r.got, 0) / Math.max(1, R.reduce((a, r) => a + r.tot, 0)) * 100);
      if (st.mode === 'real') { S.exam[E.id] = Math.max(S.exam[E.id] || 0, pct); save(); addXP(pct >= E.pass ? 40 : 15); }
      main.innerHTML = `<div class="page wrap"><a class="btn soft sm" href="#exam">‹ ${T('Thi thử', '模拟考试')}</a>
        <div class="exres card"><div class="exbig ${pct >= E.pass ? 'g' : 'b'}">${pct}%</div><p>${pct >= E.pass ? T('Đạt mức tham khảo (≥ 60%).', '达到参考合格线（≥60%）。') : T('Chưa đạt mức tham khảo 60%. Xem lại các câu sai bên dưới.', '未达到 60% 参考线，请看下面的错题。')}</p>
          <div class="exsc">${R.map(r => r.tot ? `<div><b>${esc(r.s.name)}</b><span>${r.got}/${r.tot}</span><i style="--w:${r.pct}%"></i></div>` : `<div><b>${esc(r.s.name)}</b><span>—</span><small class="muted">${T('tự đánh giá', '自评')}</small></div>`).join('')}</div>
          <p class="muted" style="font-size:13px">${T('Điểm tính theo tỉ lệ câu đúng, để tham khảo; điểm chính thức HSK 3.0 do 汉考国际 quy đổi riêng.', '分数按答对比例计算，仅供参考；正式成绩由汉考国际换算。')}</p>
          <div class="ctrl" style="justify-content:center"><button class="btn" id="exAgain">${T('Làm lại', '重做')}</button><a class="btn soft" href="#exam">${T('Đề khác', '其他试卷')}</a></div></div>
        ${R.map((r, si) => `<section class="expart"><h2>${esc(r.s.name)}${r.tot ? ` · ${r.got}/${r.tot}` : ''}</h2>${r.rows.map(x => review(x, si)).join('')}</section>`).join('')}</div>`;
      $('#exAgain', main).onclick = () => { st.ans = {}; st.done = false; intro(); };
      $$('.explay', main).forEach(b => b.onclick = () => playItem(b.dataset.k, false));
      scrollTo(0, 0);
    };
    const review = (x) => {
      const { k, p, it, a, ok, note } = x, n = NUM[k], listen = !!it.a, follower = !it.a && x.k.startsWith(E.sections.findIndex(s => s.id === 'L') + '.');
      const optText = i => i == null ? '—' : p.type === 'pic' ? it.opts[i] : (p.type === 'bank' || p.type === 'fill') ? `${L[i]} ${typeof p.bank[i] === 'string' ? p.bank[i] : p.bank[i].e || p.bank[i].t}` : `${L[i]} ${it.opts[i]}`;
      const ty = it.type || p.type, choice = ['pic', 'bank', 'fill', 'mc'].includes(ty);
      const yours = ty === 'tf' ? (a == null ? '—' : ['√', '×'][a]) : ty === 'speak' ? T('(bản ghi âm)', '（录音）') : choice ? optText(a) : (a || '—');
      const right = ty === 'tf' ? ['√', '×'][it.ans] : ty === 'fillin' ? it.ans[0] : choice ? optText(it.ans) : ty === 'char' || ty === 'order' ? it.ans : it.model || '';
      return `<div class="exrv ${ok === null ? 'self' : ok ? 'ok' : 'no'}"><div class="exno">${n}${listen ? `<button class="icon-btn explay" data-k="${k}">▶</button>` : ''}</div><div>
        ${follower && it.q ? `<p class="han">${T('Hỏi', '问')}：${ruby(it.q)}</p>` : ''}${listen ? `<p class="han exscript">${it.a.map(([w, l]) => `${w ? w + '：' : ''}${ruby(l)}`).join('<br>')}${it.q ? `<br>${T('Hỏi', '问')}：${ruby(it.q)}` : ''}</p>` : it.t ? `<p class="han">${ruby(it.t)}</p>` : it.w ? `<p><b class="han">${esc(it.w)}</b></p>` : it.prompt ? `<p>${esc(it.prompt)}</p>` : ''}
        ${it.q && !listen && !follower ? `<p class="han">${ruby(String(it.q))}</p>` : ''}
        ${it.s ? `<p class="han">${ruby(it.s)}</p>` : ''}${it.src ? `<p>${esc(it.src)}</p>` : ''}<p>${ok === null ? '◇' : ok ? '✓' : '✗'} ${T('Bạn chọn', '你的答案')}: <b class="han">${esc(String(yours))}</b>${ok && !note ? '' : ` · ${T('Đáp án', '答案')}: <b class="han">${esc(String(right))}</b>`}</p>${note ? `<p class="muted">${esc(note)}</p>` : ''}</div></div>`;
    };
    intro();
  }
  window.vExam = vExam;
  if (/^#exam/.test(location.hash)) C.render();
})();
