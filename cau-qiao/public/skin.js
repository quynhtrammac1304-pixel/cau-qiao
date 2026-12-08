/* Giao diện. Mặc định: "Son vàng". Thư viện theme (Vườn hoa pastel, Cổ điển) chỉ dành cho chủ web:
   mở bằng đường link riêng ?owner=<mã>, trình duyệt sẽ nhớ. ?owner=off để khóa lại. */
(() => {
  const OWNER_HASH = 'beac61381e722cc94ae7fa1e4ba39c4dfa24280fd3eedfdf9f2dffffc6b372b5';
  const SKINS = [
    { id: 'sonvang', name: 'Son vàng', note: 'Mặc định · đỏ son, vàng, navy', sw: ['#B8171F', '#F9BD04', '#032D65', '#FDFDFF'] },
    { id: 'pastel', name: 'Vườn hoa pastel', note: 'Giao diện cũ · hồng, bạc hà, oải hương', sw: ['#f4a7b9', '#a8d8c8', '#c9b8e8', '#fff7f3'] },
    { id: 'classic', name: 'Cổ điển', note: 'Giao diện đầu tiên · trắng, đen, xanh', sw: ['#f5f5f7', '#1d1d1f', '#0066cc', '#ffffff'] }
  ];
  const ls = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} } };
  const qs = new URLSearchParams(location.search);
  const ownerQ = qs.get('owner');
  const isOwner = () => ls.get('cq-owner') === OWNER_HASH;
  if (ownerQ === 'off') { ls.set('cq-owner', null); ls.set('cq-skin', null); }
  const cleanUrl = () => { const u = new URL(location.href); u.searchParams.delete('owner'); u.searchParams.delete('skin'); history.replaceState(null, '', u.pathname + u.search + u.hash); };
  if (ownerQ && ownerQ !== 'off' && crypto?.subtle) {
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(ownerQ)).then(b => {
      const h = [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
      if (h === OWNER_HASH) { ls.set('cq-owner', h); cleanUrl(); location.reload(); } else cleanUrl();
    });
  } else if (ownerQ) cleanUrl();

  let skin = 'sonvang';
  if (isOwner()) { const q = qs.get('skin'); if (q && SKINS.some(s => s.id === q)) ls.set('cq-skin', q); skin = ls.get('cq-skin') || 'sonvang'; if (!SKINS.some(s => s.id === skin)) skin = 'sonvang'; }
  const root = document.documentElement;
  root.dataset.skin = skin;
  if (isOwner()) root.dataset.owner = '1';
  const font = href => { const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = href; document.head.append(f); };
  if (skin === 'sonvang') {
    font('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700&family=Playfair+Display:wght@700;800&family=Noto+Serif+SC:wght@500;700;900&display=swap');
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', '#032D65');
  }
  if (skin === 'pastel') font('https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800&display=swap');

  /* hoa rơi khi trả lời đúng: pastel = hoa pastel, son vàng = hoa mai đỏ */
  const burst = el => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 9; i++) {
      const p = document.createElement('i'); p.className = skin === 'sonvang' ? 'plum' : 'petal' + (i % 2 ? ' b' : '');
      p.style.left = cx + 'px'; p.style.top = cy + 'px';
      const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 90;
      p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', Math.sin(a) * d - 40 + 'px'); p.style.setProperty('--r', (Math.random() * 360 - 180) + 'deg');
      document.body.append(p); setTimeout(() => p.remove(), 1500);
    }
  };
  if (skin !== 'classic') new MutationObserver(ms => ms.forEach(m => { const el = m.target; if (m.attributeName === 'class' && el.classList?.contains('ok') && !(m.oldValue || '').split(' ').includes('ok') && !el.classList.contains('csy')) burst(el); }))
    .observe(root, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });

  if (skin === 'pastel') {
    const pop = () => { const h = document.querySelector('.hero h1'); if (!h || h.dataset.pop) return; h.dataset.pop = 1; h.innerHTML = h.textContent.split(/(\s+)/).map((w, i) => /\s/.test(w) ? w : `<span class="w" style="animation-delay:${i * 45}ms">${w}</span>`).join(''); };
    addEventListener('hashchange', () => setTimeout(pop, 30)); addEventListener('DOMContentLoaded', () => setTimeout(pop, 60));
  }

  /* thư viện theme: chỉ hiện với chủ web */
  if (!isOwner()) return;
  addEventListener('DOMContentLoaded', () => {
    const PAL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5C21 6.4 17 3 12 3z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="10.5" r="1"/></svg>';
    const X = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    const box = document.createElement('div'); box.className = 'thlib-dock';
    const b = document.createElement('button'); b.className = 'thlib-btn'; b.type = 'button'; b.innerHTML = PAL + '<span>Thư viện theme</span>'; b.setAttribute('aria-expanded', 'false');
    const hide = document.createElement('button'); hide.className = 'thlib-x'; hide.type = 'button'; hide.innerHTML = X; hide.setAttribute('aria-label', 'Ẩn nút Thư viện theme');
    const tab = document.createElement('button'); tab.className = 'thlib-tab'; tab.type = 'button'; tab.innerHTML = PAL; tab.setAttribute('aria-label', 'Hiện Thư viện theme'); tab.title = 'Thư viện theme';
    const p = document.createElement('div'); p.className = 'thlib'; p.hidden = true; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Thư viện theme');
    p.innerHTML = `<div class="thlib-h"><h3>Thư viện theme</h3><button type="button" class="thlib-x in" data-close aria-label="Đóng">${X}</button></div><small>Chỉ bạn (chủ web) thấy mục này. Khách luôn thấy giao diện Son vàng.</small>` +
      SKINS.map(s => `<button type="button" data-s="${s.id}" aria-pressed="${s.id === skin}"><span class="sw">${s.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span><span><b>${s.name}</b><small>${s.note}</small></span></button>`).join('');
    const close = () => { p.hidden = true; b.setAttribute('aria-expanded', 'false'); };
    const setMin = m => { ls.set('cq-thlib-min', m ? '1' : null); box.hidden = m; tab.hidden = !m; if (m) close(); };
    b.onclick = () => { p.hidden = !p.hidden; b.setAttribute('aria-expanded', String(!p.hidden)); };
    hide.onclick = () => { setMin(true); tab.focus(); };
    tab.onclick = () => { setMin(false); b.focus(); };
    p.addEventListener('click', e => { if (e.target.closest('[data-close]')) { close(); b.focus(); return; } const t = e.target.closest('[data-s]'); if (!t) return; ls.set('cq-skin', t.dataset.s); location.reload(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !p.hidden) { close(); b.focus(); } });
    box.append(b, hide);
    document.body.append(p, box, tab);
    setMin(ls.get('cq-thlib-min') === '1');
  });
})();
