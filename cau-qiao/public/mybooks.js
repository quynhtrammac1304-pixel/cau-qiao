/* "Tài liệu của tôi" — chỉ chủ web thấy (mở bằng link ?owner=…).
   Sách PDF, audio, .zip được chọn từ máy của người dùng, đọc ngay trong trình duyệt và lưu trong IndexedDB của chính trình duyệt đó.
   Không có gì được gửi lên máy chủ. */
(() => {
  const DB = 'cq-mybooks', ST = 'files';
  const open = () => new Promise((ok, no) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST, { keyPath: 'path' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const tx = async (mode, fn) => { const db = await open(); return new Promise((ok, no) => { const t = db.transaction(ST, mode); const s = t.objectStore(ST); const out = fn(s); t.oncomplete = () => ok(out && out.result !== undefined ? out.result : out); t.onerror = () => no(t.error); }); };
  const all = () => tx('readonly', s => s.getAll());
  const put = rec => tx('readwrite', s => s.put(rec));
  const del = path => tx('readwrite', s => s.delete(path));
  const clear = () => tx('readwrite', s => s.clear());
  const kind = n => /\.(mp3|m4a|wav|ogg|aac)$/i.test(n) ? 'audio' : /\.pdf$/i.test(n) ? 'pdf' : /\.(mp4|webm|mov)$/i.test(n) ? 'video' : /\.zip$/i.test(n) ? 'zip' : 'other';
  const clean = n => n.replace(/\s*@[\w.]+/g, '').replace(/\s+\./, '.').trim();
  const nat = (a, b) => a.localeCompare(b, 'zh', { numeric: true });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const levelOf = p => { const m = p.match(/(?:level|hsk|教程)\s*([1-9])/i); return m ? +m[1] : 0; };
  const fmt = b => b > 1e6 ? (b / 1e6).toFixed(1) + ' MB' : Math.round(b / 1e3) + ' KB';

  async function addFiles(list, note) {
    let n = 0;
    for (const f of list) {
      const path = (f.webkitRelativePath || f.name);
      const k = kind(f.name);
      if (k === 'zip') {
        if (!window.JSZip) continue;
        note(`Đang mở ${f.name}…`);
        const z = await JSZip.loadAsync(f);
        for (const e of Object.values(z.files)) {
          if (e.dir || kind(e.name) === 'other' || kind(e.name) === 'zip') continue;
          const blob = await e.async('blob');
          await put({ path: f.name.replace(/\.zip$/i, '') + '/' + e.name, name: e.name.split('/').pop(), kind: kind(e.name), size: blob.size, blob, at: Date.now() }); n++;
          if (n % 10 === 0) note(`Đã lưu ${n} file…`);
        }
      } else if (k !== 'other') {
        await put({ path, name: f.name, kind: k, size: f.size, blob: f, at: Date.now() }); n++;
        if (n % 10 === 0) note(`Đã lưu ${n} file…`);
      }
    }
    return n;
  }

  let urls = [];
  const url = b => { const u = URL.createObjectURL(b); urls.push(u); return u; };

  window.vMyBooks = async main => {
    urls.forEach(URL.revokeObjectURL); urls = [];
    main.innerHTML = `<div class="page wrap mb">
      <div class="page-head"><h1>Tài liệu của tôi</h1>
      <p class="lead">Sách và audio của riêng bạn, chỉ mở trên trình duyệt này. File được đọc ngay trên máy bạn, không tải lên mạng.</p></div>
      <div class="mb-add">
        <label class="btn"><input type="file" id="mbDir" webkitdirectory multiple hidden>Chọn thư mục</label>
        <label class="btn ghost"><input type="file" id="mbFiles" multiple accept=".pdf,.mp3,.m4a,.wav,.ogg,.mp4,.webm,.zip" hidden>Chọn file (PDF, MP3, ZIP…)</label>
        <span class="muted" id="mbNote" role="status"></span>
      </div>
      <div id="mbList"><p class="muted">Đang tải…</p></div>
      <div class="mb-player" id="mbPlayer" hidden></div>
    </div>`;
    const note = s => { const e = document.getElementById('mbNote'); if (e) e.textContent = s; };
    const onPick = async e => { const fs = [...e.target.files]; if (!fs.length) return; note('Đang lưu…'); try { const n = await addFiles(fs, note); note(`Đã thêm ${n} file.`); } catch (err) { note('Không lưu được: ' + (err.message || err)); } paint(); };
    document.getElementById('mbDir').onchange = onPick; document.getElementById('mbFiles').onchange = onPick;
    try { navigator.storage?.persist?.(); } catch {}

    async function paint() {
      const recs = (await all()).sort((a, b) => nat(a.path, b.path));
      const box = document.getElementById('mbList'); if (!box) return;
      if (!recs.length) { box.innerHTML = `<div class="card"><h3>Chưa có tài liệu</h3><p class="muted" style="margin-top:8px">Bấm "Chọn thư mục" và chọn thư mục sách (ví dụ "Hsk 3.0 Level 2"), hoặc chọn file .zip audio. Video và PPT rất nặng, nên chỉ chọn khi cần.</p></div>`; return; }
      const groups = {};
      for (const r of recs) { const top = r.path.includes('/') ? r.path.split('/')[0] : 'Khác'; (groups[top] ||= []).push(r); }
      const keys = Object.keys(groups).sort((a, b) => (levelOf(a) - levelOf(b)) || nat(a, b));
      box.innerHTML = keys.map(g => {
        const rs = groups[g]; const pdf = rs.filter(r => r.kind === 'pdf'), aud = rs.filter(r => r.kind === 'audio'), vid = rs.filter(r => r.kind === 'video');
        const byLesson = {}; aud.forEach(r => { const m = clean(r.name).match(/^(\d+)[-_ ]/); (byLesson[m ? m[1] : '·'] ||= []).push(r); });
        return `<section class="mb-g"><div class="head"><div><h2>${esc(clean(g))}</h2><p class="muted">${rs.length} file · ${fmt(rs.reduce((s, r) => s + r.size, 0))}</p></div><button class="btn soft sm" data-delg="${esc(g)}">Xóa nhóm này</button></div>
          ${pdf.length ? `<h3>Sách</h3><div class="mb-docs">${pdf.map(r => `<button class="mb-doc" data-pdf="${esc(r.path)}"><b>PDF</b><span>${esc(clean(r.name))}</span><small>${fmt(r.size)}</small></button>`).join('')}</div>` : ''}
          ${vid.length ? `<h3>Video</h3><div class="mb-docs">${vid.map(r => `<button class="mb-doc" data-vid="${esc(r.path)}"><b>VIDEO</b><span>${esc(clean(r.name))}</span><small>${fmt(r.size)}</small></button>`).join('')}</div>` : ''}
          ${aud.length ? `<h3>Audio theo bài</h3><div class="mb-les">${Object.keys(byLesson).sort(nat).map(l => `<div class="mb-l"><span class="mb-ln">${l === '·' ? 'Khác' : 'Bài ' + l}</span>${byLesson[l].map(r => `<button class="chip-a" data-aud="${esc(r.path)}">${esc(clean(r.name).replace(/\.\w+$/, ''))}</button>`).join('')}</div>`).join('')}</div>` : ''}
        </section>`;
      }).join('') + `<p style="margin-top:24px"><button class="btn ghost sm" id="mbClear">Xóa tất cả tài liệu khỏi trình duyệt này</button></p>`;
      const get = p => recs.find(r => r.path === p);
      box.querySelectorAll('[data-pdf]').forEach(b => b.onclick = () => { const r = get(b.dataset.pdf); window.open(url(new Blob([r.blob], { type: 'application/pdf' })), '_blank', 'noopener'); });
      box.querySelectorAll('[data-vid]').forEach(b => b.onclick = () => player(get(b.dataset.vid), recs));
      box.querySelectorAll('[data-aud]').forEach(b => b.onclick = () => player(get(b.dataset.aud), recs));
      box.querySelectorAll('[data-delg]').forEach(b => b.onclick = async () => { if (!confirmBox(`Xóa nhóm "${clean(b.dataset.delg)}" khỏi trình duyệt? File gốc trên máy không bị ảnh hưởng.`)) return; for (const r of groups[b.dataset.delg]) await del(r.path); paint(); });
      document.getElementById('mbClear').onclick = async () => { if (!confirmBox('Xóa tất cả tài liệu khỏi trình duyệt này? File gốc trên máy không bị ảnh hưởng.')) return; await clear(); paint(); };
    }
    const confirmBox = m => window.confirm(m);

    function player(r, recs) {
      const pl = document.getElementById('mbPlayer'); if (!r || !pl) return;
      const list = recs.filter(x => x.kind === r.kind && x.path.split('/')[0] === r.path.split('/')[0]); let i = list.indexOf(r);
      const isV = r.kind === 'video';
      pl.hidden = false;
      pl.innerHTML = `<div class="mb-pl"><div class="mb-pt"><b>${esc(clean(r.name))}</b><button class="icon-btn" id="mbX" aria-label="Đóng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
        ${isV ? `<video id="mbM" controls playsinline src="${url(r.blob)}"></video>` : `<audio id="mbM" controls src="${url(r.blob)}"></audio>`}
        <div class="mb-ctl"><button class="btn soft sm" id="mbPrev">‹ Trước</button><button class="btn soft sm" id="mbBack">Lùi 3 giây</button>
        <span class="speed" role="group" aria-label="Tốc độ">${[0.6, 0.75, 0.9, 1].map(s => `<button data-sp="${s}" aria-pressed="${s === 1}">${s}×</button>`).join('')}</span>
        <button class="btn soft sm" id="mbA">Đặt A</button><button class="btn soft sm" id="mbB">Đặt B</button><button class="btn soft sm" id="mbAB" aria-pressed="false">Lặp A–B</button>
        <button class="btn soft sm" id="mbNext">Sau ›</button></div><p class="muted" id="mbABt"></p></div>`;
      const m = document.getElementById('mbM'); let A = null, B = null, loop = false, sp = 1;
      m.playbackRate = sp; m.play().catch(() => {});
      const abt = () => document.getElementById('mbABt').textContent = A != null ? `A = ${A.toFixed(1)} giây${B != null ? ` · B = ${B.toFixed(1)} giây` : ''}` : '';
      m.ontimeupdate = () => { if (loop && A != null && B != null && m.currentTime >= B) m.currentTime = A; };
      m.onended = () => { if (!loop && i < list.length - 1) player(list[i + 1], recs); };
      pl.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => { sp = +b.dataset.sp; m.playbackRate = sp; pl.querySelectorAll('[data-sp]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
      document.getElementById('mbBack').onclick = () => { m.currentTime = Math.max(0, m.currentTime - 3); };
      document.getElementById('mbA').onclick = () => { A = m.currentTime; B = null; abt(); };
      document.getElementById('mbB').onclick = () => { if (A != null && m.currentTime > A) { B = m.currentTime; loop = true; document.getElementById('mbAB').setAttribute('aria-pressed', 'true'); m.currentTime = A; } abt(); };
      document.getElementById('mbAB').onclick = e => { loop = !loop; e.currentTarget.setAttribute('aria-pressed', loop); };
      document.getElementById('mbPrev').onclick = () => i > 0 && player(list[i - 1], recs);
      document.getElementById('mbNext').onclick = () => i < list.length - 1 && player(list[i + 1], recs);
      document.getElementById('mbX').onclick = () => { m.pause(); pl.hidden = true; pl.innerHTML = ''; };
    }
    paint();
  };
})();
