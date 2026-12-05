/* Chọn giao diện: ?skin=pastel / ?skin=classic (nhớ trong trình duyệt). Hoa rơi khi trả lời đúng. */
(() => {
  const q = new URLSearchParams(location.search).get('skin');
  try { if (q) localStorage.setItem('cq-skin', q); } catch {}
  let skin = q; try { skin ||= localStorage.getItem('cq-skin'); } catch {} skin ||= 'pastel';
  if (skin !== 'pastel') return;
  document.documentElement.dataset.skin = 'pastel';
  const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800&display=swap'; document.head.append(f);
  const burst = el => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 9; i++) {
      const p = document.createElement('i'); p.className = 'petal' + (i % 2 ? ' b' : '');
      p.style.left = cx + 'px'; p.style.top = cy + 'px';
      const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 90;
      p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', Math.sin(a) * d - 40 + 'px'); p.style.setProperty('--r', (Math.random() * 360 - 180) + 'deg');
      document.body.append(p); setTimeout(() => p.remove(), 1500);
    }
  };
  new MutationObserver(ms => ms.forEach(m => { const el = m.target; if (m.attributeName === 'class' && el.classList?.contains('ok') && !(m.oldValue || '').split(' ').includes('ok') && !el.classList.contains('csy')) burst(el); }))
    .observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });
  /* hero headline: pop in word by word */
  const pop = () => { const h = document.querySelector('.hero h1'); if (!h || h.dataset.pop) return; h.dataset.pop = 1; h.innerHTML = h.textContent.split(/(\s+)/).map((w, i) => /\s/.test(w) ? w : `<span class="w" style="animation-delay:${i * 45}ms">${w}</span>`).join(''); };
  addEventListener('hashchange', () => setTimeout(pop, 30)); addEventListener('DOMContentLoaded', () => setTimeout(pop, 60));
})();
