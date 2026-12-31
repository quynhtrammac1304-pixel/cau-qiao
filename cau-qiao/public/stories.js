/* Truyện giao tiếp cho người mới (Cầu · 桥 biên soạn): nghe trước, ngữ pháp sau.
   Mỗi truyện học trong 3 buổi: 1) nghe hiểu, 2) tự khám phá cấu trúc, 3) nói và dùng.
   Bài khóa (đã tách từ, có pinyin, nghĩa): scripts/texts-zh-src/e.js → texts-zh.js. */
window.STORIES_ZH = [
{ id: 's1', lv: 1, cast: { '李月': 'Lý Nguyệt, bạn cùng phòng người Bắc Kinh', '阿兰': 'Lan, sinh viên Việt Nam mới sang' },
  t: 'Truyện 1. Bạn tên là gì?', scene: 'Ngày đầu ở ký túc xá Bắc Kinh, Lan gặp bạn cùng phòng.', icon: 'door',
  words: [['你好', 'nǐ hǎo', 'xin chào'], ['叫', 'jiào', 'tên là, gọi'], ['什么', 'shénme', 'gì, cái gì'], ['名字', 'míngzi', 'tên'], ['是', 'shì', 'là'], ['中国人', 'Zhōngguó rén', 'người Trung Quốc'], ['越南人', 'Yuènán rén', 'người Việt Nam'], ['吗', 'ma', '(trợ từ hỏi) … không?'], ['呢', 'ne', 'còn … thì sao?'], ['认识', 'rènshi', 'quen biết'], ['高兴', 'gāoxìng', 'vui'], ['也', 'yě', 'cũng']],
  quiz: [
    { q: 'Bạn cùng phòng của Lan tên là gì?', o: ['李月', '王明', '阿兰'], a: 0 },
    { q: 'Lý Nguyệt là người ở đâu?', o: ['Thượng Hải', 'Bắc Kinh', 'Việt Nam'], a: 1 },
    { q: 'Lan có phải người Trung Quốc không?', o: ['Có', 'Không, Lan là người Việt Nam'], a: 1 },
  ],
  find: [
    { ex: ['你是中国人吗？', '你叫什么名字？'], hl: ['吗', '什么'], q: 'Trong hai câu hỏi này, câu nào KHÔNG có 吗?', o: ['你是中国人吗？', '你叫什么名字？'], a: 1,
      rule: 'Câu hỏi có/không: thêm 吗 vào cuối câu kể. Câu đã có từ để hỏi (什么, 几, 哪儿…) thì không thêm 吗 nữa.', err: 'Người Việt hay nói 你叫什么名字吗？ — thừa 吗.' },
    { ex: ['你叫什么名字？', '我叫阿兰。'], hl: ['什么', '阿兰'], q: 'Câu trả lời 阿兰 đứng ở vị trí nào so với 什么 trong câu hỏi?', o: ['Đứng đầu câu', 'Đúng chỗ của 什么', 'Cuối câu, sau 吗'], a: 1,
      rule: 'Từ để hỏi đứng đúng chỗ của câu trả lời, không đảo lên đầu câu như tiếng Anh.', err: 'Đừng nói 什么你叫名字？' },
    { ex: ['不是，我是越南人。你呢？'], hl: ['呢'], q: '你呢？ ở đây nghĩa là gì?', o: ['Bạn đâu rồi?', 'Còn bạn thì sao?', 'Bạn là ai?'], a: 1,
      rule: 'Danh từ / đại từ + 呢？ hỏi lại cùng câu hỏi vừa rồi: "Còn … thì sao?". Rất tiện khi trò chuyện.', err: '' },
    { ex: ['我是越南人。', '我不是中国人。'], hl: ['是', '不是'], q: 'Muốn nói "không phải", 不 đặt ở đâu?', o: ['Trước 是', 'Sau 是', 'Cuối câu'], a: 0,
      rule: 'A 是 B (A là B) · A 不是 B (A không phải B). 不 luôn đứng trước động từ.', err: 'Người Việt hay bỏ 是: 我越南人 ✗ → 我是越南人 ✓' },
  ],
  drill: [
    { pat: '我叫 ___ 。', fill: ['阿兰', '李月', '王明'], vi: 'Tôi tên là ___.' },
    { pat: '你是 ___ 人吗？', fill: ['中国', '越南', '北京'], vi: 'Bạn là người ___ à?' },
  ],
  order: [
    { ok: ['你', '叫', '什么', '名字', '？'], vi: 'Bạn tên là gì?' },
    { ok: ['我', '不', '是', '中国', '人', '。'], vi: 'Tôi không phải người Trung Quốc.' },
    { ok: ['认识', '你', '很', '高兴', '！'], vi: 'Rất vui được làm quen với bạn!' },
  ],
  ask: [
    { q: '你叫什么名字？', vi: 'Bạn tên là gì?', a: '我叫阿兰。', av: 'Tôi tên là Lan.' },
    { q: '你是中国人吗？', vi: 'Bạn là người Trung Quốc à?', a: '不是，我是越南人。', av: 'Không phải, tôi là người Việt Nam.' },
    { q: '你是北京人吗？', vi: 'Bạn là người Bắc Kinh à?', a: '不是，我是河内人。', av: 'Không phải, tôi là người Hà Nội.' },
  ],
  me: { tpl: '你好！我叫{名字}。我是{国家}人。认识你很高兴！', vi: 'Chào bạn! Tôi tên là … Tôi là người … Rất vui được làm quen!', fields: { '名字': 'Tên bạn (chữ Hán hoặc pinyin)', '国家': 'Nước (ví dụ: 越南)' } } },

{ id: 's2', lv: 1, cast: { '阿兰': 'Lan', '李月': 'Lý Nguyệt' },
  t: 'Truyện 2. Nhà bạn có mấy người?', scene: 'Buổi tối trong phòng ký túc xá, hai bạn hỏi nhau về tuổi và gia đình.', icon: 'home',
  words: [['今年', 'jīnnián', 'năm nay'], ['多大', 'duō dà', 'bao nhiêu tuổi'], ['岁', 'suì', 'tuổi'], ['家', 'jiā', 'nhà, gia đình'], ['有', 'yǒu', 'có'], ['几', 'jǐ', 'mấy'], ['口', 'kǒu', '(lượng từ cho người trong nhà)'], ['爸爸', 'bàba', 'bố'], ['妈妈', 'māma', 'mẹ'], ['哥哥', 'gēge', 'anh trai'], ['妹妹', 'mèimei', 'em gái'], ['和', 'hé', 'và'], ['工作', 'gōngzuò', 'công việc'], ['没有', 'méiyǒu', 'không có']],
  quiz: [
    { q: 'Lan bao nhiêu tuổi?', o: ['19 tuổi', '20 tuổi', '8 tuổi'], a: 1 },
    { q: 'Nhà Lan có mấy người?', o: ['3 người', '4 người', '5 người'], a: 1 },
    { q: 'Lý Nguyệt có anh trai không?', o: ['Có', 'Không, chỉ có một em gái'], a: 1 },
  ],
  find: [
    { ex: ['你今年多大？', '你妹妹几岁？'], hl: ['多大', '几岁'], q: 'Hỏi tuổi em bé 8 tuổi nên dùng câu nào?', o: ['你今年多大？', '你几岁？'], a: 1,
      rule: '几岁 hỏi trẻ em (dưới 10 tuổi); 多大 hỏi người trẻ, bạn bè. Với người lớn tuổi, nói lịch sự: 您多大年纪？', err: '' },
    { ex: ['我家有四口人。', '我没有哥哥。'], hl: ['有', '没有'], q: 'Phủ định của 有 là gì?', o: ['不有', '没有'], a: 1,
      rule: '有 → phủ định luôn là 没有, không bao giờ nói 不有.', err: '我不有哥哥 ✗ → 我没有哥哥 ✓' },
    { ex: ['我家有四口人。', '我有一个妹妹。'], hl: ['口', '个'], q: 'Giữa số và danh từ người ta thêm gì?', o: ['Không thêm gì', 'Một lượng từ (口, 个…)'], a: 1,
      rule: 'Số + lượng từ + danh từ: 四口人, 一个妹妹. 口 chỉ dùng khi đếm người trong nhà.', err: 'Đừng nói 一妹妹 hay 四人.' },
    { ex: ['爸爸、妈妈、哥哥和我'], hl: ['和'], q: '和 dùng để nối gì?', o: ['Nối hai danh từ', 'Nối hai câu'], a: 0,
      rule: '和 chỉ nối danh từ / đại từ (A 和 B). Không dùng 和 để nối hai câu như "và" tiếng Việt.', err: '我十九岁和我是学生 ✗' },
  ],
  drill: [
    { pat: '我家有 ___ 口人。', fill: ['三', '四', '五'], vi: 'Nhà tôi có ___ người.' },
    { pat: '我有一个 ___ 。', fill: ['哥哥', '妹妹', '朋友'], vi: 'Tôi có một ___.' },
  ],
  order: [
    { ok: ['你', '家', '有', '几', '口', '人', '？'], vi: 'Nhà bạn có mấy người?' },
    { ok: ['我', '没有', '哥哥', '。'], vi: 'Tôi không có anh trai.' },
    { ok: ['她', '八', '岁', '。'], vi: 'Em ấy tám tuổi.' },
  ],
  ask: [
    { q: '你今年多大？', vi: 'Năm nay bạn bao nhiêu tuổi?', a: '我二十岁。', av: 'Tôi hai mươi tuổi.' },
    { q: '你家有几口人？', vi: 'Nhà bạn có mấy người?', a: '我家有四口人。', av: 'Nhà tôi có bốn người.' },
    { q: '你有妹妹吗？', vi: 'Bạn có em gái không?', a: '没有，我有一个哥哥。', av: 'Không có, tôi có một anh trai.' },
  ],
  me: { tpl: '我今年{年龄}岁。我家有{人数}口人：{家人}和我。', vi: 'Năm nay tôi … tuổi. Nhà tôi có … người: … và tôi.', fields: { '年龄': 'Tuổi (ví dụ: 二十)', '人数': 'Số người (ví dụ: 四)', '家人': 'Thành viên (ví dụ: 爸爸、妈妈、哥哥)' } } },

{ id: 's3', lv: 1, cast: { '李月': 'Lý Nguyệt', '阿兰': 'Lan' },
  t: 'Truyện 3. Bây giờ mấy giờ?', scene: 'Sáng thứ Hai, hai bạn chuẩn bị đi học và hẹn nhau buổi chiều.', icon: 'clock',
  words: [['现在', 'xiànzài', 'bây giờ'], ['点', 'diǎn', 'giờ'], ['半', 'bàn', 'rưỡi'], ['我们', 'wǒmen', 'chúng tôi, chúng ta'], ['上课', 'shàngkè', 'vào học'], ['今天', 'jīntiān', 'hôm nay'], ['星期一', 'xīngqīyī', 'thứ Hai'], ['汉语', 'Hànyǔ', 'tiếng Hán'], ['下午', 'xiàwǔ', 'buổi chiều'], ['课', 'kè', 'tiết học, bài học'], ['商店', 'shāngdiàn', 'cửa hàng'], ['一起', 'yìqǐ', 'cùng nhau'], ['吧', 'ba', '(trợ từ) … nhé'], ['怎么样', 'zěnmeyàng', 'thế nào']],
  quiz: [
    { q: 'Lúc đó là mấy giờ?', o: ['7 giờ', '7 giờ rưỡi', '8 giờ'], a: 1 },
    { q: 'Hôm nay là thứ mấy?', o: ['Thứ Hai', 'Thứ Ba', 'Chủ nhật'], a: 0 },
    { q: 'Buổi chiều hai bạn đi đâu, lúc mấy giờ?', o: ['Đi học, 8 giờ', 'Đi cửa hàng, 2 giờ', 'Về nhà, 2 giờ rưỡi'], a: 1 },
  ],
  find: [
    { ex: ['下午我去商店。', '我们几点上课？'], hl: ['下午', '几点'], q: 'Từ chỉ thời gian đứng ở đâu?', o: ['Sau động từ', 'Trước động từ', 'Cuối câu'], a: 1,
      rule: 'Thời gian đứng TRƯỚC động từ (trước hoặc sau chủ ngữ đều được): 下午我去 / 我下午去.', err: 'Người Việt hay đặt cuối câu: 我去商店下午 ✗' },
    { ex: ['七点半。', '两点去。'], hl: ['点半', '两点'], q: '"Hai giờ" nói là gì?', o: ['二点', '两点'], a: 1,
      rule: 'Giờ: số + 点 (+ 半 rưỡi / 分 phút). "Hai giờ" luôn là 两点, không nói 二点.', err: '' },
    { ex: ['我们一起去吧。'], hl: ['吧'], q: '吧 cuối câu này mang ý gì?', o: ['Rủ rê, đề nghị: "… nhé"', 'Hỏi có/không'], a: 0,
      rule: 'Câu + 吧: đề nghị, rủ rê nhẹ nhàng ("… nhé, … đi").', err: '' },
    { ex: ['两点去，怎么样？'], hl: ['怎么样'], q: 'Câu + 怎么样？ dùng để làm gì?', o: ['Hỏi ý kiến về đề nghị', 'Hỏi giờ'], a: 0,
      rule: 'Đưa ra đề nghị rồi thêm 怎么样？ để hỏi ý người kia: "… thế nào?".', err: '' },
  ],
  drill: [
    { pat: '现在 ___ 点。', fill: ['七', '两', '十'], vi: 'Bây giờ là ___ giờ.' },
    { pat: '___ 我去商店。', fill: ['下午', '今天', '星期一'], vi: '___ tôi đi cửa hàng.' },
  ],
  order: [
    { ok: ['我们', '几', '点', '上课', '？'], vi: 'Chúng ta mấy giờ vào học?' },
    { ok: ['下午', '我', '去', '商店', '。'], vi: 'Buổi chiều tôi đi cửa hàng.' },
    { ok: ['我们', '一起', '去', '吧', '。'], vi: 'Chúng mình cùng đi nhé.' },
  ],
  ask: [
    { q: '现在几点？', vi: 'Bây giờ mấy giờ?', a: '现在八点半。', av: 'Bây giờ là tám giờ rưỡi.' },
    { q: '今天星期几？', vi: 'Hôm nay thứ mấy?', a: '今天星期一。', av: 'Hôm nay thứ Hai.' },
    { q: '你下午有课吗？', vi: 'Chiều nay bạn có tiết không?', a: '没有，下午我去商店。', av: 'Không có, chiều tôi đi cửa hàng.' },
  ],
  me: { tpl: '我每天{时间}上课。今天下午我去{地方}。', vi: 'Hằng ngày tôi vào học lúc … Chiều nay tôi đi …', fields: { '时间': 'Giờ (ví dụ: 八点)', '地方': 'Nơi (ví dụ: 商店)' } } },
];

/* các câu được ghép trong bài luyện (để tạo sẵn giọng đọc) */
window.STORIES_SAY = window.STORIES_ZH.flatMap(s => [...s.drill.flatMap(d => d.fill.map(w => d.pat.replace('___', w).replace(/\s+/g, ''))), ...s.order.map(o => o.ok.join(''))]);

(() => {
  const SESS = [
    { k: 'b1', t: 'Buổi 1 · Nghe và hiểu', d: 'Nghe truyện chưa có chữ, trả lời câu hỏi, rồi mới xem chữ và học từ mới.' },
    { k: 'b2', t: 'Buổi 2 · Tự khám phá', d: 'Nói theo từng câu, tự tìm quy tắc trong truyện, luyện thay từ và sắp xếp câu.' },
    { k: 'b3', t: 'Buổi 3 · Nói và dùng', d: 'Trả lời câu hỏi bằng lời, nhập vai với nhân vật, nói về chính bạn.' },
  ];
  const COL = { '阿兰': ['#B8171F', '#FFE3E4'], '李月': ['#032D65', '#DCE6F5'], '王老师': ['#8A6400', '#FFF3CF'] };
  const ICONS = {
    door: '<path d="M18 8h28v52H18z"/><path d="M40 34h2"/><path d="M10 60h44"/>',
    home: '<path d="M8 30 32 10l24 20"/><path d="M14 26v30h36V26"/><path d="M27 56V40h10v16"/>',
    clock: '<circle cx="32" cy="32" r="24"/><path d="M32 18v14l9 6"/>',
  };
  const av = sp => { const c = COL[sp] || ['#4A5875', '#EEF1F6']; return `<span class="st-av" style="background:${c[1]};color:${c[0]}" aria-hidden="true">${sp.slice(-1)}</span>`; };
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

  window.vStories = main => {
    const { esc, S, save, speak, openCoach, addXP, toast, kTextHTML, wireKText, V, today } = window.CQ;
    const P = (S.seen.story ||= {});
    const [, sid, sk] = location.hash.match(/^#truyen(?:-(s\d+))?(?:-(b\d))?/) || [];
    const st = window.STORIES_ZH.find(s => s.id === sid);
    let stopped = false; const stop = () => { stopped = true; speechSynthesis?.cancel?.(); document.querySelectorAll('audio').forEach(a => a.pause()); };
    window.CQ.onCleanup(stop);
    const T = id => window.TEXTS_ZH?.[id];
    const zhLine = l => l[1].map(x => x[0]).join('');
    const playSeq = (lines, onLine, done, rate = 1) => { stopped = false; let i = 0; const next = () => { if (stopped || i >= lines.length) { onLine(-1); done && done(); return; } onLine(i); speak(lines[i], { lang: 'zh-CN', rate, onend: () => setTimeout(() => { i++; next(); }, 350) }); }; next(); };

    if (!st) { // danh sách truyện
      main.innerHTML = `<div class="page wrap st"><div class="page-head"><h1>Truyện giao tiếp</h1>
        <p class="lead">Học như người bản xứ học tiếng mẹ đẻ: <b>nghe truyện trước, ngữ pháp sau</b>. Mỗi truyện ngắn dùng từ HSK 1, học trong 3 buổi. Từ và câu được tự động đưa vào thẻ ôn theo lịch 1–3–7–14–30 ngày.</p></div>
        <div class="st-cast"><span>${av('阿兰')} <b>阿兰 Lan</b> sinh viên Việt Nam mới sang Bắc Kinh</span><span>${av('李月')} <b>李月 Lý Nguyệt</b> bạn cùng phòng người Bắc Kinh</span></div>
        <div class="st-list">${window.STORIES_ZH.map((s, i) => { const p = P[s.id] || {}; const n = SESS.filter(x => p[x.k]).length; return `<a class="st-card" href="#truyen-${s.id}">
          <svg class="st-ic" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[s.icon]}</svg>
          <span class="st-n">${i + 1}</span><b>${esc(s.t)}</b><span class="han st-zt">${esc(T(s.id)?.t || '')}</span><small>${esc(s.scene)}</small>
          <span class="st-prog" aria-label="Đã học ${n}/3 buổi">${SESS.map(x => `<i class="${p[x.k] ? 'on' : ''}"></i>`).join('')}</span></a>`; }).join('')}</div></div>`;
      return;
    }

    if (!sk) { // trang truyện: chọn buổi
      const p = P[st.id] || {};
      main.innerHTML = `<div class="page wrap st"><a class="btn soft sm" href="#truyen">‹ Truyện giao tiếp</a>
        <div class="page-head"><h1>${esc(st.t)}</h1><p class="han st-zt" style="font-size:26px">${esc(T(st.id)?.t || '')}</p><p class="lead">${esc(st.scene)}</p></div>
        <div class="st-sess">${SESS.map((x, i) => `<a class="st-s${p[x.k] ? ' done' : ''}" href="#truyen-${st.id}-${x.k}"><span class="st-sn">${p[x.k] ? '✓' : i + 1}</span><b>${x.t}</b><small>${x.d}</small></a>`).join('')}</div>
        <p class="muted" style="margin-top:20px">Nên học mỗi buổi vào một ngày khác nhau. Nghe lại truyện giữa các buổi giúp nhớ lâu hơn.</p></div>`;
      return;
    }

    const L = { id: st.id, words: st.words.map(w => w[0]) };
    const text = T(st.id); const lines = text.s.map(zhLine);
    const steps = [];
    /* ----- buổi 1 ----- */
    if (sk === 'b1') {
      steps.push({ h: 'Nghe truyện, chưa nhìn chữ', body: () => `<p class="lead">${esc(st.scene)} Hãy nghe cả truyện 2–3 lần. Chưa cần hiểu hết từng chữ, chỉ cần đoán: ai nói, nói về chuyện gì.</p>
        <div class="st-blind">${text.s.map((l, i) => `<div class="st-bl" data-i="${i}">${av(l[0])}<span class="st-wave"><i></i><i></i><i></i><i></i><i></i></span></div>`).join('')}</div>
        <div class="ctrl"><button class="btn" data-play="1">▶ Nghe truyện</button><button class="btn soft" data-play=".75">▶ Nghe chậm</button></div>`,
        wire: box => box.querySelectorAll('[data-play]').forEach(b => b.onclick = () => playSeq(lines, i => box.querySelectorAll('.st-bl').forEach(x => x.classList.toggle('on', +x.dataset.i === i)), null, +b.dataset.play)) });
      steps.push({ h: 'Bạn nghe được gì?', body: () => st.quiz.map((q, qi) => `<div class="st-q" data-q="${qi}"><p><b>${qi + 1}.</b> ${esc(q.q)}</p><div class="st-opts">${q.o.map((o, oi) => `<button data-o="${oi}" class="${/[\u4e00-\u9fff]/.test(o) ? 'han' : ''}">${esc(o)}</button>`).join('')}</div></div>`).join('') + `<button class="btn soft sm" data-relisten>▶ Nghe lại truyện</button>`,
        wire: box => { box.querySelectorAll('.st-q').forEach(qe => { const q = st.quiz[+qe.dataset.q]; qe.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const ok = +b.dataset.o === q.a; b.classList.add(ok ? 'ok' : 'bad'); if (ok) qe.querySelectorAll('[data-o]').forEach(x => x.disabled = true); }); }); box.querySelector('[data-relisten]').onclick = () => playSeq(lines, () => {}); } });
      steps.push({ h: 'Nghe lại, lần này có chữ', body: () => `<p class="muted">Rê chuột hoặc chạm vào từ để xem pinyin và nghĩa. Bấm 🔊 để nghe từng câu. Có thể tắt dịch nghĩa để tự hiểu.</p>${kTextHTML(L)}`, wire: box => wireKText(box, L) });
      steps.push({ h: 'Từ mới trong truyện', body: () => `<div class="st-words">${st.words.map(w => `<button class="st-w" data-say="${esc(w[0])}"><span class="han">${esc(w[0])}</span><small>${esc(w[1])}</small><em>${esc(w[2])}</em></button>`).join('')}</div><p class="muted">Bấm vào từ để nghe. Khi hoàn thành buổi, các từ này được đưa vào thẻ ôn.</p>`,
        wire: box => box.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say, { lang: 'zh-CN' })) });
    }
    /* ----- buổi 2 ----- */
    if (sk === 'b2') {
      steps.push({ h: 'Nghe và nói theo từng câu', body: () => `<p class="muted">Nghe một câu, rồi bấm "Tôi nói" để ghi âm và so với câu mẫu.</p><div class="st-shadow">${text.s.map((l, i) => `<div class="st-sh">${av(l[0])}<span class="han">${esc(lines[i])}</span><button class="icon-btn" data-l="${i}" aria-label="Nghe">🔊</button><button class="btn soft sm" data-c="${i}">Tôi nói</button></div>`).join('')}</div>`,
        wire: box => { box.querySelectorAll('[data-l]').forEach(b => b.onclick = () => speak(lines[+b.dataset.l], { lang: 'zh-CN' })); box.querySelectorAll('[data-c]').forEach(b => b.onclick = () => openCoach(lines[+b.dataset.c], text.s[+b.dataset.c][2])); } });
      st.find.forEach((f, fi) => steps.push({ h: `Tự khám phá ${fi + 1}/${st.find.length}`, body: () => {
        const mark = s => { let h = esc(s); f.hl.forEach(w => { h = h.split(esc(w)).join(`<mark>${esc(w)}</mark>`); }); return h; };
        return `<div class="st-ex">${f.ex.map(e => `<p class="han"><button class="icon-btn" data-say="${esc(e)}" aria-label="Nghe">🔊</button> ${mark(e)}</p>`).join('')}</div>
          <p class="st-ask">${esc(f.q)}</p><div class="st-opts">${f.o.map((o, oi) => `<button data-o="${oi}" class="${/[\u4e00-\u9fff]/.test(o) ? 'han' : ''}">${esc(o)}</button>`).join('')}</div>
          <div class="st-rule" hidden><b>Quy tắc</b><p>${esc(f.rule)}</p>${f.err ? `<p class="st-err">⚠ ${esc(f.err)}</p>` : ''}</div>`; },
        wire: box => { box.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say, { lang: 'zh-CN' }));
          box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const ok = +b.dataset.o === f.a; b.classList.add(ok ? 'ok' : 'bad'); box.querySelector('.st-rule').hidden = false; box.querySelectorAll('[data-o]').forEach(x => x.disabled = true); }); } }));
      steps.push({ h: 'Luyện thay từ', body: () => st.drill.map((d, di) => `<div class="st-drill" data-d="${di}"><p class="han st-pat">${esc(d.pat).replace('___', '<span class="st-blank">＿＿</span>')}</p><p class="muted">${esc(d.vi)}</p><div class="st-opts">${d.fill.map(w => `<button class="han" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>`).join(''),
        wire: box => box.querySelectorAll('.st-drill').forEach(de => { const d = st.drill[+de.dataset.d]; de.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const s = d.pat.replace('___', b.dataset.w).replace(/\s+/g, ''); de.querySelector('.st-pat').innerHTML = esc(d.pat).replace('___', `<span class="st-blank on">${esc(b.dataset.w)}</span>`); speak(s, { lang: 'zh-CN' }); }); }) });
      steps.push({ h: 'Sắp xếp thành câu', body: () => st.order.map((o, oi) => `<div class="st-ord" data-k="${oi}"><p class="muted">${esc(o.vi)}</p><div class="st-built han" aria-live="polite"></div><div class="st-opts st-chips">${shuffle(o.ok.map((w, i) => [w, i])).map(([w, i]) => `<button class="han" data-i="${i}">${esc(w)}</button>`).join('')}</div><button class="btn soft sm" data-reset>Làm lại</button></div>`).join(''),
        wire: box => box.querySelectorAll('.st-ord').forEach(oe => { const o = st.order[+oe.dataset.k]; let got = []; const built = oe.querySelector('.st-built');
          const paint = () => { built.textContent = got.map(i => o.ok[i]).join(''); if (got.length === o.ok.length) { const ok = got.every((g, j) => o.ok[g] === o.ok[j]); built.classList.toggle('ok', ok); built.classList.toggle('bad', !ok); if (ok) speak(o.ok.join(''), { lang: 'zh-CN' }); } else built.classList.remove('ok', 'bad'); };
          oe.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { got.push(+b.dataset.i); b.disabled = true; paint(); });
          oe.querySelector('[data-reset]').onclick = () => { got = []; oe.querySelectorAll('[data-i]').forEach(b => b.disabled = false); paint(); }; }) });
    }
    /* ----- buổi 3 ----- */
    if (sk === 'b3') {
      steps.push({ h: 'Hỏi nhanh – trả lời bằng lời', body: () => `<p class="muted">Nghe câu hỏi, <b>trả lời to thành tiếng</b> trước, rồi mới bấm xem câu gợi ý để so sánh.</p>${st.ask.map((a, ai) => `<div class="st-qa" data-a="${ai}"><div class="st-qq">${av('李月')}<button class="btn soft sm" data-q>▶ Nghe câu hỏi</button><span class="han st-hide">${esc(a.q)}</span></div>
        <div class="st-ans" hidden><p class="han">${esc(a.a)}</p><p class="muted">${esc(a.av)}</p><button class="btn soft sm" data-c>Luyện câu này</button></div><button class="btn ghost sm" data-show>Xem gợi ý</button></div>`).join('')}`,
        wire: box => box.querySelectorAll('.st-qa').forEach(qe => { const a = st.ask[+qe.dataset.a]; qe.querySelector('[data-q]').onclick = () => { speak(a.q, { lang: 'zh-CN' }); qe.querySelector('.st-hide').classList.add('on'); };
          qe.querySelector('[data-show]').onclick = e => { qe.querySelector('.st-ans').hidden = false; e.currentTarget.hidden = true; speak(a.a, { lang: 'zh-CN' }); };
          qe.querySelector('[data-c]').onclick = () => openCoach(a.a, a.av); }) });
      steps.push({ h: 'Nhập vai với nhân vật', body: () => { const roles = [...new Set(text.s.map(l => l[0]))]; return `<p class="muted">Chọn vai của bạn. Nhân vật kia sẽ nói, đến lượt bạn thì câu bị ẩn, chỉ hiện nghĩa tiếng Việt: hãy tự nói câu tiếng Trung, rồi bấm để xem đáp án.</p>
        <div class="ctrl">${roles.map(r => `<button class="btn soft" data-role="${esc(r)}">${av(r)} Tôi là ${esc(r)}</button>`).join('')}</div><div class="st-rp"></div>`; },
        wire: box => box.querySelectorAll('[data-role]').forEach(b => b.onclick = () => { const me = b.dataset.role, rp = box.querySelector('.st-rp'); let i = 0; stop(); stopped = false;
          const step = () => { if (stopped || i >= text.s.length) { if (i >= text.s.length) { rp.insertAdjacentHTML('beforeend', '<p class="st-done">Hoàn thành vai diễn! 🎉</p>'); addXP(10); } return; }
            const l = text.s[i]; const idx = i;
            if (l[0] === me) { rp.insertAdjacentHTML('beforeend', `<div class="st-turn me">${av(l[0])}<div><p class="muted">${esc(l[2])}</p><p class="han st-hide" data-k="${idx}">${esc(lines[idx])}</p><button class="btn soft sm" data-rev="${idx}">Xem và nghe</button> <button class="btn sm" data-next="${idx}">Câu tiếp ›</button></div></div>`);
              rp.querySelector(`[data-rev="${idx}"]`).onclick = () => { rp.querySelector(`[data-k="${idx}"]`).classList.add('on'); speak(lines[idx], { lang: 'zh-CN' }); };
              rp.querySelector(`[data-next="${idx}"]`).onclick = e => { e.currentTarget.disabled = true; i++; step(); };
            } else { rp.insertAdjacentHTML('beforeend', `<div class="st-turn">${av(l[0])}<div><p class="han">${esc(lines[idx])}</p><p class="muted">${esc(l[2])}</p></div></div>`); speak(lines[idx], { lang: 'zh-CN', onend: () => setTimeout(() => { i++; step(); }, 400) }); }
            rp.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
          rp.innerHTML = ''; step(); }) });
      steps.push({ h: 'Nói về chính bạn', body: () => `<p class="muted">${esc(st.me.vi)}</p><div class="st-me">${Object.entries(st.me.fields).map(([k, ph]) => `<label>${esc(ph)}<input class="han" data-f="${esc(k)}" autocomplete="off"></label>`).join('')}</div>
        <p class="han st-out" aria-live="polite"></p><div class="ctrl"><button class="btn" data-say>▶ Nghe câu của tôi</button><button class="btn soft" data-c>Tôi nói</button></div>`,
        wire: box => { const out = box.querySelector('.st-out'); const build = () => { let s = st.me.tpl; box.querySelectorAll('[data-f]').forEach(i => { s = s.replace(`{${i.dataset.f}}`, i.value.trim() || '___'); }); out.textContent = s; return s; };
          box.querySelectorAll('[data-f]').forEach(i => i.oninput = build); build();
          box.querySelector('[data-say]').onclick = () => speak(build().replace(/_+/g, ''), { lang: 'zh-CN' });
          box.querySelector('[data-c]').onclick = () => openCoach(build().replace(/_+/g, ''), st.me.vi); } });
    }

    let cur = 0;
    const sess = SESS.find(x => x.k === sk);
    const finish = () => {
      P[st.id] = { ...(P[st.id] || {}), [sk]: Date.now() }; S.seen.story = P;
      // đưa từ của truyện (có trong kho từ) vào thẻ ôn
      const ids = new Set(V.map(w => w.id)); st.words.forEach(w => { if (ids.has(w[0]) && !S.srs[w[0]]) S.srs[w[0]] = { b: 0, d: today() }; });
      save(); addXP(30);
      toast('Hoàn thành ' + sess.t + '. Từ mới đã vào thẻ ôn.');
      location.hash = 'truyen-' + st.id;
    };
    const paint = () => {
      stop(); const s = steps[cur];
      main.innerHTML = `<div class="page wrap st"><a class="btn soft sm" href="#truyen-${st.id}">‹ ${esc(st.t)}</a>
        <div class="st-top"><h1>${esc(sess.t)}</h1><div class="st-steps" aria-label="Bước ${cur + 1}/${steps.length}">${steps.map((_, i) => `<i class="${i < cur ? 'done' : i === cur ? 'on' : ''}"></i>`).join('')}</div></div>
        <section class="card st-box"><h2>${cur + 1}. ${esc(s.h)}</h2>${s.body()}</section>
        <div class="st-nav"><button class="btn ghost" id="stPrev" ${cur ? '' : 'disabled'}>‹ Bước trước</button>${cur < steps.length - 1 ? '<button class="btn" id="stNext">Bước tiếp ›</button>' : '<button class="btn" id="stDone">Hoàn thành buổi học ✓</button>'}</div></div>`;
      s.wire && s.wire(main.querySelector('.st-box'));
      main.querySelector('#stPrev').onclick = () => { cur--; paint(); scrollTo(0, 0); };
      main.querySelector('#stNext')?.addEventListener('click', () => { cur++; paint(); scrollTo(0, 0); });
      main.querySelector('#stDone')?.addEventListener('click', finish);
    };
    paint();
  };
})();
