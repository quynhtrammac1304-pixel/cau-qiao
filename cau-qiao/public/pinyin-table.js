/* Bảng âm tiết pinyin đầy đủ (≈ 400 âm tiết × 4 thanh), mỗi ô bấm để nghe. Dữ liệu: pinyin-table.json, audio: tts/py/<âm tiết><thanh>.mp3 */
(() => {
  const INI = ['', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'zh', 'ch', 'sh', 'r', 'z', 'c', 's'];
  const ROWS = [['Vận mẫu đơn', ['a', 'o', 'e', 'er', '-i']], ['Vận mẫu kép', ['ai', 'ei', 'ao', 'ou']], ['Vận mẫu mũi', ['an', 'en', 'ang', 'eng', 'ong']],
    ['Nhóm i', ['i', 'ia', 'ie', 'iao', 'iu', 'ian', 'in', 'iang', 'ing', 'iong']], ['Nhóm u', ['u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'ueng']], ['Nhóm ü', ['ü', 'üe', 'üan', 'ün']]];
  const ZERO = { yi: 'i', ya: 'ia', ye: 'ie', yao: 'iao', you: 'iu', yan: 'ian', yin: 'in', yang: 'iang', ying: 'ing', yong: 'iong', wu: 'u', wa: 'ua', wo: 'uo', wai: 'uai', wei: 'ui', wan: 'uan', wen: 'un', wang: 'uang', weng: 'ueng', yu: 'ü', yue: 'üe', yuan: 'üan', yun: 'ün' };
  const split = s => {
    if (ZERO[s]) return ['', ZERO[s]];
    const ini = INI.slice().sort((a, b) => b.length - a.length).find(i => i && s.startsWith(i)) || '';
    let fin = s.slice(ini.length).replace(/v/g, 'ü');
    if ('jqx'.includes(ini) && ini && fin.startsWith('u')) fin = 'ü' + fin.slice(1);
    if (['zh', 'ch', 'sh', 'r', 'z', 'c', 's'].includes(ini) && fin === 'i') fin = '-i';
    return [ini, fin];
  };
  const MARK = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
  const tone = (s, t) => { s = s.replace(/v/g, 'ü'); const v = /a/.test(s) ? 'a' : /e/.test(s) ? 'e' : /ou/.test(s) ? 'o' : (s.match(/[iouü](?!.*[iouü])/) || [])[0]; return v ? s.replace(new RegExp(v + '(?!.*' + v + ')'), MARK[v][t - 1]) : s; };
  let DATA = null;
  window.vPyTable = async main => {
    const { esc } = window.CQ;
    main.innerHTML = `<div class="page wrap pyt"><a class="btn soft sm" href="#sounds">‹ Bảng chữ cái</a><div class="page-head"><h1>Bảng âm tiết tiếng Trung</h1>
      <p class="lead">Toàn bộ âm tiết của tiếng Phổ thông, ghép từ thanh mẫu (cột) và vận mẫu (hàng). Bấm một ô để nghe cả 4 thanh.</p></div><div id="pyBox"><p class="muted">Đang tải…</p></div>
      <div class="pyt-pop" id="pyPop" role="dialog" aria-label="Bốn thanh" hidden></div></div>`;
    try { DATA ||= await (await fetch('pinyin-table.json?v=1')).json(); } catch { document.getElementById('pyBox').innerHTML = '<p class="muted">Không tải được bảng âm tiết.</p>'; return; }
    const grid = {}, extra = [];
    for (const s of Object.keys(DATA)) { const [i, f] = split(s); const ok = ROWS.some(r => r[1].includes(f)); if (ok) grid[f + '|' + i] = s; else extra.push(s); }
    const cell = s => s ? `<td><button data-s="${s}">${esc(s.replace(/v/g, 'ü'))}</button></td>` : '<td></td>';
    document.getElementById('pyBox').innerHTML = `<p class="muted">${Object.keys(DATA).length} âm tiết · cuộn ngang để xem hết bảng.</p><div class="pyt-wrap"><table class="pyt-t"><thead><tr><th scope="col"></th>${INI.map(i => `<th scope="col">${i || 'Ø'}</th>`).join('')}</tr></thead><tbody>
      ${ROWS.map(([g, fs]) => `<tr class="pyt-g"><th colspan="${INI.length + 1}" scope="rowgroup">${g}</th></tr>` + fs.map(f => `<tr><th scope="row">${f}</th>${INI.map(i => cell(grid[f + '|' + i])).join('')}</tr>`).join('')).join('')}
      </tbody></table></div>${extra.length ? `<p class="muted" style="margin-top:12px">Âm tiết đặc biệt: ${extra.map(s => `<button class="chip-a" data-s="${s}">${esc(s)}</button>`).join(' ')}</p>` : ''}`;
    const pop = document.getElementById('pyPop'); let audio = null;
    const play = (s, t) => { audio?.pause(); audio = new Audio(`tts/py/${s}${t}.mp3`); audio.play().catch(() => window.CQ.speak(DATA[s][t], { lang: 'zh-CN' })); };
    main.addEventListener('click', e => {
      const b = e.target.closest('[data-s]'); const tb = e.target.closest('[data-t]');
      if (tb) { play(tb.dataset.sy, tb.dataset.t); return; }
      if (!b) { if (!e.target.closest('#pyPop')) pop.hidden = true; return; }
      const s = b.dataset.s, ts = DATA[s];
      pop.innerHTML = `<div class="pyt-ph"><b>${esc(s.replace(/v/g, 'ü'))}</b><button class="icon-btn" data-x aria-label="Đóng">✕</button></div><div class="pyt-tones">${[1, 2, 3, 4].map(t => ts[t] ? `<button data-t="${t}" data-sy="${s}"><span class="pyt-m">${esc(tone(s, t))}</span><span class="han">${esc(ts[t])}</span></button>` : `<span class="pyt-no">${esc(tone(s, t))}<small>không có</small></span>`).join('')}</div>`;
      pop.hidden = false; const r = b.getBoundingClientRect(); pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, r.left + r.width / 2 - pop.offsetWidth / 2)) + 'px'; pop.style.top = (r.bottom + 8 + scrollY) + 'px';
      pop.querySelector('[data-x]').onclick = () => pop.hidden = true;
      const first = Object.keys(ts)[0]; play(s, first);
    });
  };
})();
