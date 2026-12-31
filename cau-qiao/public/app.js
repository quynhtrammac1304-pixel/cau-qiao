{
/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 60000) / 864e5); };
const dayLabel = n => { const d = new Date(n * 864e5); return d.getUTCDate() + '/' + (d.getUTCMonth() + 1); };
const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
const clean = s => s.toLowerCase().replace(/[\s，。！？、,.!?…「」"'“”]/g, '');
const ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  slow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 16c0-4.4 3.6-8 8-8s8 3.6 8 8"/><path d="M12 16l-3-4"/><circle cx="12" cy="16" r="1.4" fill="currentColor"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1 11-11-3-3L5 16z"/></svg>',
  loop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>',
  flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4h11l-2 4 2 4H5"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
};

/* ---------- state ---------- */
const KEY = 'cau-qiao-v1';
const S = Object.assign({ mode: 'zh', ui: 'vi', uiManual: false, en: false, rate: 1, xp: 0, streak: 0, last: 0, log: {}, srs: {}, lv: 'all', songs: [], seen: {} }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const addXP = n => {
  const d = today();
  if (S.last !== d) { S.streak = S.last === d - 1 ? S.streak + 1 : 1; S.last = d; }
  S.xp += n; S.log[d] = (S.log[d] || 0) + n; save(); paintXP();
};

/* ---------- i18n: key: [vi, zh, en] ---------- */
const L = {
  home: ['Trang chủ', '首页', 'Home'], sounds: ['Bảng chữ cái', '字母与发音', 'Alphabet & sounds'], words: ['Từ vựng', '词汇', 'Words'], practice: ['Bài tập củng cố', '巩固练习', 'Review exercises'],
  class: ['Lớp học', '课堂', 'Classes'], mClass: ['Lịch học, vào lớp trực tuyến với giáo viên', '课表，和老师在线上课', 'Timetable and live classes'], talk: ['Giao tiếp', '会话', 'Conversation'], shadow: ['Shadowing', '跟读', 'Shadowing'], sing: ['Học hát', '学唱歌', 'Sing along'], lessons: ['Giáo trình', '课程', 'Lessons'], progress: ['Tiến độ', '进度', 'Progress'],
  streak: ['ngày liên tiếp', '天连续', 'day streak'],
  heroZh2: ['Học tiếng Trung bằng chính vốn Hán-Việt của bạn.', '用你熟悉的汉越音学中文。', 'Learn Chinese with the Sino-Vietnamese you already know.'],
  leadZh2: ['Khoảng 60% từ tiếng Việt có gốc Hán: 学习 học tập, 经济 kinh tế, 准备 chuẩn bị… Cầu chỉ cho bạn mối liên hệ đó ở từng từ, kèm truyện giao tiếp nghe trước – ngữ pháp sau, lộ trình HSK 3.0 đến cấp 9, đề thi thử có bài nghe, dịch Trung ⇄ Việt hai chiều. Miễn phí, học thử ngay không cần tài khoản.', '约六成越南语词汇源自汉语。Cầu 在每个词旁标出汉越音，配合先听后学语法的会话故事、HSK 3.0 一至九级课程、带听力的模拟考试和中越双向翻译。免费，无需注册即可开始。', 'About 60% of Vietnamese words come from Chinese. Cầu shows that link on every word, plus listen-first story dialogues, an HSK 3.0 path to level 9, mock tests with listening and two-way translation. Free, no account needed.'],
  noAcc: ['Không cần tài khoản · tiến độ lưu ngay trên máy bạn', '无需注册 · 进度保存在本机', 'No account needed · progress saved on your device'],
  heroZh: ['Cây cầu từ tiếng Việt sang tiếng Trung.', '从越南语通往中文的桥。', 'Your bridge from Vietnamese to Chinese.'],
  heroVi: ['Cây cầu từ tiếng Trung sang tiếng Việt.', '从中文通往越南语的桥。', 'Your bridge from Chinese to Vietnamese.'],
  eyeZh: ['Khóa tiếng Trung · Pinyin → HSK 7–9', '中文课程 · 拼音 → HSK 7–9', 'Chinese course · Pinyin → HSK 7–9'], eyeVi: ['Khóa tiếng Việt · Ngữ âm → Cao cấp', '越南语课程 · 语音 → 高级', 'Vietnamese course · Sounds → Advanced'],
  leadZh: ['Từ pinyin, thanh điệu đến HSK 7–9: bài học theo lộ trình, bài tập về nhà chấm ngay, dịch viết hai chiều có giải thích, shadowing với giọng đọc chuẩn, học qua bài hát và lớp học trực tuyến cùng giáo viên. Tận dụng vốn Hán-Việt bạn đã có sẵn.', '从拼音、声调到 HSK 7–9：按部就班的课程、即时批改的作业、带讲解的双向笔译、标准发音的跟读、学唱歌，还有和老师一起的在线课堂。', 'From pinyin to HSK 7–9: lessons, homework, translation, shadowing, songs and live classes.'],
  leadVi: ['Từ ngữ âm, thanh điệu đến đọc hiểu cao cấp: bài học theo lộ trình, bài tập về nhà chấm ngay, dịch Trung–Việt có giải thích, shadowing tiếng Việt, học hát và lớp học trực tuyến cùng giáo viên.', '从语音、声调到高级阅读：按部就班的课程、即时批改的作业、带讲解的中越互译、越南语跟读、学唱越南歌，还有和老师一起的在线课堂。', 'From sounds to advanced reading: lessons, homework, translation, shadowing, songs and live classes.'],
  start: ['Bắt đầu với phát âm', '从发音开始', 'Start with sounds'], cont: ['Ôn thẻ hôm nay', '复习今天的卡片', 'Review today\'s cards'],
  wotd: ['Từ của hôm nay', '今日一词', 'Word of the day'],
  fWords: ['từ sơ cấp', '个初级词', 'beginner words'], fDue: ['thẻ đến hạn ôn', '张卡待复习', 'cards due'], fLearned: ['từ đã thuộc', '个已掌握', 'words learned'],
  modsT: ['Mỗi ngày một ít, theo đúng thứ tự.', '每天一点，按顺序学。', 'A little every day, in the right order.'],
  mSounds: ['Bảng âm có hoạt ảnh môi và lưỡi. Nhấn vào âm nào nghe âm đó.', '带嘴唇和舌位动画的音表，点击即可听音。', 'Sound charts with lip and tongue animation.'],
  mWords: ['Ba cấp sơ cấp, tách theo chủ đề, có nét chữ và Hán-Việt.', '三个初级，按主题分类，带笔顺和汉越音。', 'Three beginner levels by topic.'],
  mPractice: ['11 dạng bài: thẻ nhớ, nối từ, nghe, thanh điệu, tìm lỗi, viết…', '11 种练习：卡片、连线、听力、声调、找错、书写……', '11 exercise types.'],
  mTalk: ['24 tình huống đời sống: khám bệnh, ngân hàng, thuê nhà, phỏng vấn… có nhập vai.', '24 个生活场景：看病、银行、租房、面试……可角色扮演。', '24 everyday situations with role play.'],
  mLessons: ['13 bài từ đầu đến HSK 3: từ vựng, mẫu câu, ngữ pháp, hội thoại.', '13 课，从零到 HSK 3：词汇、句型、语法、会话。', '13 lessons up to HSK 3.'],
  lessonsP: ['Theo chuẩn HSK 3.0 cấp 1–3 (1000 từ). Học 4 bài ngữ âm trước, rồi học theo thứ tự. Mỗi bài có từ vựng, mẫu câu, ngữ pháp kèm so sánh với tiếng Việt, rồi áp dụng vào hội thoại và luyện tập.', '按 HSK 3.0 一至三级（1000 词）编写。先学 4 课语音，再按顺序学习。每课包括词汇、句型、语法（附与越南语对比），再用到会话和练习中。', 'Study in order: words, phrases, grammar, then use them.'],
  viCourseSoon: ['Giáo trình tiếng Việt cho người Trung đang được soạn. Trong lúc chờ, bạn học từ vựng và giao tiếp.', '面向中国人的越南语课程正在编写中，先从词汇和会话开始吧。', 'The Vietnamese course is being written.'],
  wordsN: ['từ', '词', 'words'], grammarN: ['điểm ngữ pháp', '个语法点', 'grammar points'], lsWords: ['Từ vựng', '生词', 'Words'], lsPhrases: ['Mẫu câu thường gặp', '常用句', 'Key phrases'], lsGrammar: ['Ngữ pháp', '语法', 'Grammar'], lsApply: ['Áp dụng', '运用', 'Use it'], lsPractice: ['Luyện tập bài này', '本课练习', 'Practise this lesson'], markDone: ['Đánh dấu đã học xong', '标记为已学完', 'Mark as done'], lessonDone: ['Đã học xong', '已学完', 'Done'],
  mShadow: ['Nghe, nhại theo, ghi âm và so với bản gốc ở tốc độ chậm.', '慢速跟读、录音并与原音对比。', 'Listen, repeat, record and compare.'],
  mKara: ['Dán link YouTube, TikTok… hoặc một đoạn lời; học hát từng đoạn 60 giây.', '粘贴链接或一段歌词，按 60 秒片段学唱。', 'Paste a link or lyrics and learn 60 seconds at a time.'],
  open: ['Mở', '打开', 'Open'],
  bridgeT: ['Cầu Hán-Việt', '汉越词之桥', 'The Sino-Vietnamese bridge'],
  bridgeP: ['Hai ngôn ngữ dùng chung hàng nghìn từ gốc Hán. Nghe âm Hán-Việt là đoán được nghĩa.', '越南语里有大量汉越词，听音就能猜出意思。', 'Thousands of shared Sino words: hear the reading, guess the meaning.'],
  ffT: ['Cẩn thận "bạn giả"', '小心"假朋友"', 'Watch out for false friends'],
  ffLooks: ['Tưởng là', '看起来像', 'Looks like'], ffReal: ['Thật ra là', '其实是', 'Actually'],
  lecture: ['Bài giảng', '讲解课', 'Lessons'], initials: ['Thanh mẫu', '声母', 'Initials'], finals: ['Vận mẫu', '韵母', 'Finals'], tones: ['Thanh điệu', '声调', 'Tones'], tips: ['Lỗi hay gặp', '常见错误', 'Common mistakes'],
  alphabet: ['Chữ cái', '字母', 'Alphabet'], clusters: ['Phụ âm ghép', '复合辅音', 'Consonant clusters'],
  soundsZhP: ['Nhấn vào một âm để nghe và xem khẩu hình. Nút chậm đọc ở tốc độ 0.6x.', '点击一个音，听发音并看口型。', 'Tap a sound to hear it and see the mouth.'],
  soundsViP: ['点击字母听发音，并观察嘴唇和舌头的位置。慢速按钮以 0.6 倍速朗读。', '点击字母听发音，并观察嘴唇和舌头的位置。慢速按钮以 0.6 倍速朗读。', 'Tap a letter to hear it and watch the lips and tongue.'],
  front: ['Môi (nhìn thẳng)', '正面口型', 'Lips (front)'], side: ['Mặt cắt môi, răng, lưỡi', '侧面剖视', 'Side cut'], real: ['Người thật', '真人', 'Real speaker'],
  lbLips: ['Môi', '唇', 'Lips'], lbTeeth: ['Răng', '齿', 'Teeth'], lbRidge: ['Lợi', '齿龈', 'Ridge'], lbHard: ['Ngạc cứng', '硬腭', 'Hard palate'], lbSoft: ['Ngạc mềm', '软腭', 'Soft palate'], lbTongue: ['Lưỡi', '舌', 'Tongue'], lbNose: ['Khoang mũi', '鼻腔', 'Nasal cavity'],
  showLabels: ['Hiện tên bộ phận', '显示部位名称', 'Show labels'], nasalHint: ['Ngạc mềm hạ xuống, hơi thoát ra đằng mũi.', '软腭下降，气流从鼻腔出来。', 'Soft palate lowers, air flows through the nose.'],
  listen: ['Nghe', '听', 'Listen'], slow: ['Chậm', '慢速', 'Slow'],
  recTone: ['Ghi giọng và so đường thanh', '录音对比声调曲线', 'Record and compare the tone curve'],
  recHint: ['Nhấn ghi, đọc một âm trong 2 giây. Đường xanh là giọng bạn, đường xám là thanh chuẩn.', '点击录音，2 秒内读一个音。蓝线是你的声音，灰线是标准声调。', 'Record one syllable within 2 seconds. Blue is you, grey is the target.'],
  search: ['Tìm từ, hoặc gõ "bộ:口" để lọc theo bộ thủ…', '搜索词语，或输入"部:口"按部首筛选…', 'Search, or type "rad:口" to filter by radical…'], all: ['Tất cả', '全部', 'All'], level: ['Sơ cấp', '初级', 'Level'],
  noWords: ['Không có từ nào khớp.', '没有匹配的词。', 'No words match.'],
  hv: ['Hán-Việt', '汉越', 'Sino-Viet'], radicals: ['Bộ thủ và cấu tạo chữ', '部首与结构', 'Radicals and structure'], radical: ['bộ', '部首', 'radical'], structure: ['Cấu tạo', '结构', 'Structure'], reading: ['Phiên âm', '读音', 'Reading'], meaning: ['Nghĩa', '意思', 'Meaning'], example: ['Ví dụ', '例句', 'Example'],
  strokes: ['Xem nét', '看笔顺', 'Strokes'], writeIt: ['Viết thử', '练习书写', 'Write it'], addCard: ['Thêm vào thẻ ôn', '加入复习卡', 'Add to cards'], added: ['Đã thêm vào thẻ ôn', '已加入复习', 'Added to cards'],
  practiceP: ['Chọn cấp độ rồi chọn dạng bài. Mỗi lượt 8 câu, mỗi câu đúng +10 XP.', '选择级别和练习类型。每轮 8 题，答对一题 +10 XP。', 'Pick a level and an exercise. 8 questions a round, +10 XP each.'],
  exFlash: ['Thẻ nhớ thông minh', '智能记忆卡', 'Smart flashcards'], exFlashP: ['Ôn đúng lúc sắp quên (lặp lại ngắt quãng).', '在快忘记时复习（间隔重复）。', 'Spaced repetition.'],
  exMatch: ['Nối từ', '连线配对', 'Matching'], exMatchP: ['Nối từ với nghĩa, 5 cặp mỗi lượt.', '把词和意思连起来。', 'Pair words with meanings.'],
  exListen: ['Nghe và chọn', '听音选词', 'Listen and choose'], exListenP: ['Nghe giọng đọc, chọn từ đúng.', '听发音，选出正确的词。', 'Hear it, pick it.'],
  exTone: ['Nhận diện thanh điệu', '辨别声调', 'Tone check'], exToneP: ['Nghe một chữ, chọn thanh đúng.', '听一个字，选出正确声调。', 'Hear a syllable, pick its tone.'],
  exToneV: ['Gắn dấu', '标声调', 'Add the tone marks'], exToneVP: ['Nghe từ, chọn cách viết có dấu đúng.', '听词语，选出声调符号正确的写法。', 'Pick the correctly marked spelling.'],
  exPic: ['Gọi tên qua hình', '看图说词', 'Name the picture'], exPicP: ['Nhìn hình, chọn tên đồ vật.', '看图片，选出名称。', 'See it, name it.'],
  exCloze: ['Điền từ', '填空', 'Fill the gap'], exClozeP: ['Chọn từ còn thiếu trong câu.', '选出句子中缺少的词。', 'Choose the missing word.'],
  exOrder: ['Sắp xếp câu', '排列句子', 'Build the sentence'], exOrderP: ['Chạm theo thứ tự để ghép câu.', '按顺序点击组成句子。', 'Tap words in order.'],
  exError: ['Tìm lỗi sai', '找错误', 'Spot the mistake'], exErrorP: ['Chạm vào chữ đặt sai và xem giải thích.', '点出错误的词并看解释。', 'Tap the wrong word.'],
  exWrite: ['Viết chữ Hán', '写汉字', 'Write the character'], exWriteP: ['Viết theo thứ tự nét, có gợi ý khi sai.', '按笔顺书写，写错会提示。', 'Stroke-order writing.'],
  exType: ['Gõ có dấu', '打越南语', 'Type it'], exTypeP: ['Nhìn nghĩa, gõ từ tiếng Việt có dấu.', '看意思，输入带声调的越南语。', 'Type the Vietnamese word.'],
  exSpeed: ['Thử thách 60 giây', '60 秒挑战', '60-second sprint'], exSpeedP: ['Đọc hiểu cụm từ và câu ngắn, trả lời càng nhiều càng tốt.', '快速理解短语和短句，尽可能多答题。', 'Read phrases and short sentences fast.'],
  exSpeak: ['Luyện nói', '口语练习', 'Say it'], exSpeakP: ['Đọc to cụm từ hoặc câu, máy nghe và chỉ ra chữ nào chưa rõ.', '大声读短语或句子，系统识别并标出没读准的字。', 'Say a phrase or sentence, see what was missed.'],
  q: ['Câu', '第', 'Q'], back: ['Quay lại', '返回', 'Back'], next: ['Tiếp', '下一题', 'Next'], check: ['Kiểm tra', '检查', 'Check'], again: ['Làm lại', '再来一次', 'Again'], finish: ['Xong', '完成', 'Done'],
  right: ['Chính xác!', '正确！', 'Correct!'], wrong: ['Chưa đúng. Đáp án:', '不对。答案：', 'Not quite. Answer:'],
  chooseMeaning: ['Chọn nghĩa đúng', '选出正确意思', 'Choose the meaning'], chooseWord: ['Chọn từ bạn nghe được', '选出你听到的词', 'Choose what you hear'],
  whichTone: ['Đây là thanh mấy?', '这是第几声？', 'Which tone?'], whichSpell: ['Viết thế nào cho đúng?', '哪个写法正确？', 'Which spelling?'],
  whatIs: ['Đây là gì?', '这是什么？', 'What is this?'], fill: ['Điền vào chỗ trống', '填空', 'Fill the gap'], build: ['Ghép thành câu có nghĩa:', '组成句子：', 'Build the sentence:'],
  findErr: ['Chữ nào đặt sai?', '哪个词错了？', 'Which word is wrong?'], writeChar: ['Viết chữ có nghĩa', '写出意思是', 'Write the character for'],
  typeWord: ['Gõ từ tiếng Việt có nghĩa', '输入越南语：', 'Type the Vietnamese for'],
  sayWord: ['Đọc to câu này', '大声读出这句话', 'Say this aloud'],
  forgot: ['Quên', '忘了', 'Forgot'], good: ['Nhớ', '记得', 'Got it'], easy: ['Dễ', '很简单', 'Easy'], tapFlip: ['Chạm để lật thẻ', '点击翻卡', 'Tap to flip'],
  noDue: ['Không còn thẻ đến hạn. Thêm từ mới hoặc quay lại vào ngày mai.', '没有待复习的卡片。明天再来吧。', 'Nothing due. Come back tomorrow.'],
  score: ['điểm', '分', 'points'], earned: ['Bạn nhận được', '你获得了', 'You earned'],
  timeLeft: ['giây', '秒', 's'],
  talkP: ['Chọn tình huống. Nhấn vào câu để nghe, hoặc nhập vai: phần của bạn bị che, đến lượt thì nói rồi mở ra so.', '选择场景。点击句子听发音，或角色扮演：轮到你时先说，再揭开对照。', 'Pick a situation, tap lines, or role-play.'],
  playAll: ['Nghe cả bài', '播放全部', 'Play all'], roleA: ['Nhập vai A', '扮演 A', 'Play A'], roleB: ['Nhập vai B', '扮演 B', 'Play B'], stopBtn: ['Dừng', '停止', 'Stop'],
  yourTurn: ['Đến lượt bạn. Nói câu này, rồi nhấn "Mở".', '轮到你了。说完后点"揭开"。', 'Your turn. Say it, then reveal.'], reveal: ['Mở', '揭开', 'Reveal'],
  culture: ['Ghi chú văn hóa', '文化小贴士', 'Culture note'], vocabIn: ['Từ đã học có trong bài', '本课出现的已学词', 'Words from your list'],
  shadowLongP: ['Nghe cả đoạn tự sự, câu chuyện hay podcast ở tốc độ chậm. Sau mỗi câu máy dừng lại để bạn đọc theo, rảnh tay khi đang làm việc khác.', '慢速收听整段自述、故事或播客。每句后自动停顿，留时间跟读，适合边做事边练。', 'Listen to whole stories and podcasts slowly; it pauses after each sentence for you to repeat.'],
  shLong: ['Đoạn dài', '长段落', 'Long passages'], shVideo: ['Theo video', '跟视频', 'From a video'], shadowVideoP: ['Dán link YouTube và script của video. Script chạy theo người đang nói, có pinyin và bản dịch; máy dừng sau mỗi câu để bạn nói theo.', '粘贴 YouTube 链接和字幕文本，字幕随说话人滚动，带拼音和翻译，每句后暂停让你跟读。', 'Paste a YouTube link and its transcript; lines follow the speaker with pinyin and translation, pausing after each line.'],
  vsLink: ['Dán link video YouTube', '粘贴 YouTube 视频链接', 'Paste a YouTube link'], vsOpen: ['Mở video', '打开', 'Open'], vsBad: ['Link chưa đúng — cần link video YouTube', '链接不对，请粘贴 YouTube 视频链接', 'Not a YouTube link'],
  vsScript: ['Script', '字幕文本', 'Transcript'], vsEditScript: ['Dán / sửa script', '粘贴/修改字幕', 'Paste / edit'], vsUse: ['Dùng script này', '使用这段字幕', 'Use this transcript'], vsEmpty: ['Chưa có nội dung', '没有内容', 'Empty'],
  vsHow: ['Cách lấy script: trên YouTube, bấm “…Thêm” dưới video → “Hiện bản chép lời” (Show transcript) → bôi đen toàn bộ, chép rồi dán vào đây (có cả mốc giờ). Cũng dán được file phụ đề .srt, .vtt, .lrc. Nếu chỉ có chữ (mỗi câu một dòng), dán vào rồi bấm từng câu khi nghe để gắn giờ. Viết “Tên: câu” để hiện người nói.', '获取字幕：在 YouTube 视频下点“…更多”→“显示文字稿”，全选复制后粘贴（带时间）。也可粘贴 .srt/.vtt/.lrc。只有文字的话，每行一句，播放时逐句点击来加时间。用“名字：句子”显示说话人。', 'On YouTube: “…more” → “Show transcript”, select all, copy and paste here (with timestamps). SRT/VTT/LRC also work. Plain lines: tap each line while listening to time it. Use “Name: line” to show speakers.'],
  vsTapP: ['Script chưa có mốc giờ. Bấm phát video, mỗi khi người nói bắt đầu câu tiếp theo thì bấm nút dưới đây.', '字幕没有时间。播放视频，每当说话人开始下一句时点下面的按钮。', 'No timestamps yet. Play the video and press the button whenever the next line starts.'], vsTapBtn: ['Câu tiếp theo bắt đầu', '下一句开始', 'Next line starts'], vsTapHint: ['Bấm “Câu tiếp theo bắt đầu” khi nghe để gắn giờ cho từng câu', '播放时点“下一句开始”给每句加时间', 'Tap “Next line starts” while listening'],
  vsFlow: ['Nghe liền', '连续', 'Continuous'], vsPause: ['Dừng sau mỗi câu', '每句暂停', 'Pause each line'], vsLoop: ['Lặp mỗi câu ×2', '每句重复×2', 'Repeat each ×2'], vsNoPlay: ['Video này không cho phát trên web khác. Thử video khác.', '这个视频不允许外部播放，请换一个。', 'This video cannot be embedded.'], vsNoYT: ['Không kết nối được YouTube (mạng chặn?). Bạn vẫn đọc script được, nhưng không phát video ở đây.', '无法连接 YouTube（网络受限？）。可以看字幕，但无法播放。', 'YouTube unreachable; you can read the transcript but not play here.'], shShort: ['Câu ngắn', '短句', 'Short lines'], sentences: ['câu', '句', 'sentences'], translation: ['Bản dịch', '翻译', 'Translation'],
  gapNone: ['Nghe liền', '不停顿', 'No pause'], gap1: ['Dừng ×1', '停顿 ×1', 'Pause ×1'], gap15: ['Dừng ×1.5', '停顿 ×1.5', 'Pause ×1.5'], gap2: ['Dừng ×2', '停顿 ×2', 'Pause ×2'],
  yourTurnShort: ['đến lượt bạn đọc', '轮到你读', 'your turn'], passDone: ['Xong cả đoạn. +15 XP', '整段完成 +15 XP', 'Passage done. +15 XP'],
  shadowP: ['Chọn một câu. Nghe, nhại theo ngay sau giọng đọc, rồi ghi âm để so.', '选一句。听，紧跟着读，再录音对比。', 'Pick a line, shadow it, record and compare.'],
  repeat: ['Lặp', '重复', 'Repeat'], hideText: ['Ẩn chữ', '隐藏文字', 'Hide text'], record: ['Ghi âm', '录音', 'Record'], yours: ['Giọng bạn', '你的录音', 'Yours'],
  heard: ['Máy nghe được', '系统听到', 'Heard'], match: ['khớp', '匹配', 'match'],
  karaP: ['Tải lên một đoạn nhạc dưới 1 phút và dán lời. Chữ Hán tự có pinyin. Nhấn vào dòng để lặp lại dòng đó.', '上传一分钟内的音乐片段并粘贴歌词，自动标注拼音。点击某一行可循环播放。', 'Upload a clip under a minute and paste lyrics.'],
  sample: ['Bài mẫu (giọng đọc máy)', '示例（机器朗读）', 'Sample (machine voice)'],
  newSong: ['Thêm bài hát', '添加歌曲', 'Add a song'], songName: ['Tên bài', '歌名', 'Title'], audioFile: ['File âm thanh (mp3, m4a, wav)', '音频文件', 'Audio file'],
  lyrics: ['Lời bài hát', '歌词', 'Lyrics'],
  singP: ['Dán link bài muốn học (YouTube, TikTok, Spotify…), hoặc gõ tên bài, hoặc dán một đoạn lời. Web tự tìm lời, chạy chữ kèm pinyin và dịch nghĩa từ mới.', '粘贴想学的歌曲链接（YouTube、抖音/TikTok、Spotify……），或输入歌名、一段歌词。网站会自动找歌词，同步显示拼音并翻译生词。', 'Paste a song link, a title or a few lines; the site finds the lyrics, shows pinyin in sync and translates new words.'],
  songWords: ['Từ mới trong bài', '歌曲生词', 'New words in this song'], inCourse: ['có trong giáo trình', '课程词汇', 'in the course'], wrongSong: ['Sai bài? Chọn lại', '不对？重新选择', 'Wrong song? Pick again'], approxTiming: ['lời không có mốc thời gian, chữ chạy ước lượng', '歌词无时间轴，滚动为估算', 'no timestamps, timing estimated'],
  singPh: ['Link YouTube / TikTok / Spotify, tên bài, hoặc một đoạn lời', '链接、歌名或一段歌词', 'Link, title or lyrics'], find: ['Tìm', '搜索', 'Find'],
  seg60: ['Đoạn 60 giây', '60 秒片段', '60-second part'], segAll: ['Cả bài', '整首', 'Whole song'], offset: ['Lệch lời', '歌词偏移', 'Lyric offset'],
  mybooks: ['Tài liệu của tôi', '我的资料', 'My materials'],
  truyen: ['Truyện giao tiếp', '会话故事', 'Story dialogues'],
  truyenTab: ['Truyện', '故事', 'Stories'],
  mTruyen: ['Nghe truyện trước, ngữ pháp sau — cho người mới', '先听故事，后学语法——适合初学者', 'Listen first, grammar later — for beginners'],
  amtiet: ['Bảng âm tiết', '音节表', 'Syllable table'], exam: ['Thi thử', '模拟考试', 'Mock test'], examP: ['Đề thi thử HSK theo cấu trúc HSK 3.0, có bài nghe, chấm điểm từng phần.', '按 HSK 3.0 结构编写的模拟试卷，含听力，分项评分。', 'HSK 3.0-style mock tests with listening.'], kT: ['Bài khóa', '课文', 'Text'], kTrans: ['Dịch nghĩa', '译文', 'Translation'], kPlay: ['Nghe cả bài', '听全文', 'Play all'], kP: ['Rê chuột hoặc chạm vào từ để xem pinyin và nghĩa. Từ mới của bài được gạch chân màu hồng.', '把鼠标移到词语上或点一下，可以看拼音和意思。本课生词用粉色下划线标出。', 'Hover or tap a word for pinyin and meaning. New words are underlined.'], practiceTab: ['Củng cố', '巩固', 'Review'], soundsTab: ['Chữ cái', '字母', 'Alphabet'], allTabs: ['Tất cả', '全部', 'All'], translateTab: ['Dịch viết', '笔译', 'Translate'], pickOther: ['Chọn bài khác', '选择其他课文', 'Pick another'], startCourse: ['Vào giáo trình', '开始学习', 'Start the course'], fLessons: ['bài học', '课', 'lessons'], fPass: ['bài đọc & shadowing', '篇课文与跟读', 'passages'], fTr: ['đề dịch viết', '篇笔译练习', 'translation tasks'], lessonsN: ['bài', '课', 'lessons'], passN: ['bài đọc', '篇', 'passages'],
  pathE: ['Lộ trình', '学习路线', 'Path'], pathT: ['Đi từng bước, từ âm đầu tiên đến cao cấp', '一步一步，从第一个音到高级', 'Step by step'], pathP: ['Mỗi cấp có bài học, từ vựng, ngữ pháp và bài tập về nhà. Cấp cao có đoạn văn theo chủ đề để dịch và shadowing.', '每一级都有课文、词汇、语法和作业；高级有主题文章，可以笔译和跟读。', 'Lessons, words, grammar and homework at every level.'],
  featE: ['Học gì ở Cầu · 桥', '在 Cầu · 桥 学什么', 'What you get'], featT: ['Mọi kỹ năng trong một nơi', '所有技能，一个地方', 'Every skill in one place'],
  f1: ['Giáo trình theo cấp, mỗi bài có từ vựng, mẫu câu, ngữ pháp so sánh Việt–Trung và bài tập về nhà nhiều dạng.', '按级别的课程，每课有词汇、句型、中越对比语法和多种作业。', 'Graded lessons with homework.'], f2: ['Thẻ nhớ lặp lại ngắt quãng, nghe – chọn – điền – sắp xếp câu, ôn đúng từ sắp quên.', '间隔重复卡片，听、选、填、排序，复习快忘的词。', 'Spaced review.'],
  f3: ['Khẩu hình miệng cho từng âm, ghi âm và máy chấm điểm phát âm, nhận diện thanh điệu.', '每个音都有口型动画，录音后自动评分并识别声调。', 'Mouth animations and scoring.'], f4: ['Dịch câu và đoạn văn hai chiều, gợi ý ẩn lật dần, chấm ngay kèm cấu trúc nên dùng và bản dịch mẫu.', '句子和段落双向翻译，提示可逐个翻开，提交即批改，附结构讲解与参考译文。', 'Two-way translation with marking.'],
  f5: ['Đọc nhại theo từng câu, chỉnh tốc độ, khoảng nghỉ, tự sang bài tiếp; dán link video để shadow theo nhân vật.', '逐句跟读，调速度和停顿，自动播放下一篇；也可贴视频链接跟着角色读。', 'Shadowing with auto-next.'], f6: ['Dán link bài hát: lời chạy theo nhạc, có phiên âm và nghĩa từng từ.', '贴上歌曲链接：歌词跟着音乐走，有拼音和每个词的意思。', 'Learn with songs.'],
  f7: ['Lớp học trực tuyến: gọi video, bảng trắng, bài tập chấm đúng sai ngay, lịch học và nhắc lịch.', '在线课堂：视频通话、白板、即时判对错的练习、课表和提醒。', 'Live classes.'], f8: ['Kho từ vựng có nét bút động, bộ thủ, chiết tự và âm Hán-Việt.', '词汇库有笔顺动画、部首、字源和汉越音。', 'Dictionary with strokes and stories.'],
  stepE: ['Một buổi học', '一节课', 'A session'], stepT: ['Mỗi bài học trong 4 bước', '每课四步', 'Four steps per lesson'],
  s1T: ['Nghe và nhìn khẩu hình', '听音，看口型', 'Listen'], s1P: ['Nghe giọng chuẩn, xem miệng – lưỡi chuyển động, rồi tự ghi âm để máy chấm.', '听标准发音，看口型和舌位，再录音让系统打分。', ''],
  s2T: ['Học từ và mẫu câu', '学词语和句型', 'Learn'], s2P: ['Từ vựng có nét bút, bộ thủ, chuyện chữ Hán; ngữ pháp có so sánh với tiếng mẹ đẻ.', '词语有笔顺、部首和字源故事；语法和母语对比讲解。', ''],
  s3T: ['Làm bài tập về nhà', '做课后作业', 'Practise'], s3P: ['Nghe chọn, điền từ, sắp xếp câu, dịch — chấm ngay, giải thích chỗ sai.', '听选、填空、排序、翻译——立即批改，解释错误。', ''],
  s4T: ['Nói to và ôn lại', '开口说，再复习', 'Speak & review'], s4P: ['Shadowing đoạn văn, hát theo bài hát, thẻ nhớ tự nhắc từ sắp quên.', '跟读课文、跟唱歌曲，卡片自动提醒快忘的词。', ''],
  teachE: ['Cho giáo viên', '给老师', 'For teachers'], teachT: ['Dạy trực tuyến ngay trên Cầu · 桥', '直接在 Cầu · 桥 上课', 'Teach live on Cầu · 桥'], teachP: ['Học viên tự đăng ký, giáo viên duyệt. Xếp thời khóa biểu, mở phòng học có video, bảng trắng và bài tập tương tác.', '学生自己注册，老师审核。排课表，开设有视频、白板和互动练习的教室。', 'Students sign up, teachers approve.'], teachCta: ['Mở Lớp học', '进入课堂', 'Open Class'],
  t1: ['Duyệt học viên, chia lớp', '审核学生，分班', 'Approve students'], t2: ['Thời khóa biểu và nhắc lịch trong web', '课表与网页提醒', 'Timetable and reminders'], t3: ['Gọi video, bảng trắng, con trỏ chung', '视频通话、白板、共享光标', 'Video, whiteboard'], t4: ['Bài tập trong lớp, chấm đúng sai tức thì', '课堂练习，即时判对错', 'Live exercises'],
  faqT: ['Câu hỏi thường gặp', '常见问题', 'FAQ'],
  q1: ['Tôi chưa biết gì, bắt đầu từ đâu?', '零基础从哪里开始？', 'Where do I start?'], q1a: ['Vào Bảng chữ cái để học âm và thanh điệu, rồi mở Giáo trình bài đầu tiên. Mỗi bài có bài tập về nhà để kiểm tra.', '先在“字母与发音”学发音和声调，再打开课程第一课。每课都有作业检查。', 'Start with the sounds, then lesson one.'],
  q2: ['Có mất phí không?', '要收费吗？', 'Is it free?'], q2a: ['Toàn bộ bài học và bài tập trên web hiện dùng miễn phí. Lớp học trực tuyến do giáo viên của bạn tổ chức.', '网站上的课程和练习目前免费使用。在线课堂由你的老师组织。', 'Lessons and exercises are free.'],
  q3: ['Tiến độ học được lưu ở đâu?', '学习进度保存在哪里？', 'Where is progress saved?'], q3a: ['Tiến độ cá nhân lưu ngay trên trình duyệt của bạn. Lớp học và lịch học lưu trong tài khoản khi bạn đăng nhập.', '个人进度保存在你的浏览器里；课堂和课表在登录后保存在账户中。', 'In your browser; classes in your account.'],
  q4: ['Máy chấm phát âm và bài dịch có chính xác không?', '发音和翻译评分准确吗？', 'How accurate is the marking?'], q4a: ['Máy chấm giúp bạn luyện nhanh và chỉ ra lỗi thường gặp, nhưng không thay được giáo viên. Bài dịch dài nên nhờ giáo viên xem lại.', '自动评分能帮你快速练习、指出常见错误，但不能代替老师。长篇翻译建议请老师再看。', 'Helpful, but not a teacher.'],
  q5: ['Dùng trên điện thoại được không?', '手机能用吗？', 'Does it work on phones?'], q5a: ['Được. Giao diện tự co giãn theo màn hình; ghi âm cần cho phép micro.', '可以，界面会自动适应屏幕；录音需要允许使用麦克风。', 'Yes.'],
  endT: ['Bắt đầu bài đầu tiên hôm nay', '今天就开始第一课', 'Start your first lesson today'], hotP: ['Mỗi lần bạn quay lại là một bộ câu mới. Chạm vào từ hoặc câu ví dụ để nghe.', '每次回来都会换一组新词。点词语或例句听发音。', 'A new set every session. Tap to listen.'], hotMore: ['Đổi bộ khác', '换一组', 'Show more'], etyT: ['Chữ Hán kể chuyện', '汉字的故事', 'Character stories'], etyP: ['Chữ Hán bắt đầu từ hình vẽ. Xem nét vẽ cổ biến thành chữ, hoặc ghép các bộ phận thành chữ mới — nhớ nét lâu hơn nhiều.', '汉字从图画开始。看古老的图画怎样变成今天的字，或者部件怎样组成新字。', 'See how pictures became characters.'], advIntro: ['Phó bản cao cấp: mỗi bài là một đoạn văn theo chủ đề — luyện dịch (gợi ý ẩn, lật dần) và shadowing cả đoạn ở mục Shadowing › Cao cấp.', '高级副本：每篇是一段主题文章——可做翻译练习（提示先隐藏，逐个翻开），也可在“跟读 › 高级”里整段跟读。', 'Advanced: topic passages for translation and shadowing.'], advLv: ['Cao cấp (HSK 5–9)', '高级（HSK 5–9）', 'Advanced'], advShort: ['Cao cấp', '高级', 'Advanced'], autoNext: ['Tự sang bài tiếp', '自动播放下一篇', 'Auto-next'], nextIn: ['bài tiếp theo sau 2 giây…', '2 秒后播放下一篇……', 'next in 2s…'], glossT: ['Từ vựng của bài', '本篇词汇', 'Glossary'], translate: ['Dịch viết', '笔译', 'Translation'], trT: ['Dịch viết', '笔译', 'Translation practice'], trP: ['Dịch câu và đoạn văn hai chiều. Từ gợi ý được ẩn, bí thì lật dần từng thẻ. Nộp bài là chấm ngay: chỉ chỗ thiếu, cấu trúc nên dùng, giải thích và bản dịch mẫu.', '句子和段落双向翻译。提示词先隐藏，写不出来时再一张张翻开。提交后立即批改：指出遗漏、应该用的结构、解释和参考译文。', 'Translate both ways; hints are hidden until you flip them; instant marking with explanations.'],
  trHsk2T: ['30 câu dịch Việt → Trung (HSK 2) — mỗi lần 10 câu', '越译汉 30 句（HSK 2）——每次 10 句', '30 Vietnamese → Chinese sentences (HSK 2)'], trHowZh: ['Gõ bản dịch tiếng Trung (chữ Hán) dưới từng câu, rồi bấm Nộp bài ở cuối trang.', '在每句下面写出中文译文，然后点页面最下方的“提交”。', 'Type your Chinese translation under each sentence, then submit.'], trHowVi: ['Gõ bản dịch tiếng Việt (có dấu) dưới từng câu, rồi bấm Nộp bài ở cuối trang.', '在每句下面写出越南语译文（带声调），然后点页面最下方的“提交”。', 'Type your Vietnamese translation under each sentence, then submit.'],
  trHints: ['Từ vựng & cấu trúc gợi ý', '提示词与结构', 'Hints'], trHintsP: ['Đang ẩn. Chạm vào từng thẻ để lật khi bí.', '已隐藏。写不出来时点一张卡片翻开。', 'Hidden — tap a card to reveal.'], trShowAll: ['Lật hết', '全部翻开', 'Reveal all'], trStruct: ['Gợi ý cấu trúc', '结构提示', 'Structure hint'],
  trPhZh: ['Bản dịch tiếng Trung…', '中文译文……', 'Chinese translation…'], trPhVi: ['Bản dịch tiếng Việt…', '越南语译文……', 'Vietnamese translation…'], trSubmit: ['Nộp bài', '提交', 'Submit'], trEmpty: ['Chưa làm câu này.', '这句还没写。', 'Not answered.'],
  trUse: ['Nên dùng', '应该用', 'Use'], trNotZh: ['Bản dịch cần viết bằng chữ Hán.', '译文要用汉字写。', 'Write in Chinese characters.'], trShort: ['Bản dịch có vẻ thiếu ý (quá ngắn so với câu gốc).', '译文好像漏了内容（比原文短太多）。', 'Looks incomplete.'],
  trGood: ['Tốt — đúng ý và đúng cấu trúc.', '很好——意思和结构都对。', 'Good.'], trMid: ['Gần đúng — xem các ghi chú bên dưới.', '基本正确——看看下面的提示。', 'Close — see notes.'], trBad: ['Chưa đạt — so với bản mẫu và các cấu trúc cần dùng.', '还不行——对照参考译文和应该用的结构。', 'Not yet — compare with the model.'],
  trRef: ['Bản dịch mẫu:', '参考译文：', 'Model:'], trNoRef: ['Bài này chưa có bản dịch mẫu: máy chấm theo các từ/cấu trúc gợi ý và độ đầy đủ của câu. Nên nhờ giáo viên xem lại.', '本篇暂无参考译文：按提示词、结构和完整度评分，建议请老师再看一遍。', 'No model translation: marked by hint words and completeness.'], trSumP: ['Điểm trung bình của bài. Xem từng câu ở trên để sửa.', '本篇平均分。往上看每一句的批改。', 'Average score; see each sentence above.'], trRetry: ['Làm lại', '重做', 'Redo'], viLessonsP: ['Giáo trình tiếng Việt cho người Trung Quốc: 9 bài ngữ âm, 12 bài sơ cấp (theo khung VSL 1) và 10 bài trung cấp (theo khung VSL 3). Giải thích bằng tiếng Trung, có so sánh với tiếng Trung.', '给中文母语者的越南语教程：9 课语音、12 课初级（参照 VSL 1）、10 课中级（参照 VSL 3）。用中文讲解，并与汉语对比。', 'Vietnamese for Chinese speakers: 9 pronunciation units, 12 beginner (VSL 1 outline) and 10 intermediate lessons (VSL 3 outline).'],
  vsZh: ['So với tiếng Trung:', '与汉语对比：', 'Compared with Chinese:'], lsNoteZh: ['Lưu ý cho người Trung', '给中国学习者的提示', 'Notes for Chinese speakers'],
  hwT: ['Bài tập về nhà', '课后作业', 'Homework'], hwP: ['Đề mới mỗi lần làm, tạo từ chính từ vựng, mẫu câu và ngữ pháp của bài: chọn nghĩa, nghe chọn, điền từ, sắp xếp câu, chọn câu dịch đúng, tự gõ từ. Chấm ngay sau mỗi câu.', '每次都是新题，来自本课的词汇、句型和语法：选意思、听音选词、填空、排序、选正确翻译、写词。每题立即批改。', 'A fresh set each time, built from this lesson: meanings, listening, cloze, word order, translation and typing — marked instantly.'],
  hwBest: ['Điểm cao nhất', '最高分', 'Best score'], hwStart: ['Làm bài tập', '开始做作业', 'Start homework'], hwAgain: ['Làm đề khác', '再做一套', 'Try another set'], hwShort: ['BTVN', '作业', 'HW'], hwFinish: ['Xem kết quả', '看结果', 'See result'],
  hwMean: ['Từ này nghĩa là gì?', '这个词是什么意思？', 'What does this mean?'], hwListen: ['Nghe và chọn từ đúng', '听音，选出正确的词', 'Listen and choose'], hwCloze: ['Chọn từ điền vào chỗ trống', '选词填空', 'Fill in the blank'], hwTrans: ['Chọn câu dịch đúng', '选出正确的翻译', 'Choose the correct translation'], hwOrder: ['Sắp xếp thành câu đúng (chạm vào câu đang ghép để làm lại)', '把词语排成正确的句子（点答案区可重来）', 'Put the words in order (tap the answer to reset)'],
  hwTypeZh: ['Gõ từ tiếng Trung (chữ Hán hoặc pinyin không dấu)', '写出这个词（汉字或不带声调的拼音）', 'Type the Chinese word (characters or toneless pinyin)'], hwTypeVi: ['Gõ từ tiếng Việt (có dấu)', '写出越南语（要带声调符号）', 'Type the Vietnamese word (with tone marks)'], hwMarks: ['Gần đúng rồi — chỉ sai hoặc thiếu dấu thanh.', '差一点——只是声调符号写错或漏了。', 'Almost — only the tone marks are off.'],
  answerIs: ['Đáp án:', '答案：', 'Answer:'], hwGreat: ['Xuất sắc! Bạn đã nắm vững bài này.', '太棒了！这一课你已经掌握了。', 'Excellent!'], hwOk: ['Khá tốt. Xem lại các câu sai rồi làm đề khác.', '不错。看看错题，再做一套。', 'Good — review and try another set.'], hwMore: ['Nên học lại bài rồi làm đề khác.', '建议复习本课后再做一套。', 'Review the lesson and try again.'], noViVoice: ['Máy này chưa có giọng đọc tiếng Việt cho câu này. Dùng trình duyệt Edge để có giọng Việt tự nhiên.', '这台设备没有这句的越南语语音。建议用 Edge 浏览器，有自然的越南语声音。', 'No Vietnamese voice for this text on this device. Edge has natural Vietnamese voices.'], coachBtn: ['Ghi âm & chấm điểm', '录音打分', 'Record & score'], coachT: ['Nghe mẫu, bấm Ghi âm rồi đọc to. Đọc xong máy tự dừng và chấm từng âm tiết.', '先听示范，点“录音”后大声读。读完会自动停止并逐字打分。', 'Listen, press Record and read aloud. It stops by itself and scores each syllable.'], again: ['Ghi âm lại', '再录一次', 'Record again'],
  coachMiss: ['Máy không nghe ra âm này', '没听到这个音', 'Not heard'], coachTone: ['Sai thanh', '声调不对', 'Tone'], coachMark: ['Sai dấu thanh', '声调不对', 'Tone mark'], coachHeard: ['Nghe thành', '听成了', 'Heard as'], coachPitch: ['Cao độ giống', '音高像', 'Pitch sounds like'],
  coachGreat: ['Rất tốt!', '非常好！', 'Great!'], coachGood: ['Khá tốt, sửa thêm chỗ màu cam/đỏ', '不错，再改改橙色/红色的地方', 'Good — fix the orange/red parts'], coachMore: ['Cần luyện thêm: nghe mẫu chậm rồi đọc lại', '还要多练：先听慢速示范再读', 'Keep practising: listen slowly and try again'],
  coachNone: ['Máy chưa nghe được gì. Thử nói to, rõ và gần micro hơn.', '没听到声音，请大声、清楚地读。', 'Nothing was heard. Speak louder and closer to the mic.'], coachNoSR: ['Trình duyệt này không nhận dạng giọng nói, chỉ chấm được thanh điệu. Dùng Chrome hoặc Edge để chấm đầy đủ.', '这个浏览器不支持语音识别，只能看声调。请用 Chrome 或 Edge。', 'This browser has no speech recognition; only tones are checked. Use Chrome or Edge.'],
  coachNote: ['Đường xám: thanh điệu chuẩn · đường xanh: giọng bạn. Điểm là ước lượng của máy, dùng để tự sửa, không phải điểm thi.', '灰线：标准声调 · 蓝线：你的声音。分数是机器估计，仅供自我纠正。', 'Grey: model tones · blue: your voice. The score is an estimate for self-correction.'],
  coachT3: ['Thanh 3: hạ thấp và giữ thấp, đừng lượn như dấu hỏi.', '第三声：低下去并保持低，不要拐弯。', 'Tone 3: go low and stay low.'], coachT2: ['Thanh 2: đi lên đều từ giữa, đừng gãy như dấu hỏi hay ngắn như dấu sắc.', '第二声：从中间平稳上升。', 'Tone 2: rise steadily from the middle.'], coachNng: ['Chú ý âm cuối -n (lưỡi chạm lợi) và -ng (lưỡi rút về sau).', '注意前鼻音 -n 和后鼻音 -ng。', 'Mind the -n / -ng endings.'],
  tone1s: ['thanh 1', '一声', 'tone 1'], tone2s: ['thanh 2', '二声', 'tone 2'], tone3s: ['thanh 3', '三声', 'tone 3'], tone4s: ['thanh 4', '四声', 'tone 4'], tone5s: ['thanh nhẹ', '轻声', 'neutral'], phonetics: ['Ngữ âm (học trước)', '语音（先学）', 'Pronunciation (start here)'], soon: ['sắp có', '即将推出', 'coming soon'], vsVi: ['So với tiếng Việt:', '与越南语对比：', 'Compared with Vietnamese:'], lsNote: ['Lưu ý cho người Việt', '给越南学习者的提示', 'Notes for Vietnamese learners'], goSounds: ['Luyện với hình miệng ở mục Phát âm ›', '去“发音”练习 ›', 'Practise in Pronunciation ›'], rulesN: ['quy tắc', '条规则', 'rules'], syncBtn: ['Khớp nhịp', '对齐节奏', 'Sync'], syncHelp: ['Đang phát nhạc: chạm vào câu ca sĩ vừa bắt đầu hát.', '播放时，点一下歌手刚开始唱的那一句。', 'While it plays, tap the line the singer has just started.'], synced2: ['Đã khớp nhịp', '已对齐', 'Synced'], autoSync: ['Đã tự khớp nhịp theo video', '已按视频自动对齐', 'Auto-synced to the video'], syncHint: ['Video này khác bản gốc. Nếu lời chạy lệch, bấm Khớp nhịp rồi chạm vào câu ca sĩ đang hát.', '这个视频和原版不同。歌词不同步的话，点“对齐节奏”，再点歌手正在唱的那句。', 'This video differs from the original. If the lyrics drift, press Sync and tap the line being sung.'],
  lineHelp: ['Chạm một dòng để nghe và lặp lại dòng đó. Nút cờ đặt đoạn 60 giây bắt đầu từ dòng ấy. Lời chạy sớm hay muộn thì chỉnh ±0.5s.', '点击一行可循环播放；旗子按钮把 60 秒片段设为从该行开始；歌词快慢可用 ±0.5s 调整。', 'Tap a line to loop it; the flag sets the 60-second part to start there; use ±0.5s if lyrics drift.'],
  setStart: ['Bắt đầu đoạn học từ dòng này', '从这一行开始', 'Start the part here'], startSet: ['Đã đặt điểm bắt đầu', '已设置起点', 'Start point set'],
  library: ['Kho bài hát chung', '公共曲库', 'Shared library'], libSearch: ['Tìm trong kho…', '在曲库中搜索…', 'Search the library…'], onDevice: ['trên máy', '本机', 'on device'],
  libOff: ['Kho chung chưa bật trên máy chủ (thiếu cấu hình Supabase).', '服务器尚未开启公共曲库（缺少 Supabase 配置）。', 'Shared library is off on the server.'],
  uploadOwn: ['Tải file nhạc của bạn lên', '上传自己的音乐文件', 'Upload your own file'],
  needServer: ['Phần tìm bài chỉ chạy khi web được đăng trên máy chủ (xem hướng dẫn README).', '搜歌功能需要部署到服务器后才能使用（见 README）。', 'Search needs the site running on its server (see README).'],
  searching: ['Đang tìm nhạc và lời…', '正在查找歌曲和歌词…', 'Searching…'], preparing: ['Đang tách cụm từ và dịch lời…', '正在分词并翻译歌词…', 'Preparing lyrics…'],
  inLibrary: ['Đã có trong kho', '曲库里已有', 'Already in the library'], pickVideo: ['Chọn bản nhạc', '选择音乐', 'Pick the track'], pickLyrics: ['Chọn lời bài hát', '选择歌词', 'Pick the lyrics'],
  synced: ['có mốc thời gian', '带时间轴', 'synced'], plainOnly: ['chỉ có lời', '无时间轴', 'plain'], noLyrics: ['Không tìm thấy lời. Thử dán tên bài kèm ca sĩ, hoặc vài câu lời bài hát.', '没找到歌词。试试输入歌名加歌手，或粘贴几句歌词。', 'No lyrics found.'],
  noVideo: ['Không tìm thấy video.', '没找到视频。', 'No video found.'], ytOff: ['Máy chủ chưa có khóa YouTube API.', '服务器缺少 YouTube API 密钥。', 'YouTube API key missing.'],
  source: ['Nguồn', '来源', 'Source'], learnIt: ['Học bài này', '学这首歌', 'Learn this song'], savedShared: ['Đã lưu vào kho chung', '已存入公共曲库', 'Saved to the shared library'],
  ytFail: ['Không tải được trình phát YouTube.', '无法加载 YouTube 播放器。', 'YouTube player failed to load.'], ytTryNext: ['Video này không cho phát trên web khác, đang thử video khác của bài…', '这个视频不允许外部播放，正在换一个…', 'This video cannot be embedded, trying another…'],
  ytOffP: ['Không phát được nhạc ở đây: mạng không vào được YouTube, hoặc bài không có bản nghe miễn phí trên NetEase. Bạn có thể bấm “Sai bài? Chọn lại” để chọn nguồn khác. Hoặc mở nhạc ở app khác rồi bấm “Chạy lời không có nhạc” cùng lúc, chỉnh khớp bằng nút Khớp nhịp.', '这里无法播放视频（视频禁止外部播放，或网络无法访问 YouTube）。请在别的标签页/应用播放音乐，同时点 ▶，歌词按时间滚动，可用“对齐节奏”调整。', 'The video cannot play here (embedding blocked or YouTube unreachable). Play the music elsewhere and press ▶ at the same time; lyrics follow a clock — use Sync to align.'],
  openYT: ['Mở trên YouTube ↗', '在 YouTube 打开 ↗', 'Open on YouTube ↗'], pickNe: ['Nhạc từ NetEase 网易云 (nghe được ở Trung Quốc, lời khớp sẵn)', '网易云音乐（国内可用，歌词自动对齐）', 'NetEase Music (works in China, lyrics pre-synced)'], neTryNext: ['Bản này không nghe được, đang thử bản khác…', '这首无法播放，正在换一首…', 'Not playable, trying another…'], toNe: ['Không mở được YouTube, chuyển sang nhạc NetEase', '无法打开 YouTube，已改用网易云音乐', 'YouTube unavailable — switched to NetEase'], tapPlay: ['Bấm ▶ trên thanh nhạc để bắt đầu', '请点播放条上的 ▶', 'Press ▶ on the audio bar'], ytOff2: ['Không phát được nhạc ở đây', '这里无法播放音乐', 'Music cannot play here'], clockGo: ['Chạy lời không có nhạc', '只滚动歌词', 'Run lyrics without music'], noMusic: ['Chưa có nhạc để phát. Chọn bài khác ở “Sai bài? Chọn lại”, hoặc bấm “Chạy lời không có nhạc”.', '没有可播放的音乐。请在“选错了？”里换一首，或点“只滚动歌词”。', 'No playable music. Pick another source, or run lyrics without music.'], loadFail: ['Không mở được bài này.', '无法打开这首歌。', 'Could not open this song.'], bgFile: ['Ảnh nền (tùy chọn)', '背景图片（可选）', 'Background image (optional)'], more: ['Thêm', '更多', 'More'],
  lyricsHelp: ['Mỗi dòng một câu: [00:12.5] 我=tôi / 来不及=không kịp | bản dịch cả câu. Cụm từ tách bằng " / ", nghĩa sau dấu "=". Bỏ trống nghĩa thì máy tự tra trong từ điển. Chưa có mốc thời gian thì gõ lời rồi dùng "Bấm nhịp".', '每行一句：[00:12.5] xin chào=你好 / tôi=我 | 整句翻译。词组用 " / " 分开，"=" 后写意思。没有时间轴就只写歌词，再用"打拍子"。', 'One line each: [00:12.5] lyric | translation.'],
  startAt: ['Bắt đầu từ giây', '从第几秒开始', 'Start at second'], saveSong: ['Lưu bài', '保存', 'Save'],
  tapTime: ['Bấm nhịp', '打拍子', 'Tap timing'], tapHelp: ['Nhạc phát, mỗi lần một dòng bắt đầu thì nhấn "Dòng tiếp", phím cách, hoặc chạm vào khung hát trên điện thoại.', '音乐播放时，每句开始按"下一句"或空格键。', 'Press Next line or Space as each line starts.'],
  nextLine: ['Dòng tiếp', '下一句', 'Next line'],
  modeFull: ['Đủ chữ', '完整', 'Full'], modeNoPy: ['Ẩn pinyin', '隐藏拼音', 'Hide pinyin'], modeNoTr: ['Ẩn dịch', '隐藏翻译', 'Hide translation'], modeMem: ['Hát thuộc lòng', '背唱', 'From memory'],
  mySongs: ['Bài của bạn', '你的歌曲', 'Your songs'], needAudio: ['Chọn lại file âm thanh của bài này để phát.', '请重新选择这首歌的音频文件。', 'Re-select this song\'s audio file.'],
  hot: ['Câu hot trên mạng', '网络热词', 'Trending phrases'],
  progressP: ['Lưu ngay trên trình duyệt này.', '只保存在这个浏览器里。', 'Saved in this browser only.'],
  xpTotal: ['XP tổng', '总 XP', 'Total XP'], due: ['Thẻ đến hạn', '待复习', 'Due cards'], learned: ['Từ đã thuộc', '已掌握', 'Learned'],
  last7: ['XP trong 7 ngày', '近 7 天 XP', 'XP over 7 days'], byLevel: ['Theo cấp độ', '各级进度', 'By level'], reset: ['Xóa tiến độ', '清除进度', 'Reset progress'],
  resetQ: ['Nhấn lần nữa để xóa hết tiến độ.', '再点一次确认清除。', 'Tap again to confirm.'],
  noTTS: ['Trình duyệt này không có giọng đọc.', '此浏览器不支持语音朗读。', 'No speech voices in this browser.'],
  noVoice: ['Máy chưa có giọng đọc cho ngôn ngữ này. Hãy cài giọng trong cài đặt hệ thống hoặc dùng Chrome / Edge.', '设备没有该语言的语音，请在系统设置中安装或使用 Chrome / Edge。', 'No voice for this language on this device.'],
  noMic: ['Không mở được micro ở đây. Hãy mở file index.html trực tiếp bằng Chrome để dùng ghi âm.', '这里无法使用麦克风。请用 Chrome 直接打开 index.html。', 'Microphone is blocked here. Open index.html directly in Chrome.'],
  noSR: ['Trình duyệt chưa hỗ trợ nhận diện giọng nói. Dùng Chrome hoặc Edge.', '浏览器不支持语音识别，请用 Chrome 或 Edge。', 'Speech recognition needs Chrome or Edge.'],
  listening: ['Đang nghe…', '正在听…', 'Listening…'],
  foot: ['Cầu · 桥: học Trung ⇄ Việt từ nhập môn đến cao cấp. Tiến độ lưu trên trình duyệt này.', 'Cầu · 桥：中越双语，从入门到高级。进度保存在本浏览器。', 'Cầu · 桥: Chinese ⇄ Vietnamese from beginner to advanced. Progress is saved in this browser.'],
  topic: { greet: ['Chào hỏi', '问候', 'Greetings'], people: ['Con người', '人物', 'People'], family: ['Gia đình', '家庭', 'Family'], num: ['Số đếm', '数字', 'Numbers'], shop: ['Mua sắm', '购物', 'Shopping'], food: ['Ăn uống', '饮食', 'Food'], place: ['Địa điểm', '地点', 'Places'], time: ['Thời gian', '时间', 'Time'], thing: ['Đồ vật', '事物', 'Things'], verb: ['Động từ', '动词', 'Verbs'], adj: ['Tính từ', '形容词', 'Adjectives'], q: ['Từ để hỏi', '疑问词', 'Questions'], hsk: ['Từ HSK 3.0', 'HSK 3.0 词汇', 'HSK 3.0 words'] },
  shapeHint: {
    lips: ['Hai môi khép lại rồi bật ra.', '双唇闭合后打开。', 'Lips close, then release.'],
    f: ['Răng trên chạm nhẹ môi dưới, hơi thoát ra qua khe.', '上齿轻触下唇，气流从缝中出来。', 'Top teeth on lower lip.'],
    tip: ['Đầu lưỡi chạm lợi trên, ngay sau răng cửa.', '舌尖抵住上齿龈。', 'Tongue tip on the ridge behind the teeth.'],
    back: ['Cuống lưỡi nâng lên chạm ngạc mềm.', '舌根抬起抵住软腭。', 'Back of tongue up to the soft palate.'],
    flat: ['Mặt lưỡi áp gần ngạc cứng, đầu lưỡi hạ sau răng dưới, mép hơi cười.', '舌面贴近硬腭，舌尖抵下齿，嘴角微笑。', 'Tongue blade near the hard palate, smile slightly.'],
    retro: ['Đầu lưỡi cong lên, chạm phía sau lợi trên. Không chạm răng.', '舌尖上翘，抵住硬腭前部。', 'Curl the tongue tip up behind the ridge.'],
    dental: ['Đầu lưỡi chạm mặt sau răng cửa trên, miệng dẹt.', '舌尖抵住上齿背，嘴型扁平。', 'Tongue tip against the upper teeth.'],
    open: ['Mở miệng to, lưỡi nằm thấp.', '嘴张大，舌头放低。', 'Mouth wide open, tongue low.'],
    round: ['Môi tròn vừa, lưỡi lùi về sau.', '嘴唇圆，舌头后缩。', 'Rounded lips, tongue back.'],
    mid: ['Miệng mở vừa, môi tự nhiên.', '嘴半开，唇形自然。', 'Half open, relaxed lips.'],
    spread: ['Môi kéo dẹt sang hai bên như cười, lưỡi nâng cao phía trước.', '嘴角向两边展开，舌头前部抬高。', 'Spread lips, tongue high and front.'],
    u: ['Môi chu tròn nhỏ, lưỡi lùi và nâng cao phía sau.', '双唇撮圆向前，舌头后部抬高。', 'Small rounded lips, tongue high and back.'],
    yu: ['Môi tròn như "u" nhưng lưỡi đặt như "i".', '唇形像 u，舌位像 i。', 'Lips of u, tongue of i.'],
    rest: ['Thả lỏng.', '放松。', 'Relaxed.'],
    m: ['Hai môi khép, hơi thoát ra đằng mũi.', '双唇闭合，气流从鼻腔出来。', 'Lips closed, air through the nose.'],
    n: ['Đầu lưỡi chạm lợi trên, hơi thoát ra đằng mũi.', '舌尖抵上齿龈，气流从鼻腔出来。', 'Tongue tip on the ridge, air through the nose.'],
    ng: ['Cuống lưỡi chạm ngạc mềm, hơi thoát ra đằng mũi.', '舌根抵软腭，气流从鼻腔出来。', 'Back of tongue on the soft palate, air through the nose.'],
  },
};
const UI = () => ({ vi: 0, zh: 1, en: 2 }[S.ui] ?? 0);
const t = k => (L[k] || [k])[UI()] ?? L[k][0];
const tt = (group, k) => (L[group][k] || [k])[UI()];

/* ---------- vocab ---------- */
const V = VOCAB_RAW.trim().split('\n').map(l => { const [zh, py, vi, en, hv, lv, topic, pic] = l.split('|'); return { id: zh, zh, py, vi, en, hv, lv: +lv, topic, pic }; });
/* + 1000 từ HSK 3.0 cấp 1–3 (chỉ dùng cho khóa tiếng Trung). Âm Hán-Việt ghép từ âm từng chữ đã biết. */
(() => {
  if (!window.HSK3_RAW) return;
  const hvChar = {};
  for (const w of V) { const h = (w.hv || '').trim().split(/\s+/); if (h.length === [...w.zh].length) [...w.zh].forEach((c, i) => hvChar[c] ||= h[i]); }
  const have = new Set(V.map(w => w.zh));
  for (const [lv, txt] of Object.entries(HSK3_RAW)) for (const l of txt.trim().split('\n')) {
    const [zh, py, , vi] = l.split('|'); if (!zh || have.has(zh)) continue; have.add(zh);
    const hv = [...zh].every(c => hvChar[c]) ? [...zh].map(c => hvChar[c]).join(' ') : '';
    V.push({ id: zh, zh, py, vi, en: vi, hv, lv: +lv, topic: 'hsk', pic: '', ext: true });
  }
})();
/* HSK 3.0 chính thức (hsk30.js): gắn cấp chuẩn cho từ có sẵn (w.hsk) và thêm các từ cấp 1–3 còn thiếu. Chỉ dùng cho khóa tiếng Trung. */
(() => {
  if (!window.HSK30_OFFICIAL) return;
  const lvOf = {}; for (const [lv, txt] of Object.entries(HSK30_OFFICIAL)) for (const w of txt.split(' ')) if (w && !lvOf[w]) lvOf[w] = +lv;
  const hvChar = {}; for (const w of V) { const h = (w.hv || '').trim().split(/\s+/); if (h.length === [...w.zh].length) [...w.zh].forEach((c, i) => hvChar[c] ||= h[i]); }
  const have = new Set(V.map(w => w.zh));
  for (const [lv, txt] of Object.entries(window.HSK30_ADD || {})) for (const l of txt.trim().split('\n')) {
    const [zh, py, vi] = l.split('|'); if (!zh || have.has(zh)) continue; have.add(zh);
    const hv = [...zh].every(c => hvChar[c]) ? [...zh].map(c => hvChar[c]).join(' ') : '';
    V.push({ id: zh, zh, py, vi, en: vi, hv, lv: +lv, topic: 'hsk', pic: '', ext: true });
  }
  for (const w of V) { const h = lvOf[w.zh]; if (h) w.hsk = h; }
})();
/* cấp của từ: khóa tiếng Trung theo HSK 3.0 chính thức (cấp 1–4), khóa tiếng Việt giữ cấp riêng */
const wLv = w => S.mode === 'zh' && w.hsk && w.hsk <= 4 ? w.hsk : w.lv;
const VV = () => S.mode === 'zh' ? V : V.filter(w => !w.ext);
const isZh = () => S.mode === 'zh';
const LANG = () => isZh() ? 'zh-CN' : 'vi-VN';
const wText = w => isZh() ? w.zh : w.vi;
const gloss = w => isZh() ? (S.ui === 'en' ? w.en : w.vi) : (S.ui === 'en' ? w.en : w.zh);
const showEn = () => S.en && S.ui !== 'en';
const levelPool = () => LP || (S.lv === 'all' ? VV() : VV().filter(w => wLv(w) === +S.lv));

/* ---------- text rendering ---------- */
const pyAll = s => { try { return pinyinPro.pinyin(s, { type: 'all', toneSandhi: true }); } catch { return [...s].map(c => ({ origin: c, pinyin: '', num: 0, isZh: false })); } };
const ruby = s => pyAll(s).map(o => o.isZh ? `<ruby class="c${o.num || 5}">${esc(o.origin)}<rt>${esc(o.pinyin)}</rt></ruby>` : esc(o.origin)).join('');
const colorHan = s => pyAll(s).map(o => o.isZh ? `<span class="c${o.num || 5}">${esc(o.origin)}</span>` : esc(o.origin)).join('');
const colorPy = s => pyAll(s).filter(o => o.isZh).map(o => `<span class="c${o.num || 5}">${esc(o.pinyin)}</span>`).join(' ');
const viTone = syl => { const d = syl.normalize('NFD'); return d.includes('̀') ? 4 : d.includes('́') ? 1 : d.includes('̉') ? 3 : d.includes('̃') ? 2 : d.includes('̣') ? 6 : 0; };
const colorVi = s => s.split(/(\s+)/).map(p => /\s/.test(p) ? p : `<span class="c${viTone(p)}">${esc(p)}</span>`).join('');
const big = w => isZh() ? `<span class="han">${colorHan(w.zh)}</span>` : colorVi(w.vi);
const reading = w => isZh() ? colorPy(w.zh) : `<span class="han">${esc(w.zh)}</span> · ${esc(w.py)}`;

/* ---------- merge extra dialogues (pinyin generated) ---------- */
const pyLine = zh => pyAll(zh).map(o => o.isZh ? o.pinyin : o.origin).join(' ').replace(/\s+([，。！？、：；,.!?:;"“”])/g, '$1').replace(/\s+/g, ' ').trim();
(window.DIALOGUES_MORE || []).forEach(d => DIALOGUES.push({ ...d, lines: d.lines.map(([w, zh, vi, en]) => [w, zh, pyLine(zh), vi, en]) }));

/* ---------- speech: Azure voice with viseme timing when the server has it, browser voice otherwise ---------- */
const API = { ok: false, tts: false, translate: false, youtube: false, library: false };
const apiReady = fetch('/api/health').then(r => r.ok ? r.json() : {}).then(j => Object.assign(API, j)).catch(() => {});
let voices = [];
const loadVoices = () => { try { voices = speechSynthesis.getVoices(); } catch {} };
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
/* chỉ trả về giọng đúng ngôn ngữ; ưu tiên giọng tự nhiên (Edge "Online (Natural)", Google) */
const voiceFor = lang => { const L = lang.slice(0, 2).toLowerCase(), ok = voices.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(L)); return ok.find(v => /natural|online/i.test(v.name)) || ok.find(v => /google/i.test(v.name)) || ok.find(v => v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase()) || ok[0] || null; };
const goodVi = () => voices.find(v => /^vi/i.test(v.lang) && /natural|online/i.test(v.name));
/* giọng tiếng Việt tạo sẵn (piper vi_VN-vais1000, dữ liệu VAIS-1000 CC BY 4.0) */
/* bản 2 (tts/zh2, tts/vi2): từ ngắn đọc chậm, rõ thanh; có bản chậm riêng <khóa>s cho nút đọc chậm. Thiếu thì dùng bản 1. */
const ttsIdx = {};
const loadIdx = d => ttsIdx[d] ||= fetch(`tts/${d}/index.json`).then(r => r.ok ? r.json() : []).then(a => new Set(a)).catch(() => new Set());
const SLOW = .85; let clipIsSlow = false;
async function pickClip(dirs, k, rate) { for (const d of dirs) { const idx = await loadIdx(d); if (rate < SLOW && idx.has(k + 's')) { clipIsSlow = true; return [`tts/${d}/${k}s.mp3`]; } if (idx.has(k)) { clipIsSlow = false; return [`tts/${d}/${k}.mp3`]; } } return null; }
const viIndex = () => loadIdx('vi');
const viNorm = s => String(s || '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').replace(/^[\s.,!?…;:"“”'()\-–—]+|[\s.,!?…;:"“”'()\-–—]+$/g, '');
const sha1 = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 10);
/* giọng tiếng Trung tạo sẵn: bản 3 Matcha (dữ liệu Baker, phi thương mại); thiếu thì dùng Kokoro bản 2/1 */
let zhIdx = null;
const zhIndex = () => zhIdx ||= fetch('tts/zh/index.json').then(r => r.ok ? r.json() : []).then(a => new Set(a)).catch(() => new Set());
const zhNorm = s => String(s || '').normalize('NFC').replace(/\s+/g, '').replace(/^[，。！？、：；,.!?:;"“”'（）()…\-–—]+|[，。！？、：；,.!?:;"“”'（）()…\-–—]+$/g, '');
async function zhClip(text, rate = 1) { return pickClip(['zh3', 'zh2', 'zh'], await sha1(zhNorm(text)), rate); }
async function viClips(text, whole, rate = 1) {
  const idx = await viIndex(), k = await sha1(viNorm(text));
  const hit = await pickClip(['vi3', 'vi2', 'vi'], k, rate); if (hit) return hit;
  if (whole) return null; clipIsSlow = false;
  const parts = viNorm(text).split(/[^a-zà-ỹđ]+/).filter(Boolean); const out = [];
  for (const w of parts) { const kk = await sha1(w); if (!idx.has(kk)) return null; out.push(`tts/vi/${kk}.mp3`); }
  return out.length ? out : null;
}
const warned = {};
const ttsCache = new Map();
let curAudio = null, speakToken = null;
async function ttsFetch(text, lang, rate) {
  const key = `${lang}|${rate}|${text}`;
  if (ttsCache.has(key)) return ttsCache.get(key);
  const p = fetch('/api/tts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text, lang, rate }) })
    .then(r => { if (!r.ok) throw new Error('tts ' + r.status); return r.json(); })
    .then(j => { const bin = atob(j.audio); const u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); j.url = URL.createObjectURL(new Blob([u8], { type: j.mime })); return j; });
  ttsCache.set(key, p); p.catch(() => ttsCache.delete(key));
  if (ttsCache.size > 300) ttsCache.delete(ttsCache.keys().next().value);
  return p;
}
/* opt: lang, rate, onend, onstart(info), mouth (controller), seq (shapes, fallback), syl (shapes per syllable, for boundary re-sync) */
function speak(text, opt = {}) {
  const lang = opt.lang || LANG(); const rate = opt.rate || S.rate;
  stopSpeak(); const token = speakToken = Symbol();
  const browser = () => {
    if (token !== speakToken) return;
    if (!('speechSynthesis' in window)) { toast(t('noTTS')); opt.onend?.(); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; const v = voiceFor(lang); if (v) u.voice = v; else if (voices.length) { toast(t(lang.startsWith('vi') ? 'noViVoice' : 'noVoice')); opt.onend?.(); return; }
    u.rate = rate * (lang.startsWith('zh') ? .9 : 1);
    const per = (lang.startsWith('zh') ? 300 : 340) / rate;
    u.onstart = () => { opt.onstart?.({ ms: null }); if (opt.mouth && opt.seq) opt.mouth.say(opt.seq, per); };
    u.onboundary = e => { if (!opt.mouth || !opt.syl || e.name !== 'word') return; const before = text.slice(0, e.charIndex); const i = lang.startsWith('zh') ? [...before].filter(c => /[一-鿿]/.test(c)).length : before.split(/\s+/).filter(Boolean).length; if (i > 0) opt.mouth.say(opt.syl.slice(i).flat(), per); };
    u.onend = () => opt.onend?.(); u.onerror = () => opt.onend?.();
    speechSynthesis.speak(u);
  };
  const server = () => ttsFetch(text, lang, rate).then(j => {
    if (token !== speakToken) return;
    const a = new Audio(j.url); curAudio = a;
    a.onplay = () => { opt.onstart?.(j, a); if (opt.mouth) j.visemes?.length ? opt.mouth.follow(a, j.visemes, opt.seq?.[0]) : opt.seq && opt.mouth.say(opt.seq, (j.ms || 1000) / Math.max(1, opt.seq.length)); };
    a.onended = () => { if (curAudio === a) curAudio = null; opt.onend?.(); };
    a.onerror = () => browser();
    a.play().catch(() => browser());
  }).catch(browser);
  /* tiếng Việt: giọng tự nhiên của Edge nếu có → file tạo sẵn → giọng Việt khác của máy; không bao giờ dùng giọng ngôn ngữ khác */
  const viLocal = async () => {
    if (goodVi()) return browser();
    let clips = await viClips(text, true, rate).catch(() => null);
    if (token !== speakToken) return;
    if (!clips && voiceFor(lang)) return browser();
    if (!clips) clips = await viClips(text).catch(() => null);
    if (token !== speakToken) return;
    if (!clips) { toast(t('noViVoice')); opt.onend?.(); return; }
    playClips(clips);
  };
  const zhLocal = async () => {
    const clips = await zhClip(text, rate).catch(() => null);
    if (token !== speakToken) return;
    if (!clips) return browser();
    playClips(clips);
  };
  const playClips = clips => {
    let i = 0, total = 0;
    const next = () => {
      if (token !== speakToken) return; if (i >= clips.length) { if (curAudio) curAudio = null; opt.onend?.(); return; }
      const a = new Audio(clips[i++]); curAudio = a; a.playbackRate = clipIsSlow ? 1 : Math.max(.7, Math.min(2, rate)); a.preservesPitch = true;
      a.onplay = () => { if (i === 1) { opt.onstart?.({ ms: null }, a); if (opt.mouth && opt.seq) { const per = (a.duration > 0 ? a.duration * 1000 / rate : 1200) / Math.max(1, clips.length > 1 ? 1 : opt.seq.length); opt.mouth.say(clips.length > 1 ? opt.seq : opt.seq, clips.length > 1 ? 340 / rate : per); } } };
      a.onended = () => setTimeout(next, clips.length > 1 ? 40 : 0); a.onerror = () => { if (voiceFor(lang)) browser(); else opt.onend?.(); };
      a.play().catch(() => { if (voiceFor(lang)) browser(); else opt.onend?.(); });
    };
    next();
  };
  if (lang.startsWith('vi')) { apiReady.then(() => API.tts ? server() : viLocal()); return; }
  if (lang.startsWith('zh')) { apiReady.then(() => API.tts ? server() : zhLocal()); return; }
  apiReady.then(() => API.tts ? server() : browser());
}
const stopSpeak = () => { speakToken = null; try { speechSynthesis.cancel(); } catch {} if (curAudio) { curAudio.pause(); curAudio = null; } };
/* speak and animate a mouth for a word or phrase */
const syllShapes = (text, py) => isZhText(text) ? (py || pyAll(text).filter(o => o.isZh).map(o => o.pinyin).join(' ')).split(/\s+/).filter(Boolean).map(s => zhShapes(s)) : text.split(/\s+/).filter(Boolean).map(w => viShapes(w));
const isZhText = s => /[一-鿿]/.test(s);
/* optional real-speaker clips: public/media/mouth/<zh|vi>-<sound>.mp4 */
const realCache = {};
const realVideo = key => realCache[key] ??= fetch(`media/mouth/${encodeURIComponent(key)}.mp4`, { method: 'HEAD' }).then(r => r.ok && /video/.test(r.headers.get('content-type') || '') ? `media/mouth/${encodeURIComponent(key)}.mp4` : null).catch(() => null);
function speakMouth(text, m, opt = {}) { const syl = syllShapes(text, opt.py); speak(text, { ...opt, lang: opt.lang || (isZhText(text) ? 'zh-CN' : 'vi-VN'), mouth: m, syl, seq: syl.flat() }); }

/* ---------- toast ---------- */
let toastT;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 3200); }

/* ---------- mouth viewer: front view of the lips and a sagittal cut of lips, teeth, palate and tongue ---------- */
const T0 = { tip: [66, 86], mid: [110, 74], bk: [150, 78] };
const SH = {
  rest: { ow: .6, oh: .04, rd: 0, th: 0, j: 0, ...T0 },
  lips: { ow: .55, oh: 0, rd: .1, th: 0, j: 0, ...T0 },
  m: { ow: .55, oh: 0, rd: .05, th: 0, j: 0, nas: 1, ...T0 },
  f: { ow: .62, oh: .12, rd: 0, th: 1, j: .1, f: 1, ...T0 },
  tip: { ow: .6, oh: .25, rd: 0, th: .6, j: .25, tip: [67, 66], mid: [104, 76], bk: [150, 80] },
  n: { ow: .6, oh: .22, rd: 0, th: .6, j: .2, nas: 1, tip: [67, 66], mid: [104, 76], bk: [150, 80] },
  back: { ow: .6, oh: .35, rd: 0, th: .4, j: .35, tip: [66, 90], mid: [110, 72], bk: [152, 60] },
  ng: { ow: .6, oh: .3, rd: 0, th: .4, j: .3, nas: 1, tip: [66, 90], mid: [110, 72], bk: [152, 60] },
  flat: { ow: .84, oh: .16, rd: 0, th: 1, j: .15, tip: [63, 88], mid: [98, 58], bk: [148, 74] },
  retro: { ow: .5, oh: .22, rd: .3, th: .7, j: .2, tip: [80, 59], mid: [112, 76], bk: [150, 80] },
  dental: { ow: .8, oh: .1, rd: 0, th: 1, j: .08, tt: 1, tip: [61, 74], mid: [102, 76], bk: [150, 80] },
  open: { ow: .72, oh: 1, rd: 0, th: .5, j: 1, tip: [66, 94], mid: [110, 86], bk: [150, 84] },
  round: { ow: .4, oh: .58, rd: .9, th: .2, j: .55, tip: [66, 90], mid: [108, 80], bk: [148, 66] },
  mid: { ow: .62, oh: .42, rd: 0, th: .4, j: .4, tip: [66, 88], mid: [110, 72], bk: [148, 70] },
  spread: { ow: .94, oh: .14, rd: 0, th: 1, j: .12, tip: [64, 86], mid: [100, 58], bk: [146, 70] },
  u: { ow: .28, oh: .2, rd: 1, th: 0, j: .2, tip: [66, 90], mid: [110, 76], bk: [146, 60] },
  yu: { ow: .26, oh: .15, rd: 1, th: 0, j: .15, tip: [64, 86], mid: [100, 59], bk: [146, 70] },
};
/* Azure viseme id → mouth shape */
const VIS = { 0: 'rest', 1: 'mid', 2: 'open', 3: 'round', 4: 'mid', 5: 'retro', 6: 'spread', 7: 'u', 8: 'round', 9: 'open', 10: 'round', 11: 'open', 12: 'back', 13: 'retro', 14: 'tip', 15: 'dental', 16: 'flat', 17: 'dental', 18: 'f', 19: 'tip', 20: 'back', 21: 'lips' };
const NUM = ['ow', 'oh', 'rd', 'th', 'j', 'f', 'nas', 'tt'];
const lerp = (a, b, k) => a + (b - a) * k;
const mixShape = (a, b, k) => { const o = {}; for (const n of NUM) o[n] = lerp(a[n] || 0, b[n] || 0, k); for (const n of ['tip', 'mid', 'bk']) o[n] = [lerp(a[n][0], b[n][0], k), lerp(a[n][1], b[n][1], k)]; return o; };
function catmull(pts) { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; } return d; }
let mouthUid = 0;
function mouth(host, opts = {}) {
  const u = 'm' + (++mouthUid);
  const teeth = (cls, n, x0, w) => Array.from({ length: n }, (_, i) => `<rect class="${cls}" x="${x0 + i * w}" width="${w - 1}" rx="2.4" fill="url(#${u}th)"/>`).join('');
  host.innerHTML = `<figure class="mfront"><svg viewBox="0 0 240 200" aria-hidden="true">
      <defs>
        <radialGradient id="${u}sk" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#f7dcc9"/><stop offset=".7" stop-color="#eec5aa"/><stop offset="1" stop-color="#dcae92"/></radialGradient>
        <linearGradient id="${u}lu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b85661"/><stop offset="1" stop-color="#9c3d49"/></linearGradient>
        <linearGradient id="${u}ll" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8444f"/><stop offset=".45" stop-color="#cf6d77"/><stop offset="1" stop-color="#b9535e"/></linearGradient>
        <radialGradient id="${u}in" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#4a141d"/><stop offset="1" stop-color="#1e0609"/></radialGradient>
        <linearGradient id="${u}th" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#e6ddd0"/></linearGradient>
        <radialGradient id="${u}tg" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="#f19aa0"/><stop offset="1" stop-color="#c25660"/></radialGradient>
        <clipPath id="${u}cp"><path class="ip"/></clipPath>
      </defs>
      <rect width="240" height="200" fill="url(#${u}sk)"/>
      <path d="M92 6 Q104 22 120 20 Q136 22 148 6" fill="none" stroke="#c99a80" stroke-width="2" stroke-linecap="round" opacity=".7"/>
      <ellipse cx="106" cy="12" rx="7" ry="3.4" fill="#a8735c" opacity=".55"/><ellipse cx="134" cy="12" rx="7" ry="3.4" fill="#a8735c" opacity=".55"/>
      <path d="M115 24 Q114 40 113 56 M125 24 Q126 40 127 56" stroke="#d9ab90" stroke-width="2" fill="none" opacity=".8"/>
      <g clip-path="url(#${u}cp)"><path class="ip2" fill="url(#${u}in)"/><ellipse class="tg" fill="url(#${u}tg)"/><path class="tgl" stroke="#b04a55" stroke-width="1" fill="none" opacity=".5"/>${teeth('ut', 8, 88, 8)}${teeth('lt', 8, 89, 7.8)}<ellipse class="tt2" fill="url(#${u}tg)"/></g>
      <path class="seam" stroke="#7a2a33" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path class="lu" fill="url(#${u}lu)"/><path class="ll" fill="url(#${u}ll)"/>
      <path class="hl" fill="#fff" opacity=".22"/>
      <g class="ft">${teeth('ft2', 6, 96, 8)}</g>
      <path class="chin" stroke="#cf9f84" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
    </svg><figcaption></figcaption></figure>
    <figure class="mside"><svg viewBox="0 0 240 200" aria-hidden="true">
      <defs>
        <linearGradient id="${u}s2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3d2bd"/><stop offset="1" stop-color="#e4b89c"/></linearGradient>
        <radialGradient id="${u}tg2" cx="40%" cy="25%" r="85%"><stop offset="0" stop-color="#f4a6ac"/><stop offset="1" stop-color="#c55c66"/></radialGradient>
        <marker id="${u}ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#2997ff"/></marker>
      </defs>
      <path d="M74 0 Q66 22 44 36 Q34 42 40 48 Q48 53 56 55 L64 60 L240 58 L240 0Z" fill="url(#${u}s2)"/>
      <rect x="186" y="56" width="54" height="144" fill="url(#${u}s2)"/>
      <path d="M58 52 Q70 38 100 35 Q150 32 186 40 L186 56 Q160 50 132 50 Q100 50 66 62Z" fill="#f6d3cd" stroke="#e0a9a4" stroke-width="1"/>
      <path class="cav" fill="#4a1720"/>
      <g class="jaw"><path d="M58 84 Q46 88 47 98 Q52 106 56 110 Q44 124 52 138 Q66 152 94 152 L130 200 L176 200 L176 128 L150 112 L70 104Z" fill="url(#${u}s2)"/><path class="cavlo" fill="#4a1720"/><path class="ll2" fill="#c45f6a"/><path d="M58 87 Q61 84 65 87 L65 101 L58 101Z" fill="#fffaf2" stroke="#cbb9a6" stroke-width=".8"/><path d="M52 134 Q70 146 96 146" fill="none" stroke="#efe2d0" stroke-width="4" opacity=".7"/></g>
      <path d="M64 62 Q90 52 130 50 Q146 51 152 54" fill="none" stroke="#efe2d0" stroke-width="4.5" stroke-linecap="round"/>
      <path class="vel" fill="none" stroke="#d6747e" stroke-width="7" stroke-linecap="round"/>
      <path d="M187 56 Q190 130 188 200" fill="none" stroke="#c97f88" stroke-width="3"/>
      <path class="st" fill="url(#${u}tg2)" stroke="#a9464f" stroke-width="1.2"/>
      <path d="M174 150 Q182 136 176 124" fill="none" stroke="#d6747e" stroke-width="4" stroke-linecap="round"/>
      <path d="M59 60 L66 60 Q67 72 61 84 Q56 82 57 72Z" fill="#fffaf2" stroke="#cbb9a6" stroke-width=".8"/>
      <path class="lu2" fill="#bd5661"/>
      <path class="flow" fill="none" stroke="#2997ff" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#${u}ar)" opacity="0"/>
      <g class="lab" font-size="8" font-family="system-ui,sans-serif" opacity="0">
        <text x="4" y="74" fill="#1d1d1f">${esc(t('lbLips'))}</text><text x="40" y="118" fill="#1d1d1f">${esc(t('lbTeeth'))}</text>
        <text x="70" y="72" fill="#fff">${esc(t('lbRidge'))}</text><text x="96" y="62" fill="#fff">${esc(t('lbHard'))}</text><text x="158" y="76" fill="#fff">${esc(t('lbSoft'))}</text>
        <text x="112" y="100" fill="#5a1a22">${esc(t('lbTongue'))}</text><text x="104" y="45" fill="#8a4a50">${esc(t('lbNose'))}</text>
      </g>
    </svg><figcaption></figcaption></figure>`;
  const [cf, cs] = $$('figcaption', host); cf.textContent = t('front'); cs.textContent = t('side');
  const q1 = s => $(s, host);
  const E = { ip: q1('.ip'), ip2: q1('.ip2'), seam: q1('.seam'), lu: q1('.lu'), ll: q1('.ll'), hl: q1('.hl'), tg: q1('.tg'), tgl: q1('.tgl'), tt2: q1('.tt2'), ft: q1('.ft'), chin: q1('.chin'), ut: $$('.ut', host), lt: $$('.lt', host), ft2: $$('.ft2', host),
    cav: q1('.cav'), cavlo: q1('.cavlo'), lu2: q1('.lu2'), ll2: q1('.ll2'), jaw: q1('.jaw'), st: q1('.st'), vel: q1('.vel'), flow: q1('.flow'), lab: q1('.lab') };
  let cur = { ...SH.rest }, raf, q = null, speaking = false;
  const X = x => 16 + 1.2 * x, Y = y => 4 + 1.1 * y;
  function draw(s) {
    /* front */
    const cx = 120, cy = 112, W = 30 + s.ow * 38 - s.rd * 9, H = 2 + s.oh * 26 + s.rd * 4, Hb = H * 1.12;
    const ut = 9 + s.rd * 4, lt = 12 + s.rd * 5, Lx = cx - W - 6 - s.rd * 3, Rx = cx + W + 6 + s.rd * 3;
    const inner = `M${cx - W} ${cy} C${cx - W * .55} ${cy - H * 1.2} ${cx + W * .55} ${cy - H * 1.2} ${cx + W} ${cy} C${cx + W * .55} ${cy + Hb * 1.25} ${cx - W * .55} ${cy + Hb * 1.25} ${cx - W} ${cy}Z`;
    E.ip.setAttribute('d', inner); E.ip2.setAttribute('d', inner);
    E.seam.setAttribute('d', H < 3.2 ? `M${cx - W} ${cy} Q${cx} ${cy + 2.5} ${cx + W} ${cy}` : '');
    const top = cy - H - ut, peak = s.rd > .5 ? 0 : 2.2;
    E.lu.setAttribute('d', `M${Lx} ${cy} C${Lx + W * .35} ${cy - H - ut * .85} ${cx - 16} ${top - peak} ${cx - 7} ${top - peak} Q${cx} ${top + 3.5} ${cx + 7} ${top - peak} C${cx + 16} ${top - peak} ${Rx - W * .35} ${cy - H - ut * .85} ${Rx} ${cy} L${cx + W} ${cy} C${cx + W * .55} ${cy - H * 1.2} ${cx - W * .55} ${cy - H * 1.2} ${cx - W} ${cy}Z`);
    const bot = cy + Hb + lt;
    E.ll.setAttribute('d', `M${Lx} ${cy} L${cx - W} ${cy} C${cx - W * .55} ${cy + Hb * 1.25} ${cx + W * .55} ${cy + Hb * 1.25} ${cx + W} ${cy} L${Rx} ${cy} C${Rx - W * .25} ${bot + 2} ${Lx + W * .25} ${bot + 2} ${Lx} ${cy}Z`);
    E.hl.setAttribute('d', `M${cx - W * .5} ${bot - lt * .55} Q${cx} ${bot - lt * .2} ${cx + W * .5} ${bot - lt * .55} Q${cx} ${bot - lt * .4} ${cx - W * .5} ${bot - lt * .55}Z`);
    const uh = Math.max(0, Math.min(13, H * .95 + 2)) * Math.max(s.th, .25);
    E.ut.forEach(r => { r.setAttribute('y', cy - H * 1.1 - 2); r.setAttribute('height', Math.max(0, uh + 2)); });
    const lh = Math.max(0, Math.min(9, H * .55)) * (s.j > .2 ? 1 : .3);
    E.lt.forEach(r => { r.setAttribute('y', cy + Hb * 1.05 - lh); r.setAttribute('height', lh + 2); });
    E.tg.setAttribute('cx', cx); E.tg.setAttribute('cy', cy + Hb * (1.05 - s.th * .15)); E.tg.setAttribute('rx', W * .78); E.tg.setAttribute('ry', Math.max(0, H * .75));
    E.tgl.setAttribute('d', `M${cx} ${cy + Hb * .6} L${cx} ${cy + Hb * 1.2}`);
    E.tt2.setAttribute('cx', cx); E.tt2.setAttribute('cy', cy + 1); E.tt2.setAttribute('rx', (s.tt || 0) * W * .4); E.tt2.setAttribute('ry', (s.tt || 0) * 3.4);
    E.ft.setAttribute('opacity', s.f || 0); E.ft2.forEach(r => { r.setAttribute('y', cy - 3); r.setAttribute('height', 9); });
    E.chin.setAttribute('d', `M${cx - 22} ${bot + 22 + s.j * 6} Q${cx} ${bot + 15 + s.j * 6} ${cx + 22} ${bot + 22 + s.j * 6}`);
    /* side: the lower jaw rotates around the jaw joint, the tongue rides with it */
    const ang = s.j * 11, P0 = [150, 52];
    const rot = (p, a) => { const r = a * Math.PI / 180, dx = p[0] - P0[0], dy = p[1] - P0[1]; return [P0[0] + dx * Math.cos(r) - dy * Math.sin(r), P0[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };
    E.jaw.setAttribute('transform', `rotate(${ang.toFixed(2)} ${P0[0]} ${P0[1]})`);
    const lo2 = s.rd * 7, gap = s.oh * 6;
    E.lu2.setAttribute('d', `M56 55 Q${44 - lo2} 60 ${42 - lo2} ${71} Q${44 - lo2} ${80 - gap * .3} 54 ${82 - gap * .3} L62 80 L62 60Z`);
    E.ll2.setAttribute('d', s.f > .5 ? 'M58 84 Q50 78 56 76 Q62 78 62 84Z M56 84 Q46 88 48 96 Q52 102 58 101 L62 86Z' : `M60 85 Q${46 - lo2} ${84 + gap * .3} ${44 - lo2} ${94} Q${47 - lo2 * .5} 103 58 102 L62 87Z`);
    const fl = rot([64, 104], ang);
    E.cav.setAttribute('d', `M62 62 Q90 52 130 50 Q150 52 160 58 L187 56 L187 200 L150 200 Q120 ${150 + ang} ${fl[0]} ${fl[1]} L${rot([62, 86], ang)[0]} ${rot([62, 86], ang)[1]} L60 82Z`);
    E.cavlo.setAttribute('d', 'M62 86 L66 104 L100 120 L60 100Z');
    E.vel.setAttribute('d', s.nas > .5 ? 'M152 55 Q166 62 168 84' : 'M152 55 Q170 58 183 64');
    const ka = ang * .8;
    const tip = rot(s.tip, ka), mid = rot(s.mid, ka * .7), bk = rot(s.bk, ka * .35);
    const floor = rot([66, 104], ang), root = rot([174, 100], ka * .2);
    E.st.setAttribute('d', catmull([floor, [tip[0] - 1, tip[1] + 8], tip, mid, bk, root, [176, 126]]) + ` Q150 ${134 + ang * .6} ${floor[0] + 40} ${floor[1] + 16} Q${floor[0] + 4} ${floor[1] + 8} ${floor[0]} ${floor[1]}Z`);
    E.flow.setAttribute('d', s.nas > .5 ? 'M182 170 Q184 110 178 80 Q170 50 140 44 Q100 40 60 48' : `M182 170 Q184 120 172 ${96 + ang} Q130 ${84 + ang} 96 ${80 + ang * .6} L40 ${80 + ang * .3}`);
    E.flow.setAttribute('opacity', speaking ? .9 : 0);
  }
  function tween(to, ms) {
    return new Promise(res => {
      const from = { ...cur }, t0 = performance.now();
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      cancelAnimationFrame(raf);
      const step = now => { const k = reduce ? 1 : Math.min(1, (now - t0) / ms); const e = 1 - Math.pow(1 - k, 3); cur = mixShape(from, to, e); draw(cur); if (k < 1) raf = requestAnimationFrame(step); else res(); };
      raf = requestAnimationFrame(step);
    });
  }
  draw(cur);
  const api = {
    async say(seq, per = 260, hold) {
      const id = Symbol(); q = id; speaking = true;
      for (const name of seq) { if (q !== id) return; await tween(SH[name] || SH.rest, per * .5); await new Promise(r => setTimeout(r, per * .5)); }
      if (q === id) { speaking = false; await new Promise(r => setTimeout(r, 200)); if (q === id) tween(SH[hold || seq[0]] || SH.rest, 380); }
    },
    /* follow the real audio: each viseme starts exactly at its offset in the file */
    follow(audio, visemes, hold) {
      const id = Symbol(); q = id; speaking = true; let last = -1, loop;
      const tick = () => {
        if (q !== id) return;
        const ms = audio.currentTime * 1000 + 30; let i = last;
        while (i + 1 < visemes.length && visemes[i + 1].t <= ms) i++;
        if (i !== last && i >= 0) { last = i; const nxt = visemes[i + 1]; const dur = nxt ? Math.max(40, Math.min(110, (nxt.t - visemes[i].t) * .8)) : 90; tween(SH[VIS[visemes[i].id]] || SH.rest, dur); }
        if (audio.ended || audio.paused) { speaking = false; setTimeout(() => q === id && tween(SH[hold] || SH.rest, 380), 150); return; }
        loop = requestAnimationFrame(tick);
      };
      loop = requestAnimationFrame(tick);
    },
    set(name) { q = null; speaking = false; tween(SH[name] || SH.rest, 220); },
    labels(on) { E.lab.setAttribute('opacity', on ? 1 : 0); },
  };
  if (opts.labels) api.labels(true);
  return api;
}

/* syllable → mouth shapes */
const INIT_SHAPE = { b: 'lips', p: 'lips', m: 'm', f: 'f', d: 'tip', t: 'tip', n: 'n', l: 'tip', g: 'back', k: 'back', h: 'back', j: 'flat', q: 'flat', x: 'flat', zh: 'retro', ch: 'retro', sh: 'retro', r: 'retro', z: 'dental', c: 'dental', s: 'dental', y: 'spread', w: 'u' };
function zhShapes(py) {
  const out = [];
  for (let s of py.split(/\s+/)) {
    s = strip(s).toLowerCase().replace('v', 'ü'); if (!s) continue;
    const ini = ['zh', 'ch', 'sh'].find(x => s.startsWith(x)) || (INIT_SHAPE[s[0]] && s[0]) || '';
    const rest = s.slice(ini.length);
    if (ini && ini !== 'y' && ini !== 'w') out.push(INIT_SHAPE[ini]);
    const v = rest.match(/[aoeiuü]/)?.[0];
    let sh = { a: 'open', o: 'round', e: 'mid', i: 'spread', u: 'u', 'ü': 'yu' }[v] || 'mid';
    if (v === 'u' && /^[jqxy]/.test(s)) sh = 'yu';
    if (v === 'i' && /^(zh|ch|sh|r)$/.test(ini) && rest === 'i') sh = 'retro';
    if (v === 'i' && /^[zcs]$/.test(ini) && rest === 'i') sh = 'dental';
    if (ini === 'y') out.push('spread'); if (ini === 'w') out.push('u');
    out.push(sh);
    if (/ng$|n$/.test(rest)) out.push(rest.endsWith('ng') ? 'ng' : 'n');
  }
  return out;
}
const VI_INIT = [['ngh', 'ng'], ['ng', 'ng'], ['nh', 'flat'], ['ph', 'f'], ['th', 'tip'], ['tr', 'retro'], ['ch', 'flat'], ['kh', 'back'], ['gh', 'back'], ['gi', 'flat'], ['qu', 'u'], ['b', 'lips'], ['m', 'm'], ['v', 'f'], ['p', 'lips'], ['đ', 'tip'], ['t', 'tip'], ['n', 'n'], ['l', 'tip'], ['d', 'flat'], ['s', 'retro'], ['r', 'retro'], ['x', 'dental'], ['c', 'back'], ['k', 'back'], ['g', 'back'], ['h', 'back']];
function viShapes(text) {
  const out = [];
  for (let w of text.toLowerCase().split(/\s+/)) {
    if (!w) continue; const base = w.normalize('NFD').replace(/[̣̀́̃̉]/g, '').normalize('NFC');
    const ini = VI_INIT.find(([p]) => base.startsWith(p)); let rest = base;
    if (ini) { out.push(ini[1]); rest = base.slice(ini[0].length); }
    const v = rest.match(/[aăâeêioôơuưy]/)?.[0];
    out.push({ a: 'open', 'ă': 'open', 'â': 'mid', e: 'mid', 'ê': 'spread', i: 'spread', y: 'spread', o: 'round', 'ô': 'u', 'ơ': 'mid', u: 'u', 'ư': 'spread' }[v] || 'mid');
    if (/(ng|nh|n|m|p|t|c|ch)$/.test(rest)) { const e = rest.match(/(ng|nh|ch|n|m|p|t|c)$/)[0]; out.push({ ng: 'ng', c: 'back', nh: 'flat', ch: 'flat', n: 'n', t: 'tip', m: 'm', p: 'lips' }[e]); }
  }
  return out;
}
const shapesFor = w => isZh() ? zhShapes(w.py || '') : viShapes(w.vi);

/* ---------- hanzi writer ---------- */
const HW = (...a) => window.HanziWriter ? HanziWriter.create(...a) : { animateCharacter: o => o?.onComplete?.(), quiz() {}, hideCharacter() {} };
const charLoader = (c, ok, fail) => { const d = window.HANZI_DATA?.[c]; if (d) return ok(d); fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(c)}.json`).then(r => r.ok ? r.json() : Promise.reject()).then(j => { (window.HANZI_DATA ||= {})[c] = j; ok(j); }).catch(() => fail?.()); };
const writerOpts = (extra = {}) => ({ width: 300, height: 300, padding: 18, showOutline: true, strokeAnimationSpeed: 1.1, delayBetweenStrokes: 160, strokeColor: getComputedStyle(document.body).color, outlineColor: 'rgba(128,128,128,.25)', radicalColor: '#0066cc', drawingColor: '#0066cc', charDataLoader: charLoader, ...extra });

/* ---------- nav ---------- */
const tabL = k => t(L[k + 'Tab'] ? k + 'Tab' : k);
const ROUTES = ['home', 'lessons', 'truyen', 'class', 'sounds', 'words', 'practice', 'translate', 'exam', 'talk', 'shadow', 'sing', 'progress'];
if (document.documentElement.dataset.owner) ROUTES.push('mybooks');
/* thanh menu: màn hình rộng hiện đủ; hẹp thì giữ vài tab đầu (và tab đang mở), còn lại vào nút ☰ */
function fitNav() {
  const nw = document.getElementById('snav'), btn = document.getElementById('navBtn'); if (!nw || !btn) return;
  const as = [...nw.querySelectorAll('a')]; as.forEach(a => a.hidden = false); btn.hidden = true;
  if (nw.scrollWidth <= nw.clientWidth + 1) return;
  btn.hidden = false;
  const KEEP = 5; /* thu gọn: chỉ giữ vài tab mẫu đầu + tab đang mở */
  as.forEach((a, i) => { if (i >= KEEP && !a.hasAttribute('aria-current')) a.hidden = true; });
  for (let i = as.length - 1; i >= 0 && nw.scrollWidth > nw.clientWidth + 1; i--) if (!as[i].hasAttribute('aria-current')) as[i].hidden = true;
}
function paintNav() {
  const r = route();
  const navLinks = ROUTES.map(k => `<a href="#${k}" ${k === r ? 'aria-current="page"' : ''} title="${t(k)}">${k === 'truyen' ? tabL(k) : t(k)}</a>`).join('');
  $('#snav').innerHTML = navLinks + `<button type="button" class="navbtn" id="navBtn" aria-expanded="false" aria-controls="navDrop" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>${t('allTabs')}</span></button>` + `<span class="xp"><span><b id="xpN">${S.xp}</b> XP</span><span><b>${S.streak}</b> ${t('streak')}</span></span>`;
  { let drop = $('#navDrop'); if (!drop) { drop = document.createElement('div'); drop.id = 'navDrop'; drop.className = 'navdrop'; drop.hidden = true; $('#snav').parentNode.append(drop); }
    drop.hidden = true; drop.innerHTML = `<div class="navin"><div class="navgrid">${navLinks}</div></div>`;
    const btn = $('#navBtn'); const close = () => { drop.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
    btn.onclick = e => { e.stopPropagation(); const open = drop.hidden; drop.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
    $$('a', drop).forEach(a => a.addEventListener('click', close));
    if (!window.__navFit) { window.__navFit = 1; addEventListener('resize', fitNav); document.addEventListener('click', e => { const d = $('#navDrop'); if (d && !d.hidden && !d.contains(e.target)) { d.hidden = true; $('#navBtn')?.setAttribute('aria-expanded', 'false'); } }); document.addEventListener('keydown', e => { if (e.key === 'Escape') { const d = $('#navDrop'); if (d && !d.hidden) { d.hidden = true; $('#navBtn')?.focus(); } } }); }
    fitNav(); }
  $$('#modeSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === S.mode));
  $('#uiLang').value = S.ui; $('#enToggle').checked = S.en;
  document.documentElement.lang = { vi: 'vi', zh: 'zh-CN', en: 'en' }[S.ui];
  $('#footL').textContent = t('foot');
  paintTabs();
}
const TAB_ICON = {
  home: '<path d="M4 11l8-7 8 7v9h-5v-6h-6v6H4z"/>',
  sounds: '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/>',
  words: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 10h6M9 14h6"/>',
  practice: '<path d="M5 12l4 4 10-10"/>',
  lessons: '<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>',
  class: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 13l3-3 2 2 4-4"/>',
  more: '<circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/>',
};
function paintTabs() {
  const r = route(); const inMore = ['home', 'truyen', 'sounds', 'translate', 'exam', 'talk', 'shadow', 'sing', 'progress'].includes(r);
  $('#tabbar').innerHTML = ['lessons', 'class', 'practice', 'words', 'more'].map(k => `<${k === 'more' ? 'button type="button" id="tbMore"' : `a href="#${k}"`} class="tb" ${(k === r || (k === 'more' && inMore)) ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${TAB_ICON[k]}</svg><span>${tabL(k === 'more' && inMore ? r : k)}</span></${k === 'more' ? 'button' : 'a'}>`).join('');
  $('#tbMore').onclick = () => {
    const bg = sheet(`<h2 style="font-size:28px;margin-bottom:16px">${t('more')}</h2><div class="morelist">${['home', 'truyen', 'sounds', 'translate', 'exam', 'talk', 'shadow', 'sing', 'progress'].map(k => `<a href="#${k}" ${k === r ? 'aria-current="page"' : ''}><b>${t(k)}</b><span>${t({ home: 'modsT', truyen: 'mTruyen', sounds: 'mSounds', translate: 'trP', exam: 'examP', talk: 'mTalk', shadow: 'mShadow', sing: 'mKara', progress: 'progressP' }[k])}</span></a>`).join('')}</div><p class="muted" style="margin-top:18px;font-size:14px"><b style="color:var(--ink)">${S.xp}</b> XP · <b style="color:var(--ink)">${S.streak}</b> ${t('streak')}</p>`);
    $$('.morelist a', bg).forEach(a => a.addEventListener('click', () => bg.close()));
  };
}
const paintXP = () => { const n = $('#xpN'); if (n) n.textContent = S.xp; };
const route = () => { const h = location.hash.slice(1); if (h.startsWith('lesson-') || h.startsWith('hw-')) return 'lessons'; if (h.startsWith('room-')) return 'class'; if (h.startsWith('tr-')) return 'translate'; if (h.startsWith('exam-')) return 'exam'; if (h.startsWith('truyen')) return 'truyen'; if (h === 'amtiet') return 'amtiet'; return ROUTES.includes(h) ? h : 'home'; };

$('#modeSeg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  S.mode = b.dataset.mode; if (!S.uiManual) S.ui = S.mode === 'zh' ? 'vi' : 'zh'; save(); render();
});
$('#uiLang').addEventListener('change', e => { S.ui = e.target.value; S.uiManual = true; save(); render(); });
$('#enToggle').addEventListener('change', e => { S.en = e.target.checked; save(); render(); });
addEventListener('hashchange', () => { stopAll(); render(); scrollTo(0, 0); });

let cleanup = [];
function stopAll() { stopSpeak(); cleanup.forEach(f => { try { f(); } catch {} }); cleanup = []; }

function render() {
  stopAll(); paintNav();
  const main = $('#main'); const r = route();
  ({ amtiet: m => window.vPyTable ? window.vPyTable(m) : vSounds(m), truyen: m => window.vStories ? window.vStories(m) : vHome(m), mybooks: m => window.vMyBooks ? window.vMyBooks(m) : vHome(m), home: vHome, sounds: vSounds, words: vWords, practice: vPractice, talk: vTalk, shadow: vShadow, sing: vSing, lessons: vLessons, progress: vProgress, translate: vTranslate, exam: m => window.vExam ? window.vExam(m) : (m.innerHTML = ''), class: m => window.vClass ? window.vClass(m) : (m.innerHTML = '') })[r](main);
  const first = main.querySelector('h1'); document.title = (r === 'home' ? '' : t(r) + ' · ') + 'Cầu · 桥';
  if (first && r !== 'home') first.setAttribute('tabindex', '-1');
}

/* ---------- SRS ---------- */
const INT = [0, 1, 3, 7, 14, 30, 60]; /* ôn lại sau 1 – 3 – 7 – 14 – 30 ngày */
const dueWords = pool => pool.filter(w => S.srs[w.id] && S.srs[w.id].d <= today());
const learned = pool => pool.filter(w => (S.srs[w.id]?.b || 0) >= 2);
function grade(w, g) {
  const c = S.srs[w.id] || { b: 0, d: today() };
  if (g === 0) c.b = 0; else c.b = Math.min(INT.length - 1, c.b + g);
  c.d = today() + (g === 0 ? 0 : INT[c.b]); S.srs[w.id] = c; save();
}
const addCard = w => { if (!S.srs[w.id]) { S.srs[w.id] = { b: 0, d: today() }; save(); } toast(t('added')); };

/* ---------- Hôm nay học gì ---------- */
/* đã duyệt 31/12/2026: hiện cho mọi người */
const PREVIEW = true;
function todayPlan() {
  const P = S.seen.story || {}, sess = ['b1', 'b2', 'b3'], names = { b1: 'Buổi 1 · Nghe và hiểu', b2: 'Buổi 2 · Tự khám phá', b3: 'Buổi 3 · Nói và dùng' };
  const d = today(); let next = null;
  for (const st of window.STORIES_ZH || []) { for (const k of sess) { const p = P[st.id] || {}; if (!p[k]) { next = { st, k, name: names[k], doneToday: Object.values(p).some(t => Math.floor((t - new Date(t).getTimezoneOffset() * 60000) / 864e5) === d) }; break; } } if (next) break; }
  return { next, due: dueWords(VV()).length };
}
function todayHTML() {
  const { next, due } = todayPlan(), mini = !!S.seen.mini, d = today();
  const week = Array.from({ length: 7 }, (_, i) => d - 6 + i).map(x => `<i class="${S.log[x] ? 'on' : ''}${x === d ? ' now' : ''}" title="${S.log[x] || 0} XP"></i>`).join('');
  const cards = mini ? Math.min(due, 10) : due;
  return `<section class="tile light"><div class="wrap"><div class="today">
    <div class="today-h"><div><span class="eyebrow">Hôm nay học gì</span><h2>${S.streak ? `Chuỗi ${S.streak} ngày liên tiếp` : 'Bắt đầu chuỗi ngày học của bạn'}</h2></div>
      <div class="today-week" aria-label="7 ngày gần nhất">${week}</div>
      <label class="chk today-mini"><input type="checkbox" id="tMini" ${mini ? 'checked' : ''}> Hôm nay bận: chế độ 5 phút</label></div>
    <div class="today-g">
      ${next && !mini ? `<a class="today-c" href="#truyen-${next.st.id}-${next.k}"><span class="today-n">1</span><b>${esc(next.st.t)}</b><small>${next.name} · khoảng 15 phút</small></a>` : ''}
      ${mini && next ? `<a class="today-c" href="#truyen-${next.st.id}-b1"><span class="today-n">1</span><b>Nghe lại một truyện</b><small>${esc(next.st.t)} · 2 phút, chỉ nghe</small></a>` : ''}
      <a class="today-c${cards ? '' : ' off'}" href="#practice" data-flash><span class="today-n">${next ? 2 : 1}</span><b>${cards ? `Ôn ${cards} thẻ đến hạn` : 'Chưa có thẻ đến hạn'}</b><small>${cards ? (mini ? 'tối đa 10 thẻ · 3 phút' : 'ôn đúng lúc sắp quên: sau 1–3–7–14–30 ngày') : 'Học truyện hoặc bài mới để có thẻ ôn'}</small></a>
      ${!next ? `<a class="today-c" href="#lessons"><span class="today-n">2</span><b>Học bài tiếp theo</b><small>Giáo trình HSK</small></a>` : ''}
    </div></div></div></section>`;
}

/* ---------- views ---------- */
const SV_LANT = `<div class="sv-deco sv-lanterns" aria-hidden="true"><svg width="58" height="124" viewBox="0 0 70 150" style="margin-top:0px"><line x1="35" y1="0" x2="35" y2="20" stroke="#F9BD04" stroke-width="2"/><rect x="22" y="18" width="26" height="9" rx="2" fill="#F9BD04"/><ellipse cx="35" cy="62" rx="32" ry="36" fill="#D42A2F"/><path d="M35 26C20 40 20 84 35 98M35 26C50 40 50 84 35 98M35 26C8 44 8 80 35 98M35 26C62 44 62 80 35 98" stroke="#F9BD04" stroke-width="1.5" fill="none" opacity=".75"/><rect x="22" y="96" width="26" height="9" rx="2" fill="#F9BD04"/><line x1="35" y1="105" x2="35" y2="113" stroke="#F9BD04" stroke-width="2"/><path d="M29 113h12l-2 34h-8z" fill="#F9BD04"/><text x="35" y="71" text-anchor="middle" font-family="Noto Serif SC,serif" font-size="24" font-weight="900" fill="#F9BD04">福</text></svg><svg width="44" height="94" viewBox="0 0 70 150" style="margin-top:-10px"><line x1="35" y1="0" x2="35" y2="20" stroke="#F9BD04" stroke-width="2"/><rect x="22" y="18" width="26" height="9" rx="2" fill="#F9BD04"/><ellipse cx="35" cy="62" rx="32" ry="36" fill="#D42A2F"/><path d="M35 26C20 40 20 84 35 98M35 26C50 40 50 84 35 98M35 26C8 44 8 80 35 98M35 26C62 44 62 80 35 98" stroke="#F9BD04" stroke-width="1.5" fill="none" opacity=".75"/><rect x="22" y="96" width="26" height="9" rx="2" fill="#F9BD04"/><line x1="35" y1="105" x2="35" y2="113" stroke="#F9BD04" stroke-width="2"/><path d="M29 113h12l-2 34h-8z" fill="#F9BD04"/><text x="35" y="71" text-anchor="middle" font-family="Noto Serif SC,serif" font-size="24" font-weight="900" fill="#F9BD04">春</text></svg><svg width="44" height="94" viewBox="0 0 70 150" style="margin-top:-10px"><line x1="35" y1="0" x2="35" y2="20" stroke="#F9BD04" stroke-width="2"/><rect x="22" y="18" width="26" height="9" rx="2" fill="#F9BD04"/><ellipse cx="35" cy="62" rx="32" ry="36" fill="#D42A2F"/><path d="M35 26C20 40 20 84 35 98M35 26C50 40 50 84 35 98M35 26C8 44 8 80 35 98M35 26C62 44 62 80 35 98" stroke="#F9BD04" stroke-width="1.5" fill="none" opacity=".75"/><rect x="22" y="96" width="26" height="9" rx="2" fill="#F9BD04"/><line x1="35" y1="105" x2="35" y2="113" stroke="#F9BD04" stroke-width="2"/><path d="M29 113h12l-2 34h-8z" fill="#F9BD04"/><text x="35" y="71" text-anchor="middle" font-family="Noto Serif SC,serif" font-size="24" font-weight="900" fill="#F9BD04">喜</text></svg><svg width="58" height="124" viewBox="0 0 70 150" style="margin-top:0px"><line x1="35" y1="0" x2="35" y2="20" stroke="#F9BD04" stroke-width="2"/><rect x="22" y="18" width="26" height="9" rx="2" fill="#F9BD04"/><ellipse cx="35" cy="62" rx="32" ry="36" fill="#D42A2F"/><path d="M35 26C20 40 20 84 35 98M35 26C50 40 50 84 35 98M35 26C8 44 8 80 35 98M35 26C62 44 62 80 35 98" stroke="#F9BD04" stroke-width="1.5" fill="none" opacity=".75"/><rect x="22" y="96" width="26" height="9" rx="2" fill="#F9BD04"/><line x1="35" y1="105" x2="35" y2="113" stroke="#F9BD04" stroke-width="2"/><path d="M29 113h12l-2 34h-8z" fill="#F9BD04"/><text x="35" y="71" text-anchor="middle" font-family="Noto Serif SC,serif" font-size="24" font-weight="900" fill="#F9BD04">吉</text></svg></div>`;
const SV_CRANES = `<div class="sv-deco sv-cranes" aria-hidden="true"><svg width="170" height="85" viewBox="0 0 160 80" style="right:6%;top:120px;opacity:.9"><path d="M6 44Q46 8 80 36Q112 2 154 16Q118 30 94 44L130 46L92 52Q80 60 62 54L28 74L48 52Q28 48 6 44Z" fill="#FDFDFF"/><circle cx="88" cy="38" r="2.6" fill="#B8171F"/></svg><svg width="100" height="50" viewBox="0 0 160 80" style="right:24%;top:200px;opacity:.6"><path d="M6 44Q46 8 80 36Q112 2 154 16Q118 30 94 44L130 46L92 52Q80 60 62 54L28 74L48 52Q28 48 6 44Z" fill="#FDFDFF"/><circle cx="88" cy="38" r="2.6" fill="#B8171F"/></svg><svg width="80" height="40" viewBox="0 0 160 80" style="left:4%;bottom:60px;opacity:.45;transform:scaleX(-1)"><path d="M6 44Q46 8 80 36Q112 2 154 16Q118 30 94 44L130 46L92 52Q80 60 62 54L28 74L48 52Q28 48 6 44Z" fill="#FDFDFF"/><circle cx="88" cy="38" r="2.6" fill="#B8171F"/></svg><i class="sv-cloud" style="left:2%;top:30px;width:220px;opacity:.2"></i><i class="sv-cloud" style="right:3%;bottom:30px;width:180px;opacity:.2"></i></div>`;
function vHome(main) {
  const d = today(); const w = V[d % 120];
  const hvPairs = V.filter(x => x.hv && x.hv.toLowerCase() === x.vi.split(',')[0].toLowerCase()).slice(0, 8);
  main.innerHTML = `
  <section class="tile parch herot">${SV_LANT}<i class="sv-deco sv-cloud" aria-hidden="true" style="left:-30px;bottom:40px;width:200px;opacity:.35"></i><div class="wrap hero">
    <div>
      <img class="hero-logo old-only" src="logo.svg?v=1" alt="Cầu · 桥" width="268" height="128"><img class="hero-logo sv-only" src="logo-sv.svg?v=2" alt="Cầu · 桥" width="242" height="110">
      <span class="eyebrow"><span class="sv-deco sv-seal" aria-hidden="true">学</span>${t(isZh() ? 'eyeZh' : 'eyeVi')}</span>
      <h1>${t(isZh() ? (PREVIEW ? 'heroZh2' : 'heroZh') : 'heroVi')}</h1>
      <p class="lead">${t(isZh() ? (PREVIEW ? 'leadZh2' : 'leadZh') : 'leadVi')}</p>
      <div class="cta">${isZh() && PREVIEW ? `<a class="btn" href="#truyen-s1-b1">Học thử truyện đầu tiên</a><a class="btn ghost" href="#lessons">${t('startCourse')}</a>` : `<a class="btn" href="#lessons">${t('startCourse')}</a><a class="btn ghost" href="#sounds">${t('sounds')}</a>`}</div>${PREVIEW ? `<p class="noacc">${t('noAcc')}</p>` : ''}
      <div class="facts"><div><b>${(isZh() ? window.LESSONS_ZH : window.LESSONS_VI || []).length}</b>${t('fLessons')}</div><div><b>${VV().length}</b>${t('fWords')}</div><div><b>${(window.PASSAGES || []).length + (window.ADV_ZH || []).length + (window.ADV_VI || []).length}</b>${t('fPass')}</div><div><b>${trItems().length}</b>${t('fTr')}</div></div>
    </div>
    <div class="wotd">
      <span class="k">${t('wotd')}</span>
      ${isZh() ? `<div class="stroke" id="wotdS"></div>` : `<div class="big-vi">${colorVi(w.vi)}</div>`}
      <div class="py">${isZh() ? colorPy(w.zh) : `<span class="han">${esc(w.zh)}</span> <span class="muted">${esc(w.py)}</span>`}</div>
      <div class="muted">${esc(isZh() ? gloss(w) : (S.ui === 'vi' ? w.vi : gloss(w)))}${showEn() ? ' · ' + esc(w.en) : ''}${w.hv ? ` · ${t('hv')}: ${esc(w.hv)}` : ''}</div>
      <div class="row"><button class="icon-btn play" id="wotdP" aria-label="${t('listen')}">${ICON.play}</button><button class="icon-btn" id="wotdSl" aria-label="${t('slow')}">${ICON.slow}</button><button class="btn soft sm" id="wotdA">${t('addCard')}</button></div>
    </div>
  </div></section>
  ${isZh() && PREVIEW ? todayHTML() : ''}
  <section class="tile light"><div class="wrap">
    <div class="head"><div><span class="eyebrow">${t('pathE')}</span><h2>${t('pathT')}</h2><p class="lead" style="margin-top:10px">${t('pathP')}</p></div></div>
    <ol class="path">${(isZh() ? (window.COURSE_LEVELS?.zh || []) : (window.COURSE_LEVELS?.vi || [])).map(L => { const n = (isZh() ? LESSONS_ZH : (window.LESSONS_VI || [])).filter(x => String(x.lv) === L.id).length; const adv = isZh() ? (window.ADV_ZH || []).filter(x => x.lv === L.name).length + (L.id === '7-9' ? (window.ADV_VI || []).length : 0) : (L.id === '5' ? (window.ADV_ZH || []).length + (window.ADV_VI || []).length : 0);
      return `<li class="${n || adv ? 'on' : ''}"><a href="#lessons"><span class="pn">${esc(L.id)}</span><b>${esc(isZh() && L.id === '0' ? t('phonetics') : L.name)}</b><small>${n ? n + ' ' + t('lessonsN') : adv ? adv + ' ' + t('passN') : t('soon')}</small></a></li>`; }).join('')}</ol>
  </div></section>
  <section class="tile parch"><div class="wrap">
    <div class="head"><div><span class="eyebrow">${t('featE')}</span><h2>${t('featT')}</h2></div></div>
    <div class="feats">${[['lessons', '📘', 'f1', '课'], ['practice', '🧩', 'f2', '练'], ['sounds', '🎙️', 'f3', '音'], ['translate', '✍️', 'f4', '译'], ['shadow', '🗣️', 'f5', '影'], ['sing', '🎵', 'f6', '歌'], ['class', '👩‍🏫', 'f7', '师'], ['words', isZh() ? '字' : 'Aa', 'f8', '词']]
      .map(([k, g, f, h]) => `<a class="feat" href="#${k}"><span class="fg"><span class="fe">${g}</span><span class="fh han" aria-hidden="true">${h}</span></span><h3>${t(k)}</h3><p>${t(f)}</p><span class="go">${t('open')} ›</span></a>`).join('')}</div>
  </div></section>
  <section class="tile light"><div class="wrap">
    <div class="head"><div><span class="eyebrow">${t('stepE')}</span><h2>${t('stepT')}</h2></div></div>
    <div class="steps">${['s1', 's2', 's3', 's4'].map((k, i) => `<div class="step"><span class="sn">${i + 1}</span><h3>${t(k + 'T')}</h3><p>${t(k + 'P')}</p></div>`).join('')}</div>
  </div></section>
  <section class="tile dark">${SV_CRANES}<div class="wrap">
    <div class="head"><div><h2>${t('bridgeT')}</h2><p class="lead" style="margin-top:12px">${t('bridgeP')}</p></div></div>
    <div class="bridge">${hvPairs.map(x => `<div><span class="han">${esc(x.zh)}</span><span class="hv">${esc(x.hv)}</span><span class="m">${esc(x.py)} · ${esc(S.ui === 'en' ? x.en : x.vi)}</span></div>`).join('')}</div>
    <h3 style="margin:48px 0 16px">${t('ffT')}</h3>
    <div class="bridge">${FALSE_FRIENDS.slice(0, 4).map(f => `<div><span class="han">${esc(f.zh)}</span><span class="m">${esc(f.py)} · ${t('hv')}: ${esc(f.hv)}</span><span class="m">${t('ffLooks')}: ${esc(f.trap)}</span><span style="color:#fff">${t('ffReal')}: ${esc(f.real)}</span></div>`).join('')}</div>
  </div></section>
  <section class="tile parch"><div class="wrap">
    <div class="head"><div><h2>${t('hot')}</h2><p class="lead" style="margin-top:10px">${t('hotP')}</p></div><button class="btn soft sm" id="hotMore">${t('hotMore')}</button></div>
    <div class="hot" id="hotG"></div>
  </div></section>
  ${isZh() ? `<section class="tile light"><div class="wrap">
    <div class="head"><div><h2>${t('etyT')}</h2><p class="lead" style="margin-top:10px">${t('etyP')}</p></div><button class="btn soft sm" id="etyMore">${t('hotMore')}</button></div>
    <div class="ety-row big" id="etyG"></div>
  </div></section>` : ''}
  <section class="tile parch"><div class="wrap teach">
    <div><span class="eyebrow">${t('teachE')}</span><h2>${t('teachT')}</h2><p class="lead" style="margin-top:12px">${t('teachP')}</p><div class="cta" style="margin-top:24px"><a class="btn" href="#class">${t('teachCta')}</a></div></div>
    <ul class="tlist">${['t1', 't2', 't3', 't4'].map(k => `<li>${t(k)}</li>`).join('')}</ul>
  </div></section>
  <section class="tile light"><div class="wrap">
    <div class="head"><h2>${t('faqT')}</h2></div>
    <div class="faq">${['q1', 'q2', 'q3', 'q4', 'q5'].map(k => `<details><summary>${t(k)}</summary><p>${t(k + 'a')}</p></details>`).join('')}</div>
  </div></section>
  <section class="tile light"><div class="wrap endcta"><p class="sv-deco sv-couplet l han" aria-hidden="true">学海无涯苦作舟</p><img class="old-only" src="logo.svg?v=1" alt="" width="200" height="96"><img class="sv-only" src="logo-sv-dark.svg?v=2" alt="" width="200" height="91" style="justify-self:center"><p class="sv-deco sv-motto han" lang="zh">千里之行，始于足下</p><h2>${t('endT')}</h2><div class="cta"><a class="btn" href="#lessons">${t('startCourse')}</a><a class="btn ghost" href="#translate">${t('translate')}</a></div><p class="sv-deco sv-couplet r han" aria-hidden="true">书山有路勤为径</p></div></section>`;
  /* mỗi phiên làm việc một bộ mới; bấm "Đổi bộ khác" để xem tiếp */
  const sess = k => { try { let v = sessionStorage.getItem(k); if (v == null) { v = String(Math.random() * 1e9 | 0); sessionStorage.setItem(k, v); } return +v; } catch { return Date.now(); } };
  const seeded = (arr, seed) => { let x = seed || 1; const r = () => (x = (x * 16807) % 2147483647) / 2147483647; const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const HOT = isZh() ? (window.SLANG_ZH || []) : (window.SLANG_VI || []); let hotPage = 0; const hotOrder = seeded(HOT, sess('cq-hot'));
  const drawHot = () => { const n = 6, L = hotOrder.slice(hotPage * n % HOT.length).concat(hotOrder).slice(0, n);
    $('#hotG').innerHTML = L.map(x => isZh()
      ? `<article class="hotc" style="--h:${x[6]}"><div class="hot-art" aria-hidden="true">${x[5]}</div><div class="hot-b"><button class="hot-w han" data-say="${esc(x[0])}" data-lang="zh-CN">${esc(x[0])}</button><span class="hot-r">${esc(x[1])}</span><p class="hot-m">${esc(S.ui === 'zh' ? x[1] : x[2])}</p><button class="hot-ex" data-say="${esc(x[3])}" data-lang="zh-CN"><span class="han">${esc(x[3])}</span><small>${esc(x[4])}</small></button></div></article>`
      : `<article class="hotc" style="--h:${x[6]}"><div class="hot-art" aria-hidden="true">${x[5]}</div><div class="hot-b"><button class="hot-w" data-say="${esc(x[0])}" data-lang="vi-VN">${esc(x[0])}</button><span class="hot-r">${esc(x[1])}</span><p class="hot-m han">${esc(x[2])}</p><button class="hot-ex" data-say="${esc(x[3])}" data-lang="vi-VN"><span>${esc(x[3])}</span><small class="han">${esc(x[4])}</small></button></div></article>`).join('');
    $$('#hotG [data-say]').forEach(b => b.onclick = () => speak(b.dataset.say, { lang: b.dataset.lang })); };
  drawHot(); $('#hotMore').onclick = () => { hotPage++; drawHot(); };
  if (isZh()) { const ET = seeded(Object.keys(window.ETYMO || {}), sess('cq-ety')); let ep = 0;
    const drawEty = () => { $('#etyG').innerHTML = ET.slice(ep * 4 % ET.length).concat(ET).slice(0, 4).map(etyCard).join(''); };
    drawEty(); $('#etyMore').onclick = () => { ep++; drawEty(); }; }
  const play = r => { speak(wText(w), { rate: r }); mouthless(); };
  const mouthless = () => {};
  $('#wotdP').onclick = () => play(S.rate); $('#wotdSl').onclick = () => play(.6); $('#wotdA').onclick = () => addCard(w);
  $$('[data-say]', main).forEach(b => b.onclick = () => speak(b.dataset.say, { lang: b.dataset.lang }));
  $$('[data-flash]', main).forEach(fl => fl.onclick = () => { pendingEx = 'flash'; if (S.seen.mini) LP = dueWords(VV()).slice(0, 10); });
  $('#tMini')?.addEventListener('change', e => { S.seen.mini = e.target.checked; save(); render(); });
  if (isZh()) {
    const host = $('#wotdS'); const chars = [...w.zh]; let i = 0, alive = true; cleanup.push(() => alive = false);
    const size = host.clientWidth || 280;
    const loop = () => { if (!alive) return; host.innerHTML = ''; const wr = HW(host, chars[i % chars.length], writerOpts({ width: size, height: size })); wr.animateCharacter({ onComplete: () => setTimeout(() => { i++; loop(); }, 1400) }); };
    loop();
  }
}

function soundCard(label, sub, attrs) { return `<button class="snd" ${attrs}><b>${label}</b><small>${esc(sub)}</small></button>`; }
const ZH_CHAR = { b: '波', p: '坡', m: '摸', f: '佛', d: '得', t: '特', n: '呢', l: '了', g: '哥', k: '科', h: '喝', j: '鸡', q: '七', x: '西', zh: '知', ch: '吃', sh: '师', r: '日', z: '资', c: '词', s: '思',
  a: '啊', o: '喔', e: '鹅', i: '衣', u: '乌', 'ü': '鱼', ai: '爱', ei: '黑', ao: '奥', ou: '欧', an: '安', en: '恩', ang: '昂', eng: '灯', ong: '东', ia: '鸭', ie: '耶', iao: '腰', iu: '优', ian: '烟', in: '因', iang: '羊', ing: '英', iong: '用', ua: '蛙', uo: '我', uai: '外', ui: '为', uan: '弯', un: '温', uang: '王', 'üe': '月', 'üan': '元', 'ün': '云', er: '儿' };


/* ---------- Bài giảng bộ vị (tư liệu của cô Hường · HuongHSK, dùng với sự đồng ý của cô) ---------- */
const LECTURES = [
  { f: 'buoi2', n: 'Buổi 2', t: 'Thanh mẫu 声母', d: '21 âm đầu ở 6 vị trí trong miệng · video bộ vị từng âm · thí nghiệm tờ giấy (bật hơi) · 10 bộ thủ nghe là hiểu · vè 四是四', k: 26 },
  { f: 'buoi3', n: 'Buổi 3', t: 'Vận mẫu 韵母', d: 'Vận mẫu đơn, kép, mũi · e, ü, er · vần ẩn iu / ui / un · cặp -n / -ng · 10 địa danh Việt Nam · hội thoại 你是哪里人？', k: 30 },
];
function lectureHTML() {
  return `<p class="lec-intro">Hai buổi phát âm có hình động mặt cắt miệng cho từng âm và giọng đọc mẫu. Bấm <b>▶</b> hoặc phím → để đi từng bước, bấm vào chữ hay hình bất kỳ để nghe lại.</p>
  <div class="lec-list">${LECTURES.map(L => `<article class="card lec" data-f="${L.f}">
    <div class="lec-frame"><button class="lec-cover" aria-label="Mở ${L.n}"><img src="bai-giang/mouth.jpg" alt="" loading="lazy"><span class="lec-play">${ICON.play}</span></button></div>
    <div class="lec-meta"><div><small>${L.n} · ${L.k} slide</small><h3>${L.t}</h3><p>${L.d}</p></div>
    <a class="btn ghost lec-full" href="bai-giang/${L.f}.html" target="_blank" rel="noopener">Mở toàn màn hình</a></div></article>`).join('')}</div>
  <p class="lec-src">Nguồn: cô Hường · HuongHSK</p>`;
}
function wireLecture(body) {
  $$('.lec', body).forEach(c => { const b = $('.lec-cover', c); b.onclick = () => { b.parentNode.innerHTML = `<iframe src="bai-giang/${c.dataset.f}.html" title="Bài giảng ${c.dataset.f}" allow="autoplay; fullscreen" allowfullscreen></iframe>`; addXP && addXP(2); }; });
}
let boviIdx = null;
const BOVI_ALIAS = { 'ü': 'v', 'üe': 've', 'ün': 'vn', 'üan': 'van' };
const boviKey = async key => {
  if (!key || !key.startsWith('zh-')) return null;
  boviIdx ??= fetch('bai-giang/v/index.json').then(r => r.ok ? r.json() : []).catch(() => []);
  const k = key.slice(3); const kk = BOVI_ALIAS[k] || k; return (await boviIdx).includes(kk) ? kk : null;
};
function boviAnim(el) {
  let raf = 0, au = null, t0 = 0, k = null;
  const frame = f => { const c = f % 8, r = Math.floor(f / 8) % 4; el.style.backgroundPosition = `${c * 100 / 7}% ${r * 100 / 3}%`; };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; if (au) { au.pause(); au = null; } };
  return {
    stop,
    play(key, rate = 1) {
      stop(); if (k !== key) { el.style.backgroundImage = `url(bai-giang/v/${key}.jpg)`; k = key; }
      au = new Audio(`bai-giang/v/${key}.mp3`); au.playbackRate = rate; au.play().catch(() => {});
      t0 = performance.now(); const fps = 12.5 * rate;
      const step = now => { const f = Math.floor((now - t0) / 1000 * fps); if (f >= 32) { frame(0); raf = 0; return; } frame(f); raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }
  };
}

function vSounds(main) {
  const zh = isZh();
  const tabs = zh ? ['lecture', 'initials', 'finals', 'tones', 'tips'] : ['alphabet', 'clusters', 'tones', 'tips'];
  let tab = S.seen.soundTab && tabs.includes(S.seen.soundTab) ? S.seen.soundTab : tabs[0];
  main.innerHTML = `<div class="page wrap">
    <div class="page-head"><h1>${t('sounds')}</h1><p>${t(zh ? 'soundsZhP' : 'soundsViP')}</p></div>
    ${zh ? `<a class="pyt-link" href="#amtiet"><b>Bảng 408 âm tiết đầy đủ</b><span>Thanh mẫu × vận mẫu, bấm ô nào nghe ô đó với cả 4 thanh</span></a>` : ''}
    <div class="tabs" id="stabs">${tabs.map(k => `<button data-t="${k}" aria-pressed="${k === tab}">${t(k)}</button>`).join('')}</div>
    <div class="split"><div id="sbody"></div>
      <aside class="sticky"><div class="card viewer">
        <div class="now"><div><b id="nowL">${zh ? 'b' : 'A'}</b><span id="nowS"></span></div><div class="ctrl"><button class="icon-btn play" id="vPlay" aria-label="${t('listen')}">${ICON.play}</button><button class="icon-btn" id="vSlow" aria-label="${t('slow')}">${ICON.slow}</button></div></div>
        <figure class="bovi" id="bovi" hidden><div class="spr" id="boviS"></div><figcaption>Bộ vị phát âm</figcaption></figure>
        <div class="mouths" id="mouths"></div>
        <figure class="real" id="real" hidden><video id="realV" playsinline preload="metadata"></video><figcaption>${t('real')}</figcaption></figure>
        <p class="hint" id="vHint"></p>
        <label class="chk"><input type="checkbox" id="lblT"> ${t('showLabels')}</label>
      </div></aside>
    </div></div>`;
  const m = mouth($('#mouths'), { labels: S.seen.labels }); let cur = null;
  $('#lblT').checked = !!S.seen.labels; $('#lblT').onchange = e => { S.seen.labels = e.target.checked; save(); m.labels(e.target.checked); };
  const select = (label, sub, text, seq, hint, lang) => {
    cur = { text, seq, lang, key: (lang.startsWith('zh') ? 'zh-' : 'vi-') + label.toLowerCase() };
    if (seq.some(x => ['m', 'n', 'ng'].includes(x))) hint += ' ' + t('nasalHint');
    m.set(seq[0]); $('#nowL').textContent = label; $('#nowS').textContent = sub; $('#vHint').textContent = hint;
    play(S.rate);
  };
  const bovi = boviAnim($('#boviS'));
  const play = async r => {
    if (!cur) return;
    const bk = zh && await boviKey(cur.key);
    if (bk) { $('#bovi').hidden = false; $('#real').hidden = true; bovi.play(bk, r); m.say(cur.seq, 300 / r); return; }
    $('#bovi').hidden = true; bovi.stop();
    const v = $('#realV'); const src = await realVideo(cur.key);
    if (src) { $('#real').hidden = false; if (v.getAttribute('src') !== src) v.src = src; v.playbackRate = r; v.currentTime = 0; v.play().catch(() => {}); m.say(cur.seq, 300 / r); return; }
    $('#real').hidden = true; speak(cur.text, { rate: r, lang: cur.lang, mouth: m, seq: cur.seq, syl: [cur.seq] });
  };
  $('#vPlay').onclick = () => play(S.rate); $('#vSlow').onclick = () => play(.6);
  const body = $('#sbody');
  const paint = () => {
    S.seen.soundTab = tab; save();
    $$('#stabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tab));
    body.closest('.split').classList.toggle('lec-on', tab === 'lecture');
    if (tab === 'lecture') { body.innerHTML = lectureHTML(); return wireLecture(body); }
    if (tab === 'initials') body.innerHTML = INITIALS.map(g => `<p class="group-t">${esc(S.ui === 'vi' ? g.g : g.ge)} · ${tt('shapeHint', g.shape === 'lips' ? 'lips' : g.shape)}</p><div class="sounds">${g.items.map(([l, ex, d]) => soundCard(l, `${ex} · ${S.ui === 'vi' ? d : ''}`.replace(/ · $/, ''), `data-k="${l}" data-ex="${ex}" data-sh="${l === 'f' ? 'f' : g.shape}"`)).join('')}</div>`).join('');
    if (tab === 'finals') body.innerHTML = `<div class="sounds">${FINALS.map(([l, ex, sh]) => soundCard(l, ex, `data-k="${l}" data-ex="${ex}" data-sh="${sh}"`)).join('')}</div>`;
    if (tab === 'alphabet') body.innerHTML = `<div class="sounds">${VI_ALPHA.map(([l, name, ex, zhm, sh]) => soundCard(l, name, `data-k="${l}" data-name="${name}" data-sh="${sh}"`)).join('')}</div>`;
    if (tab === 'clusters') body.innerHTML = `<div class="sounds">${VI_CLUSTERS.map(([l, ex, zhm]) => soundCard(l, `${ex} · ${zhm}`, `data-k="${l}" data-ex="${ex}" data-zh="${zhm}" data-sh="${(VI_INIT.find(([p]) => p === l) || [, 'mid'])[1]}"`)).join('')}</div>`;
    if (tab === 'tones') paintTones();
    if (tab === 'tips') body.innerHTML = `<div class="tips">${(zh ? TIPS_ZH : TIPS_VI).map(([h, a, b]) => `<div><b>${esc(h)}</b><p>${esc(zh ? (S.ui === 'en' && b ? b : a) : (S.ui === 'en' ? b : a))}</p></div>`).join('')}</div>`;
    $$('.snd', body).forEach(b => b.onclick = () => {
      $$('.snd', body).forEach(x => x.setAttribute('aria-pressed', x === b));
      const k = b.dataset.k, sh = b.dataset.sh;
      if (zh) {
        const ch = ZH_CHAR[k] || b.dataset.ex; const seq = tab === 'initials' ? [sh, ...zhShapes(b.dataset.ex).slice(1)] : zhShapes(b.dataset.ex);
        select(k, `${b.dataset.ex} · ${ch}`, ch, seq, tt('shapeHint', sh), 'zh-CN');
      } else {
        /* chữ cái: chỉ đọc tên chữ (bờ, cờ…), không đọc kèm từ ví dụ */
        if (b.dataset.name) select(k, b.dataset.name, b.dataset.name, [sh, ...viShapes(b.dataset.name)], tt('shapeHint', sh), 'vi-VN');
        else select(k, `${b.dataset.ex} · ${b.dataset.zh}`, b.dataset.ex, [sh, ...viShapes(b.dataset.ex)], tt('shapeHint', sh), 'vi-VN');
      }
    });
    const firstSnd = $('.snd', body); if (firstSnd && !cur) { firstSnd.setAttribute('aria-pressed', true); const k = firstSnd.dataset.k; $('#nowL').textContent = k; $('#vHint').textContent = tt('shapeHint', firstSnd.dataset.sh); cur = zh ? { text: ZH_CHAR[k] || firstSnd.dataset.ex, seq: [firstSnd.dataset.sh, ...zhShapes(firstSnd.dataset.ex).slice(1)], lang: 'zh-CN' } : (firstSnd.dataset.name ? { text: firstSnd.dataset.name, seq: [firstSnd.dataset.sh, ...viShapes(firstSnd.dataset.name)], lang: 'vi-VN' } : { text: firstSnd.dataset.ex, seq: [firstSnd.dataset.sh, ...viShapes(firstSnd.dataset.ex)], lang: 'vi-VN' }); m.set(firstSnd.dataset.sh); }
  };
  function paintTones() {
    const set = zh ? TONES_ZH : TONES_VI;
    body.innerHTML = `<div class="tones">${set.map(o => `<button class="tone" data-n="${o.n}"><svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="${o.pts.map((p, i) => (i ? 'L' : 'M') + (8 + p[0] * 84) + ' ' + (54 - p[1] * 48)).join(' ')}" fill="none" class="c${zh ? o.n : [0, 0, 4, 1, 3, 2, 6][o.n]}" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><b class="${zh ? '' : 'c' + [0, 0, 4, 1, 3, 2, 6][o.n]}">${zh ? `<span class="han c${o.n}">${o.ex[0]}</span>` : esc(o.ex[0])}</b><span>${esc(o.ex[1])} · ${esc(S.ui === 'vi' || zh ? o.ex[2] : o.ex[2])}</span><small>${esc(o.name)}</small></button>`).join('')}</div>
      <div class="card" style="margin-top:20px"><h3>${t('recTone')}</h3><p class="muted" style="font-size:15px;margin:6px 0 14px">${t('recHint')}</p>
      <canvas class="pitch" id="pitch"></canvas><div class="ctrl" style="margin-top:12px"><button class="btn" id="recBtn">${ICON.mic} ${t('record')}</button><span class="muted" id="recInfo"></span></div></div>`;
    let target = set[0];
    const cv = $('#pitch'); const drawP = (vals = []) => {
      const W = cv.clientWidth, H = cv.clientHeight, dpr = devicePixelRatio || 1; cv.width = W * dpr; cv.height = H * dpr; const c = cv.getContext('2d'); c.scale(dpr, dpr);
      c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = 'rgba(134,134,139,.5)'; c.beginPath();
      target.pts.forEach((p, i) => { const x = 20 + p[0] * (W - 40), y = H - 18 - p[1] * (H - 36); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke();
      const v = vals.filter(Boolean); if (v.length > 3) { const lo = Math.min(...v), hi = Math.max(...v), span = Math.max(hi - lo, 40); c.strokeStyle = getComputedStyle(document.body).getPropertyValue('--blue') || '#0066cc'; c.lineWidth = 4; c.beginPath(); let started = false; vals.forEach((f, i) => { if (!f) { started = false; return; } const x = 20 + i / (vals.length - 1) * (W - 40), y = H - 18 - (f - lo) / span * (H - 36); started ? c.lineTo(x, y) : c.moveTo(x, y); started = true; }); c.stroke(); }
    };
    const ro = new ResizeObserver(() => drawP()); ro.observe(cv); cleanup.push(() => ro.disconnect());
    $$('.tone', body).forEach(b => b.onclick = () => { target = set.find(o => o.n == b.dataset.n); drawP(); const txt = zh ? target.ex[0] : target.ex[0]; speak(txt, { lang: zh ? 'zh-CN' : 'vi-VN', mouth: m, seq: zh ? zhShapes(target.ex[1]) : viShapes(target.ex[0]) }); $('#nowL').textContent = target.ex[1]; $('#nowS').textContent = target.name; $('#vHint').textContent = target.name; cur = { text: txt, seq: zh ? zhShapes(target.ex[1]) : viShapes(target.ex[0]), lang: zh ? 'zh-CN' : 'vi-VN' }; });
    $('#recBtn').onclick = async () => {
      const info = $('#recInfo');
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const ac = new AudioContext(); const src = ac.createMediaStreamSource(stream); const an = ac.createAnalyser(); an.fftSize = 2048; src.connect(an);
        const buf = new Float32Array(an.fftSize); const vals = []; const t0 = performance.now(); info.textContent = t('listening');
        const tick = () => {
          an.getFloatTimeDomainData(buf); vals.push(pitchOf(buf, ac.sampleRate)); drawP(vals);
          if (performance.now() - t0 < 2000) requestAnimationFrame(tick); else { stream.getTracks().forEach(x => x.stop()); ac.close(); info.textContent = ''; while (vals.length && !vals[0]) vals.shift(); while (vals.length && !vals[vals.length - 1]) vals.pop(); drawP(vals); addXP(5); }
        }; tick();
      } catch { toast(t('noMic')); }
    };
  }
  $('#stabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; tab = b.dataset.t; cur = null; paint(); };
  paint();
}
function pitchOf(buf, sr) {
  let rms = 0; for (const v of buf) rms += v * v; rms = Math.sqrt(rms / buf.length); if (rms < .015) return 0;
  const n = buf.length; let best = 0, bestC = 0; const minL = Math.floor(sr / 450), maxL = Math.floor(sr / 70);
  for (let lag = minL; lag <= maxL; lag++) { let c = 0; for (let i = 0; i < n - lag; i++) c += buf[i] * buf[i + lag]; if (c > bestC) { bestC = c; best = lag; } }
  return best ? sr / best : 0;
}

function vWords(main) {
  let topic = 'all', q = pendingQuery; pendingQuery = '';
  const topics = [...new Set(VV().map(w => w.topic))];
  main.innerHTML = `<div class="page wrap">
    <div class="page-head"><h1>${t('words')}</h1></div>
    <div class="filters"><input class="search" type="search" id="wq" placeholder="${t('search')}" aria-label="${t('search')}" value="${esc(q)}">
      <div class="chips" id="lvChips">${['all', '1', '2', '3', ...(S.mode === 'zh' ? ['4'] : [])].map(l => `<button data-l="${l}" aria-pressed="${S.lv == l}">${l === 'all' ? t('all') : t('level') + ' ' + l}</button>`).join('')}</div></div>
    <div class="chips" id="tpChips" style="margin-bottom:24px"><button data-t="all" aria-pressed="true">${t('all')}</button>${topics.map(k => `<button data-t="${k}" aria-pressed="false">${tt('topic', k)}</button>`).join('')}</div>
    <div class="words" id="wgrid"></div></div>`;
  const grid = $('#wgrid');
  const paint = () => {
    const rq = q.match(/^(bộ|部|rad):\s*(.+)$/i)?.[2]?.trim();
    const qq = rq ? '' : strip(q.toLowerCase());
    const list = (rq ? V : levelPool()).filter(w => (topic === 'all' || w.topic === topic) && (!rq || [...w.zh].some(c => window.CHAR_INFO?.[c]?.[0] === rq)) && (!qq || [w.zh, strip(w.py.toLowerCase()), strip(w.vi.toLowerCase()), w.en.toLowerCase(), strip((w.hv || '').toLowerCase())].some(s => s.includes(qq))));
    grid.innerHTML = list.length ? list.map(w => `<button class="word" data-id="${esc(w.id)}"><span class="w ${isZh() ? '' : 'vi'}">${big(w)}</span><span class="r">${reading(w)}</span><span class="m">${esc(gloss(w))}</span>${showEn() ? `<span class="en">${esc(w.en)}</span>` : ''}${w.hv && (isZh() || strip(w.hv.toLowerCase()) === strip(w.vi.split(',')[0].toLowerCase())) ? `<span class="hv">${t('hv')}${isZh() ? ' · ' + esc(w.hv) : ''}</span>` : ''}${(S.srs[w.id]?.b || 0) >= 2 ? '<span class="known" aria-label="learned"></span>' : ''}</button>`).join('') : `<div class="empty">${t('noWords')}</div>`;
  };
  $('#wq').oninput = e => { q = e.target.value; paint(); };
  $('#lvChips').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.lv = b.dataset.l; save(); $$('#lvChips button').forEach(x => x.setAttribute('aria-pressed', x === b)); paint(); };
  $('#tpChips').onclick = e => { const b = e.target.closest('button'); if (!b) return; topic = b.dataset.t; $$('#tpChips button').forEach(x => x.setAttribute('aria-pressed', x === b)); paint(); };
  grid.onclick = e => { const b = e.target.closest('.word'); if (b) openWord(V.find(w => w.id === b.dataset.id)); };
  paint();
}

function sheet(html, onClose) {
  const bg = document.createElement('div'); bg.className = 'sheet-bg';
  bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><button class="icon-btn x" aria-label="Close">${ICON.x}</button>${html}</div>`;
  document.body.append(bg); requestAnimationFrame(() => bg.classList.add('on'));
  const prev = document.activeElement;
  const close = () => { bg.classList.remove('on'); stopSpeak(); onClose?.(); setTimeout(() => bg.remove(), 220); removeEventListener('keydown', key); prev?.focus?.(); };
  const key = e => { if (e.key === 'Escape') close(); };
  addEventListener('keydown', key);
  bg.addEventListener('click', e => { if (e.target === bg || e.target.closest('.x')) close(); });
  setTimeout(() => $('.x', bg).focus(), 30);
  cleanup.push(close);
  bg.close = close;
  return bg;
}
const IDC = { '⿰': ['trái + phải', '左右', 'left + right'], '⿱': ['trên + dưới', '上下', 'top + bottom'], '⿲': ['trái + giữa + phải', '左中右', 'left + middle + right'], '⿳': ['trên + giữa + dưới', '上中下', 'top + middle + bottom'], '⿴': ['bao quanh', '全包围', 'surround'], '⿵': ['bao từ trên', '上三包', 'surround from above'], '⿶': ['bao từ dưới', '下三包', 'surround from below'], '⿷': ['bao từ trái', '左三包', 'surround from left'], '⿸': ['bao trên-trái', '左上包', 'top-left'], '⿹': ['bao trên-phải', '右上包', 'top-right'], '⿺': ['bao dưới-trái', '左下包', 'bottom-left'], '⿻': ['chồng lên nhau', '镶嵌', 'overlaid'] };
function structText(dec) {
  if (!dec || dec === '？') return '—';
  const top = IDC[dec[0]]; const parts = [...dec].filter(c => !IDC[c] && c !== '？');
  return (top ? esc(top[UI()]) + ': ' : '') + `<span class="han">${parts.map(esc).join(' + ') || '—'}</span>`;
}
function radHTML(zh) {
  const cs = [...new Set([...zh].filter(c => window.CHAR_INFO?.[c]))];
  if (!cs.length) return '';
  return `<div class="rads"><b class="rads-t">${t('radicals')}</b>${cs.map(c => { const [r, dec, ety] = CHAR_INFO[c]; const n = RADICAL_NAMES[r] || {}; return `<div class="rad"><span class="han rc">${esc(c)}</span><div><button class="rbtn" data-rad="${esc(r)}"><span class="han">${esc(r)}</span> ${t('radical')} ${esc(S.ui === 'zh' ? (n.zh || r + '部') : n.hv || r)}${S.ui === 'zh' ? '' : ` · ${esc(n.m || '')}`}</button><div class="muted rd2">${t('structure')}: ${structText(dec)}${ety && S.ui === 'en' ? ' · ' + esc(ety) : ''}</div></div></div>`; }).join('')}</div>`;
}
/* chữ Hán kể chuyện */
const ETYK = { p: ['Tượng hình', '象形', 'Pictograph'], i: ['Hội ý', '会意', 'Compound ideograph'], s: ['Hình thanh', '形声', 'Phono-semantic'], z: ['Chỉ sự', '指事', 'Indicative'] };
const etyCard = c => { const e = window.ETYMO?.[c]; if (!e) return ''; const L = ETYK[e.k];
  const pic = e.d ? `<div class="ety-pic"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${e.d}" pathLength="1"/></svg><i>→</i><span class="ety-ch han">${esc(c)}</span></div>`
    : `<div class="ety-eq han">${e.parts.map(x => `<span>${esc(x)}</span>`).join('<i>+</i>')}<i>=</i><b>${esc(c)}</b></div>`;
  return `<div class="ety"><span class="ety-k">${esc(L[UI()] || L[0])}${S.ui === 'zh' ? '' : ' · ' + L[1]}</span>${pic}<p>${esc(S.ui === 'zh' ? e.zh : e.vi)}</p></div>`; };
function etyHTML(zh) { const cs = [...new Set([...zh])].filter(c => window.ETYMO?.[c]); return cs.length ? `<div class="etys"><b class="rads-t">${t('etyT')}</b><div class="ety-row">${cs.map(etyCard).join('')}</div></div>` : ''; }
let pendingQuery = '';
function openWord(w) {
  const ex = SENTENCES.find(s => s[0].includes(w.zh) && (isZh() || s[2].toLowerCase().includes(w.vi.split(',')[0].toLowerCase()))) || SENTENCES.find(s => s[0].includes(w.zh));
  const bg = sheet(`<div class="detail">
    <div><div class="stroke" id="dS"></div><div class="chars">${[...w.zh].map((c, i) => `<button class="btn soft sm han" data-c="${i}">${esc(c)}</button>`).join('')}</div>
      <div class="ctrl" style="margin-top:10px"><button class="btn soft sm" id="dAnim">${t('strokes')}</button><button class="btn soft sm" id="dQuiz">${ICON.pen.replace('<svg', '<svg width="16" height="16"')} ${t('writeIt')}</button></div></div>
    <div>
      <h2 class="${isZh() ? 'han' : ''}">${isZh() ? ruby(w.zh) : colorVi(w.vi)}</h2>
      <dl>
        <dt>${t('reading')}</dt><dd>${isZh() ? colorPy(w.zh) : `<span class="han">${esc(w.zh)}</span> · ${esc(w.py)}`}</dd>
        <dt>${t('meaning')}</dt><dd>${esc(isZh() ? (S.ui === 'en' ? w.en : w.vi) : (S.ui === 'en' ? w.en : w.zh + ' · ' + w.vi))}</dd>
        ${showEn() ? `<dt>English</dt><dd>${esc(w.en)}</dd>` : ''}
        ${w.hv ? `<dt>${t('hv')}</dt><dd>${esc(w.hv)}</dd>` : ''}
        ${ex ? `<dt>${t('example')}</dt><dd><button class="btn soft sm" id="dEx" style="text-align:left;height:auto;padding:8px 14px;white-space:normal">${isZh() ? `<span class="han">${esc(ex[0])}</span>` : esc(ex[2])}</button><div class="muted" style="font-size:14px;margin-top:6px">${esc(isZh() ? ex[1] + ' · ' + (S.ui === 'en' ? ex[3] : ex[2]) : ex[0] + ' · ' + ex[1])}</div></dd>` : ''}
      </dl>
      ${etyHTML(w.zh)}${radHTML(w.zh)}
      <div class="mouths" id="dM"></div>
      <div class="ctrl" style="margin-top:14px"><button class="icon-btn play" id="dP" aria-label="${t('listen')}">${ICON.play}</button><button class="icon-btn" id="dSl" aria-label="${t('slow')}">${ICON.slow}</button><button class="btn" id="dAdd">${t('addCard')}</button><button class="btn soft" id="dCoach">${ICON.mic.replace('<svg', '<svg width="18" height="18"')} ${t('coachBtn')}</button></div>
    </div></div>`);
  const m = mouth($('#dM', bg)); const host = $('#dS', bg); let ci = 0, wr;
  const mk = () => { host.innerHTML = ''; const s = host.clientWidth || 240; wr = HW(host, [...w.zh][ci], writerOpts({ width: s, height: s })); };
  requestAnimationFrame(() => { mk(); wr.animateCharacter(); });
  $$('[data-c]', bg).forEach(b => b.onclick = () => { ci = +b.dataset.c; mk(); wr.animateCharacter(); });
  $('#dAnim', bg).onclick = () => { mk(); wr.animateCharacter(); };
  $('#dQuiz', bg).onclick = () => { mk(); wr.hideCharacter(); wr.quiz({ onComplete: () => { addXP(5); toast(t('right')); } }); };
  const say = r => speakMouth(wText(w), m, { rate: r, py: isZh() ? w.py.replace(/'/g, ' ') : undefined });
  $('#dCoach', bg).onclick = () => { bg.close(); setTimeout(() => openCoach(wText(w), gloss(w)), 240); };
  $('#dP', bg).onclick = () => say(S.rate); $('#dSl', bg).onclick = () => say(.6);
  $('#dAdd', bg).onclick = () => addCard(w);
  $$('[data-rad]', bg).forEach(b => b.onclick = () => { pendingQuery = 'bộ:' + b.dataset.rad; bg.close(); if (route() === 'words') render(); else location.hash = 'words'; });
  $('#dEx', bg)?.addEventListener('click', () => speak(isZh() ? ex[0] : ex[2]));
  setTimeout(() => say(S.rate), 250);
}

/* ---------- practice ---------- */
let pendingEx = null;
const EXS = () => [
  ['flash', 'exFlash', 'exFlashP'], ['match', 'exMatch', 'exMatchP'], ['listen', 'exListen', 'exListenP'],
  ['tone', isZh() ? 'exTone' : 'exToneV', isZh() ? 'exToneP' : 'exToneVP'], ['pic', 'exPic', 'exPicP'], ['cloze', 'exCloze', 'exClozeP'],
  ['order', 'exOrder', 'exOrderP'], ['error', 'exError', 'exErrorP'], ['write', isZh() ? 'exWrite' : 'exType', isZh() ? 'exWriteP' : 'exTypeP'],
  ['speed', 'exSpeed', 'exSpeedP'], ['speak', 'exSpeak', 'exSpeakP'],
];
function vPractice(main) {
  main.innerHTML = `<div class="page wrap" id="pr"></div>`;
  const root = $('#pr');
  const menu = () => {
    root.innerHTML = `<div class="page-head"><h1>${t('practice')}</h1><p>${t('practiceP')}</p></div>
      <div class="chips" id="plv" style="margin-bottom:24px">${['all', '1', '2', '3'].map(l => `<button data-l="${l}" aria-pressed="${S.lv == l}">${l === 'all' ? t('all') : t('level') + ' ' + l}</button>`).join('')}</div>
      <div class="ex-grid">${EXS().map(([id, n, p], i) => `<button class="ex" data-ex="${id}"><span class="n">${String(i + 1).padStart(2, '0')}${id === 'flash' ? ` · ${dueWords(levelPool()).length} ${t('fDue')}` : ''}</span><h3>${t(n)}</h3><p>${t(p)}</p></button>`).join('')}</div>`;
    $('#plv').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.lv = b.dataset.l; save(); menu(); };
    $$('.ex', root).forEach(b => b.onclick = () => run(b.dataset.ex));
  };
  const run = id => {
    const [, n] = EXS().find(x => x[0] === id);
    root.innerHTML = `<div class="runner"><div class="ctrl" style="justify-content:space-between"><button class="btn soft sm" id="rb">‹ ${t('back')}</button><b>${t(n)}</b><span class="muted" id="rc"></span></div><div class="bar"><i id="rbar" style="transform:scaleX(0)"></i></div><div id="rq"></div></div>`;
    $('#rb').onclick = () => { stopAll(); LP = LPH = null; menu(); };
    const ctx = { el: $('#rq'), count: $('#rc'), bar: $('#rbar'), menu, again: () => run(id) };
    (RUN[id] || RUN.listen)(ctx);
  };
  if (pendingEx) { const p = pendingEx; pendingEx = null; run(p); } else { LP = LPH = null; menu(); }
}
function finish(ctx, ok, total) {
  const xp = ok * 10; if (xp) addXP(xp);
  ctx.bar.style.transform = 'scaleX(1)';
  ctx.el.innerHTML = `<div class="q done"><div class="score">${ok}/${total}</div><p class="muted">${t('earned')} ${xp} XP</p><div class="ctrl"><button class="btn" id="dA">${t('again')}</button><button class="btn ghost" id="dB">${t('finish')}</button></div></div>`;
  $('#dA').onclick = ctx.again; $('#dB').onclick = ctx.menu;
}
/* generic multi-question runner */
function series(ctx, qs, total = qs.length) {
  let i = 0, ok = 0;
  const step = () => {
    if (i >= qs.length) return finish(ctx, ok, total);
    ctx.count.textContent = `${t('q')} ${i + 1}/${qs.length}`; ctx.bar.style.transform = `scaleX(${i / qs.length})`;
    qs[i](ctx.el, good => { if (good) ok++; i++; step(); });
  };
  step();
}
const optsHTML = (items, cls = '') => `<div class="opts">${items.map((o, i) => `<button class="opt ${cls}" data-i="${i}">${o}</button>`).join('')}</div>`;
function choiceQ(el, head, items, correct, done, after) {
  el.innerHTML = `<div class="q">${head}${optsHTML(items.map(x => x.html))}<div class="feedback" aria-live="polite"></div></div>`;
  let locked = false;
  $$('.opt', el).forEach(b => b.onclick = () => {
    if (locked) return; locked = true; const i = +b.dataset.i, good = i === correct;
    b.classList.add(good ? 'ok' : 'no'); $$('.opt', el)[correct].classList.add('ok');
    const fb = $('.feedback', el); fb.className = 'feedback ' + (good ? 'ok' : 'no'); fb.textContent = good ? t('right') : t('wrong') + ' ' + items[correct].plain;
    after?.(good);
    setTimeout(() => done(good), good ? 750 : 1700);
  });
  $('.opt', el)?.focus?.({ preventScroll: true });
}
const pool = (n = 8, f = () => true) => pick(levelPool().filter(f), n);
const distract = (w, k = 3, f = x => true) => pick(levelPool().filter(x => x.id !== w.id && wText(x) !== wText(w) && f(x)), k);
const wordOpt = w => ({ html: isZh() ? `<span class="han">${esc(w.zh)}</span><small>${esc(w.py)}</small>` : esc(w.vi), plain: wText(w) });
const glossOpt = w => ({ html: esc(gloss(w)), plain: gloss(w) });
const playBtn = id => `<div class="ctrl" style="justify-content:center"><button class="icon-btn play" id="${id}" aria-label="${t('listen')}">${ICON.play}</button><button class="icon-btn" id="${id}s" aria-label="${t('slow')}">${ICON.slow}</button></div>`;

const RUN = {
  flash(ctx) {
    let due = dueWords(levelPool());
    if (due.length < 10) due = due.concat(pick(levelPool().filter(w => !S.srs[w.id]), 10 - due.length));
    due = shuffle(due).slice(0, 15);
    if (!due.length) { ctx.el.innerHTML = `<div class="q"><p>${t('noDue')}</p></div>`; return; }
    let i = 0, ok = 0;
    const step = () => {
      if (i >= due.length) return finish(ctx, ok, due.length);
      const w = due[i]; ctx.count.textContent = `${i + 1}/${due.length}`; ctx.bar.style.transform = `scaleX(${i / due.length})`;
      ctx.el.innerHTML = `<div class="flash" id="fc" role="button" tabindex="0" aria-label="${t('tapFlip')}"><div class="in">
        <div class="face"><div class="q big ${isZh() ? 'han' : ''}" style="background:none;padding:0">${isZh() ? colorHan(w.zh) : colorVi(w.vi)}</div><span class="muted">${t('tapFlip')}</span></div>
        <div class="face back"><div style="font-size:30px;font-weight:600" class="${isZh() ? '' : 'han'}">${esc(gloss(w))}</div><div>${reading(w)}</div>${showEn() ? `<div class="muted">${esc(w.en)}</div>` : ''}${w.hv ? `<div class="muted">${t('hv')}: ${esc(w.hv)}</div>` : ''}</div>
      </div></div>
      <div class="srs"><button class="btn soft" data-g="0">${t('forgot')}</button><button class="btn" data-g="1">${t('good')}</button><button class="btn ghost" data-g="2">${t('easy')}</button></div>`;
      const fc = $('#fc'); const flip = () => { fc.classList.toggle('flip'); if (fc.classList.contains('flip')) speak(wText(w)); };
      fc.onclick = flip; fc.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
      $$('[data-g]', ctx.el).forEach(b => b.onclick = () => { const g = +b.dataset.g; grade(w, g); if (g) ok++; i++; step(); });
      speak(wText(w));
    };
    step();
  },
  match(ctx) {
    const rounds = 2; let r = 0, ok = 0, total = 0;
    const round = () => {
      if (r >= rounds) return finish(ctx, ok, total);
      const ws = pool(5); total += ws.length; ctx.count.textContent = `${r + 1}/${rounds}`; ctx.bar.style.transform = `scaleX(${r / rounds})`;
      const L1 = shuffle(ws), R1 = shuffle(ws);
      ctx.el.innerHTML = `<div class="q"><p class="prompt">${t('chooseMeaning')}</p><div class="match"><div class="col">${L1.map(w => `<button class="opt" data-id="${esc(w.id)}" data-s="l">${wordOpt(w).html}</button>`).join('')}</div><div class="col">${R1.map(w => `<button class="opt" data-id="${esc(w.id)}" data-s="r">${esc(gloss(w))}</button>`).join('')}</div></div><div class="feedback"></div></div>`;
      let sel = null, left = ws.length, miss = new Set();
      $$('.opt', ctx.el).forEach(b => b.onclick = () => {
        if (b.dataset.s === 'l') { speak(V.find(w => w.id === b.dataset.id) ? wText(V.find(w => w.id === b.dataset.id)) : ''); }
        if (!sel || sel.dataset.s === b.dataset.s) { sel?.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
        if (sel.dataset.id === b.dataset.id) { [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); setTimeout(() => x.classList.add('gone'), 250); }); if (!miss.has(b.dataset.id)) ok++; left--; sel = null; if (!left) { r++; setTimeout(round, 600); } }
        else { const a = sel; miss.add(a.dataset.id); miss.add(b.dataset.id); [a, b].forEach(x => x.classList.add('no')); setTimeout(() => [a, b].forEach(x => x.classList.remove('no', 'sel')), 500); sel = null; }
      });
    };
    round();
  },
  listen(ctx) {
    series(ctx, pool(8).map(w => (el, done) => {
      const ops = shuffle([w, ...distract(w)]);
      choiceQ(el, `<p class="prompt">${t('chooseWord')}</p>${playBtn('lp')}`, ops.map(wordOpt), ops.indexOf(w), done);
      const p = r => speak(wText(w), { rate: r }); $('#lp').onclick = () => p(S.rate); $('#lps').onclick = () => p(.6); setTimeout(() => p(S.rate), 200);
    }));
  },
  tone(ctx) {
    if (isZh()) {
      const chars = shuffle(levelPool().flatMap(w => pyAll(w.zh).filter(o => o.isZh && o.num >= 1 && o.num <= 4).map(o => ({ c: o.origin, p: o.pinyin, n: o.num })))).filter((x, i, a) => a.findIndex(y => y.c === x.c) === i).slice(0, 8);
      series(ctx, chars.map(x => (el, done) => {
        const items = TONES_ZH.slice(0, 4).map(o => ({ html: `<svg viewBox="0 0 100 60" width="64" height="32"><path d="${o.pts.map((p, i) => (i ? 'L' : 'M') + (8 + p[0] * 84) + ' ' + (54 - p[1] * 48)).join(' ')}" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" class="c${o.n}"/></svg><small>${esc(o.name.split('–')[0])}</small>`, plain: x.p }));
        choiceQ(el, `<p class="prompt">${t('whichTone')}</p><div class="big han">${esc(x.c)}</div>${playBtn('tp')}`, items, x.n - 1, done, () => { $('.big', el).innerHTML = `<ruby class="c${x.n}">${esc(x.c)}<rt>${esc(x.p)}</rt></ruby>`; });
        const p = r => speak(x.c, { rate: r }); $('#tp').onclick = () => p(S.rate); $('#tps').onclick = () => p(.6); setTimeout(() => p(S.rate), 200);
      }));
    } else {
      const marks = ['̀', '́', '̉', '̃', '̣', ''];
      const variants = word => { const base = word.normalize('NFD').replace(/[̣̀́̃̉]/g, ''); const syl = base.split(' '); const out = new Set([word.normalize('NFC')]); let guard = 0; while (out.size < 4 && guard++ < 40) { out.add(syl.map(s => { const m = s.match(/[aăâeêioôơuưy]/i); const at = m ? s.lastIndexOf(m[0]) : -1; return at < 0 ? s : s.slice(0, at + 1) + marks[Math.random() * 6 | 0] + s.slice(at + 1); }).join(' ').normalize('NFC')); } return [...out]; };
      const ws = pool(8, w => /[̣̀́̃̉]/.test(w.vi.normalize('NFD')) && !w.vi.includes(','));
      series(ctx, ws.map(w => (el, done) => {
        const opts = shuffle(variants(w.vi)); const ci = opts.indexOf(w.vi.normalize('NFC'));
        choiceQ(el, `<p class="prompt">${t('whichSpell')}</p><div class="big" style="font-size:44px">${esc(strip(w.vi))}</div><p class="han muted">${esc(w.zh)} · ${esc(w.py)}</p>${playBtn('tp')}`, opts.map(o => ({ html: colorVi(o), plain: o })), ci, done);
        const p = r => speak(w.vi, { rate: r }); $('#tp').onclick = () => p(S.rate); $('#tps').onclick = () => p(.6); setTimeout(() => p(S.rate), 200);
      }));
    }
  },
  pic(ctx) {
    series(ctx, pool(8, w => w.pic && !/[0-9]/.test(w.pic) && !/^[🇦-🇿]/u.test(w.pic)).map(w => (el, done) => {
      const ops = shuffle([w, ...distract(w, 3, x => !!x.pic)]);
      choiceQ(el, `<p class="prompt">${t('whatIs')}</p><div class="big pic" aria-hidden="true">${w.pic}</div>`, ops.map(wordOpt), ops.indexOf(w), done, () => speak(wText(w)));
    }));
  },
  cloze(ctx) {
    const items = [];
    for (const s of shuffle(SENTENCES)) {
      const txt = isZh() ? s[0] : s[2];
      const cands = levelPool().filter(w => isZh() ? (w.zh.length > 0 && txt.includes(w.zh)) : new RegExp('(^|\\s)' + w.vi.split(',')[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=$|[\\s,.?!])', 'i').test(txt)).filter(w => !w.vi.includes(','));
      if (!cands.length) continue; const w = cands.sort((a, b) => wText(b).length - wText(a).length)[0];
      items.push({ s, w, txt }); if (items.length >= 8) break;
    }
    series(ctx, items.map(({ s, w, txt }) => (el, done) => {
      const ops = shuffle([w, ...distract(w, 3, x => !x.vi.includes(','))]);
      const blank = txt.replace(isZh() ? w.zh : new RegExp(w.vi.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '＿＿');
      choiceQ(el, `<p class="prompt">${t('fill')}</p><div class="${isZh() ? 'han' : ''}" style="font-size:30px;line-height:1.5">${esc(blank)}</div><p class="muted">${esc(isZh() ? (S.ui === 'en' ? s[3] : s[2]) : s[0])}</p>`, ops.map(wordOpt), ops.indexOf(w), done, () => speak(txt));
    }));
  },
  order(ctx) {
    const tok = txt => {
      if (!isZh()) return txt.replace(/[.,?!]/g, '').split(/\s+/);
      const s = txt.replace(/[，。？！、]/g, ''); const out = []; let i = 0; const dict = V.map(w => w.zh).sort((a, b) => b.length - a.length);
      while (i < s.length) { const m = dict.find(d => s.startsWith(d, i)) || s[i]; out.push(m); i += m.length; } return out;
    };
    const ss = pick(SENTENCES, 6).filter(s => tok(isZh() ? s[0] : s[2]).length >= 3);
    series(ctx, ss.map(s => (el, done) => {
      const txt = isZh() ? s[0] : s[2]; const parts = tok(txt); let mix = shuffle(parts); if (mix.join() === parts.join()) mix = mix.reverse();
      const built = [];
      el.innerHTML = `<div class="q"><p class="prompt">${t('build')}</p><p style="font-size:19px">${esc(isZh() ? (S.ui === 'en' ? s[3] : s[2]) : s[0])}</p><div class="tokens answer" id="ans"></div><div class="tokens" id="bank">${mix.map((p, i) => `<button class="tok ${isZh() ? 'han' : ''}" data-i="${i}">${esc(p)}</button>`).join('')}</div><div class="feedback"></div><button class="btn" id="chk" disabled>${t('check')}</button></div>`;
      const ans = $('#ans', el), bank = $('#bank', el), chk = $('#chk', el);
      bank.onclick = e => { const b = e.target.closest('.tok'); if (!b) return; ans.append(b); built.push(b); chk.disabled = built.length !== parts.length; };
      ans.onclick = e => { const b = e.target.closest('.tok'); if (!b) return; bank.append(b); built.splice(built.indexOf(b), 1); chk.disabled = true; };
      chk.onclick = () => {
        const good = built.map(b => b.textContent).join(' ') === parts.join(' '); const fb = $('.feedback', el);
        fb.className = 'feedback ' + (good ? 'ok' : 'no'); fb.textContent = good ? t('right') : t('wrong') + ' ' + txt; chk.disabled = true; speak(txt);
        setTimeout(() => done(good), good ? 900 : 2200);
      };
    }));
  },
  error(ctx) {
    const set = shuffle(ERRORS.filter(e => e.t === S.mode));
    series(ctx, set.map(x => (el, done) => {
      el.innerHTML = `<div class="q"><p class="prompt">${t('findErr')}</p><div class="tokens">${x.wrong.map((w, i) => `<button class="tok ${isZh() ? 'han' : ''}" data-i="${i}">${esc(w)}</button>`).join('')}</div><div class="feedback"></div><div id="why" class="muted"></div></div>`;
      let locked = false;
      $$('.tok', el).forEach(b => b.onclick = () => {
        if (locked) return; locked = true; const good = +b.dataset.i === x.bad;
        b.classList.add(good ? 'ok' : 'no'); $$('.tok', el)[x.bad].classList.add('ok');
        const fb = $('.feedback', el); fb.className = 'feedback ' + (good ? 'ok' : 'no'); fb.textContent = (good ? t('right') + ' ' : '') + '→ ' + x.fix;
        $('#why', el).innerHTML = `${esc(S.ui === 'zh' && x.whyZh ? x.whyZh : x.why)}<div style="margin-top:16px"><button class="btn" id="nx">${t('next')}</button></div>`;
        speak(x.fix); $('#nx', el).onclick = () => done(good); $('#nx', el).focus();
      });
    }));
  },
  write(ctx) {
    if (isZh()) {
      const ws = pool(6, w => w.zh.length <= 2);
      series(ctx, ws.map(w => (el, done) => {
        el.innerHTML = `<div class="q"><p class="prompt">${t('writeChar')}</p><p style="font-size:24px;font-weight:600">${esc(gloss(w))}</p><p>${colorPy(w.zh)}</p><div class="chars ctrl" style="justify-content:center" id="wc"></div><div class="writer" id="wr"></div><div class="feedback"></div><div class="ctrl" style="justify-content:center"><button class="btn soft sm" id="hint">${t('strokes')}</button><button class="btn" id="nx" disabled>${t('next')}</button></div></div>`;
        const chars = [...w.zh]; let ci = 0, miss = 0, wr;
        const host = $('#wr', el);
        const start = () => {
          $('#wc', el).innerHTML = chars.map((c, i) => `<span class="btn soft sm han" style="pointer-events:none;${i < ci ? '' : 'opacity:.35'}">${i < ci ? esc(c) : '?'}</span>`).join('');
          host.innerHTML = ''; const s = host.clientWidth || 260;
          wr = HW(host, chars[ci], writerOpts({ width: s, height: s, showCharacter: false, showOutline: false, showHintAfterMisses: 2, highlightOnComplete: true }));
          wr.quiz({ onMistake: () => miss++, onComplete: () => { ci++; if (ci < chars.length) setTimeout(start, 500); else { const good = miss <= 3; const fb = $('.feedback', el); fb.className = 'feedback ' + (good ? 'ok' : 'no'); fb.textContent = good ? t('right') : '✓ ' + w.zh; speak(w.zh); $('#nx', el).disabled = false; $('#nx', el).onclick = () => done(good); $('#wc', el).innerHTML = `<span class="han" style="font-size:28px">${ruby(w.zh)}</span>`; } } });
        };
        requestAnimationFrame(start);
        $('#hint', el).onclick = () => { miss += 2; wr.animateCharacter({ onComplete: () => { wr.hideCharacter(); } }); };
      }));
    } else {
      const ws = pool(8, w => !w.vi.includes(','));
      series(ctx, ws.map(w => (el, done) => {
        el.innerHTML = `<div class="q"><p class="prompt">${t('typeWord')}</p><div class="big han" style="font-size:56px">${esc(w.zh)}</div><p class="muted">${esc(w.py)}${showEn() ? ' · ' + esc(w.en) : ''}</p>${playBtn('tp')}<input class="text-in" id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${t('typeWord')}"><div class="feedback"></div><button class="btn" id="chk">${t('check')}</button></div>`;
        const p = r => speak(w.vi, { rate: r }); $('#tp', el).onclick = () => p(S.rate); $('#tps', el).onclick = () => p(.6);
        const inp = $('#ti', el); inp.focus();
        const check = () => {
          const a = inp.value.trim().normalize('NFC').toLowerCase(), b = w.vi.normalize('NFC').toLowerCase(); const good = a === b; const near = !good && strip(a) === strip(b);
          const fb = $('.feedback', el); fb.className = 'feedback ' + (good ? 'ok' : 'no'); fb.innerHTML = good ? t('right') : `${near ? '≈ ' : ''}${t('wrong')} ${colorVi(w.vi)}`;
          speak(w.vi); $('#chk', el).textContent = t('next'); $('#chk', el).onclick = () => done(good); inp.disabled = true;
        };
        $('#chk', el).onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('#chk', el).click(); } };
      }));
    }
  },
  speed(ctx) {
    let left = 60, ok = 0, n = 0, alive = true;
    const timer = setInterval(() => { left--; ctx.count.textContent = `${left} ${t('timeLeft')}`; ctx.bar.style.transform = `scaleX(${(60 - left) / 60})`; if (left <= 0) { clearInterval(timer); alive = false; finish(ctx, ok, n); } }, 1000);
    cleanup.push(() => { clearInterval(timer); alive = false; });
    ctx.count.textContent = `60 ${t('timeLeft')}`;
    const all = phrasePool(); let order = shuffle(all), k = 0;
    const q = () => {
      if (!alive) return; if (k >= order.length) { order = shuffle(all); k = 0; }
      const p = order[k++]; const ops = shuffle([p, ...pick(all.filter(x => x !== p), 3)]);
      choiceQ(ctx.el, `<p class="prompt">${t('chooseMeaning')}</p><div class="${isZh() ? 'han' : ''}" style="font-size:clamp(26px,5vw,36px);line-height:1.5">${isZh() ? ruby(p.zh) : colorVi(p.vi)}</div>`, ops.map(x => ({ html: esc(phMeaning(x)), plain: phMeaning(x) })), ops.indexOf(p), good => { n++; if (good) ok++; q(); });
    };
    q();
  },
  speak(ctx) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    series(ctx, pick(phrasePool(), 6).map(p => (el, done) => {
      const target = isZh() ? p.zh : p.vi;
      el.innerHTML = `<div class="q"><p class="prompt">${t('sayWord')}</p><div class="${isZh() ? 'han' : ''}" style="font-size:clamp(28px,5.5vw,40px);line-height:1.6">${isZh() ? ruby(p.zh) : colorVi(p.vi)}</div><p class="muted">${esc(phMeaning(p))}</p>${playBtn('tp')}<div class="ctrl" style="justify-content:center"><button class="btn" id="go">${ICON.mic.replace('<svg', '<svg width="18" height="18"')} ${t('record')}</button><button class="btn ghost" id="skip">${t('next')}</button></div><div class="feedback"></div><div class="heard"></div></div>`;
      const play = r => speak(target, { rate: r }); $('#tp', el).onclick = () => play(S.rate); $('#tps', el).onclick = () => play(.75); setTimeout(() => play(S.rate), 200);
      $('#skip', el).onclick = () => done(false);
      $('#go', el).onclick = () => {
        if (!SR) return toast(t('noSR'));
        stopSpeak(); const rec = new SR(); rec.lang = LANG(); rec.maxAlternatives = 5; rec.interimResults = false;
        const fb = $('.feedback', el); fb.className = 'feedback'; fb.textContent = t('listening');
        rec.onresult = e => {
          const alts = [...e.results[0]].map(a => a.transcript); const goal = clean(target);
          const best = alts.map(a => ({ a, s: sim(clean(a), goal) })).sort((x, y) => y.s - x.s)[0];
          const good = best.s >= .75; fb.className = 'feedback ' + (good ? 'ok' : 'no');
          fb.textContent = `${t('heard')}: "${best.a}" · ${Math.round(best.s * 100)}% ${t('match')}`;
          $('.heard', el).innerHTML = diffHTML(clean(best.a), goal);
          if (good) setTimeout(() => done(true), 1500);
        };
        rec.onerror = ev => { fb.textContent = ev.error === 'not-allowed' ? t('noMic') : ev.error; };
        try { rec.start(); } catch { toast(t('noMic')); }
      };
    }));
  },
};
/* phrases and short sentences for speaking and the 60-second sprint */
const phrasePool = () => {
  if (LPH && LPH.length >= 4) return LPH;
  const lv = S.lv === 'all' ? 9 : +S.lv;
  const ph = PHRASES.filter(p => p[3] <= lv).map(p => ({ zh: p[0], vi: p[1], en: p[2] }));
  return ph.concat(SENTENCES.map(s => ({ zh: s[0], vi: s[2], en: s[3] })));
};
const phMeaning = p => isZh() ? (S.ui === 'en' ? p.en : p.vi) : (S.ui === 'en' ? p.en : p.zh);
/* mark which characters of the target the learner said */
function diffHTML(heard, goal) {
  const h = [...heard]; return `<div class="diff">${[...goal].map(c => { const i = h.indexOf(c); if (i >= 0) h.splice(i, 1); return `<span class="${i >= 0 ? 'hit' : 'miss'}">${esc(c)}</span>`; }).join('')}</div>`;
}
function sim(a, b) { if (!a.length && !b.length) return 1; const m = a.length, n = b.length; const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]); for (let j = 1; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return 1 - d[m][n] / Math.max(m, n); }

/* ---------- conversation ---------- */
function vTalk(main) {
  let cur = DIALOGUES.find(d => d.id === pendingTalk) || DIALOGUES[0], role = null, playing = false; pendingTalk = null;
  main.innerHTML = `<div class="page wrap"><div class="page-head"><h1>${t('talk')}</h1><p>${t('talkP')}</p></div>
    <div class="dlist" id="dlist">${DIALOGUES.map(d => `<button class="dl" data-id="${d.id}" aria-pressed="${d === cur}"><b>${esc(S.ui === 'zh' ? d.tz : S.ui === 'en' ? d.te : d.t)}</b><small class="han">${esc(isZh() ? d.tz : d.t)}</small></button>`).join('')}</div>
    <div class="split"><div><div class="ctrl" style="margin-bottom:16px"><button class="btn" id="pAll">${ICON.play.replace('<svg', '<svg width="16" height="16"')} ${t('playAll')}</button><button class="btn ghost" id="rA">${t('roleA')}</button><button class="btn ghost" id="rB">${t('roleB')}</button><button class="btn soft" id="rS">${t('stopBtn')}</button>
      <span class="speed" id="tsp">${[.6, .8, 1].map(r => `<button data-r="${r}" aria-pressed="${S.rate == r}">${r}×</button>`).join('')}</span></div>
      <div class="chat" id="chat"></div><div class="note" id="note"></div></div>
      <aside class="sticky"><div class="card"><h3 style="margin-bottom:12px">${t('vocabIn')}</h3><div class="chips" id="dv"></div></div></aside></div></div>`;
  const chat = $('#chat');
  const lineT = l => isZh() ? l[1] : l[3];
  const lineS = l => isZh() ? `${l[2]}<br>${esc(S.ui === 'en' ? l[4] : l[3])}${showEn() && S.ui !== 'en' ? '<br><i>' + esc(l[4]) + '</i>' : ''}` : `<span class="han">${esc(l[1])}</span> ${esc(l[2])}${showEn() ? '<br><i>' + esc(l[4]) + '</i>' : ''}`;
  const paint = () => {
    $$('#dlist .dl').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === cur.id));
    chat.innerHTML = cur.lines.map((l, i) => `<button class="bubble ${l[0]} ${role === l[0] ? 'hidden' : ''}" data-i="${i}"><span class="who">${l[0]}</span><span class="t ${isZh() ? 'han' : ''}">${isZh() ? ruby(l[1]) : colorVi(l[3])}</span><span class="s rd">${isZh() ? esc(l[2]) : `<span class="han">${esc(l[1])}</span>`}</span><span class="s">${esc(isZh() ? (S.ui === 'en' ? l[4] : l[3]) : (S.ui === 'en' ? l[4] : l[1] === '' ? '' : ''))}${showEn() && S.ui !== 'en' ? ' · ' + esc(l[4]) : ''}</span></button>`).join('');
    $('#note').innerHTML = `<b>${t('culture')}</b><span>${esc(S.ui === 'zh' ? cur.nz : cur.note)}</span>`;
    const txt = cur.lines.map(l => l[1]).join('');
    const used = V.filter(w => w.zh.length > 1 ? txt.includes(w.zh) : false).slice(0, 14);
    $('#dv').innerHTML = used.map(w => `<button data-id="${esc(w.id)}">${isZh() ? `<span class="han">${esc(w.zh)}</span> ${esc(w.py)}` : esc(w.vi)}</button>`).join('');
    $$('#dv button').forEach(b => b.onclick = () => openWord(V.find(w => w.id === b.dataset.id)));
  };
  const hi = i => $$('.bubble', chat).forEach((b, j) => b.classList.toggle('on', i === j));
  const sayLine = (i, cb) => { hi(i); speak(lineT(cur.lines[i]), { onend: cb }); };
  chat.onclick = e => { const b = e.target.closest('.bubble'); if (!b) return; const i = +b.dataset.i; if (b.classList.contains('hidden')) { b.classList.remove('hidden'); } playing = false; sayLine(i); };
  const runSeq = r => {
    role = r; paint(); playing = true; let i = 0;
    const next = () => {
      if (!playing || i >= cur.lines.length) { playing = false; hi(-1); if (r && i >= cur.lines.length) addXP(20); return; }
      const l = cur.lines[i];
      if (r && l[0] === r) {
        hi(i); const b = $$('.bubble', chat)[i]; b.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        const bar = document.createElement('div'); bar.className = 'ctrl'; bar.style.justifySelf = r === 'B' ? 'end' : 'start';
        bar.innerHTML = `<span class="muted" style="font-size:14px">${t('yourTurn')}</span><button class="btn sm">${t('reveal')}</button>`;
        b.after(bar); $('button', bar).focus();
        $('button', bar).onclick = () => { bar.remove(); b.classList.remove('hidden'); speak(lineT(l), { onend: () => { i++; setTimeout(next, 300); } }); };
      } else { sayLine(i, () => { i++; setTimeout(next, 450); }); }
    };
    next();
  };
  $('#pAll').onclick = () => runSeq(null); $('#rA').onclick = () => runSeq('A'); $('#rB').onclick = () => runSeq('B');
  $('#rS').onclick = () => { playing = false; stopSpeak(); role = null; paint(); };
  $('#tsp').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.rate = +b.dataset.r; save(); $$('#tsp button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  $('#dlist').onclick = e => { const b = e.target.closest('.dl'); if (!b) return; playing = false; stopSpeak(); cur = DIALOGUES.find(d => d.id === b.dataset.id); role = null; paint(); };
  cleanup.push(() => playing = false);
  paint();
}

/* ---------- shadowing ---------- */
function vShadow(main) {
  let mode = S.seen.shMode || 'long';
  main.innerHTML = `<div class="page wrap"><div class="page-head"><h1>${t('shadow')}</h1><p>${t(mode === 'long' ? 'shadowLongP' : mode === 'video' ? 'shadowVideoP' : 'shadowP')}</p></div>
    <div class="tabs" id="shT"><button data-m="long" aria-pressed="${mode === 'long'}">${t('shLong')}</button><button data-m="video" aria-pressed="${mode === 'video'}">${t('shVideo')}</button><button data-m="short" aria-pressed="${mode === 'short'}">${t('shShort')}</button></div><div id="shB"></div></div>`;
  $('#shT').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.seen.shMode = b.dataset.m; save(); stopAll(); vShadow(main); };
  (mode === 'long' ? shadowLong : mode === 'video' ? shadowVideo : shadowShort)($('#shB'));
}
/* ---------- shadowing theo video: dán link YouTube + script (bản chép lời / SRT / VTT / LRC / chữ thường) ---------- */
const ytIdOf = u => (String(u).match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/) || [])[1] || (/^[\w-]{11}$/.test(String(u).trim()) ? String(u).trim() : null);
function parseScript(txt) {
  const T = s => { const p = s.replace(',', '.').split(':').map(Number); return p.reduce((a, x) => a * 60 + x, 0); };
  const raw = String(txt || '').replace(/\r/g, '').trim(); if (!raw) return [];
  const out = [];
  if (/-->/.test(raw)) { /* SRT / VTT */
    for (const b of raw.split(/\n\s*\n/)) { const m = b.match(/(\d{1,2}:)?(\d{1,2}):(\d{2})[.,](\d{1,3})\s*-->\s*(\d{1,2}:)?(\d{1,2}):(\d{2})[.,](\d{1,3})/); if (!m) continue;
      const t = (+(m[1] || '0:').slice(0, -1)) * 3600 + +m[2] * 60 + +m[3] + +('0.' + m[4]), e = (+(m[5] || '0:').slice(0, -1)) * 3600 + +m[6] * 60 + +m[7] + +('0.' + m[8]);
      const a = b.split('\n').filter(l => !/-->/.test(l) && !/^\d+$/.test(l.trim()) && !/^WEBVTT/.test(l)).join(' ').replace(/<[^>]+>/g, '').trim(); if (a) out.push({ t, e, a }); }
    return out;
  }
  if (/^\[\d{1,2}:\d{2}/m.test(raw)) return parseLRC(raw).filter(l => l.a);
  const lines = raw.split('\n').map(l => l.trim()).filter(Boolean), ts = /^(\d{1,2}:)?\d{1,2}:\d{2}$/;
  if (lines.some(l => ts.test(l) || /^(\d{1,2}:)?\d{1,2}:\d{2}\s+\S/.test(l))) { /* bản chép lời YouTube: "0:03" rồi câu, hoặc "0:03 câu" */
    let cur = null;
    for (const l of lines) { const m = l.match(/^((?:\d{1,2}:)?\d{1,2}:\d{2})\s*(.*)$/);
      if (m) { cur = { t: T(m[1]), a: m[2] || '' }; out.push(cur); } else if (cur) cur.a = (cur.a ? cur.a + (/[㐀-鿿]$/.test(cur.a) ? '' : ' ') : '') + l; }
    return out.filter(x => x.a);
  }
  return lines.map(a => ({ t: null, a }));
}
function shadowVideo(root) {
  let P = null, vid = '', lines = [], cur = -1, raf = 0, alive = true, mode = 'pause', reps = 2, repLeft = 0, waiting = false, showPy = true, showTr = true, hide = false, tapI = -1;
  cleanup.push(() => { alive = false; cancelAnimationFrame(raf); P?.destroy?.(); });
  const saved = (() => { try { return JSON.parse(localStorage.getItem('cq-vshadow') || '[]'); } catch { return []; } })();
  root.innerHTML = `<div class="card vsbox"><form id="vsf" class="chatf"><input id="vsu" placeholder="${t('vsLink')}" autocomplete="off" inputmode="url"><button class="btn sm">${t('vsOpen')}</button></form>
      ${saved.length ? `<div class="chips" id="vsSaved" style="margin-top:12px">${saved.map(x => `<button data-v="${esc(x.v)}">${esc(x.title || x.v)}</button>`).join('')}</div>` : ''}</div>
    <div id="vsMain"></div>`;
  const main = $('#vsMain');
  const store = (title) => { try { const all = saved.filter(x => x.v !== vid); all.unshift({ v: vid, title }); localStorage.setItem('cq-vshadow', JSON.stringify(all.slice(0, 20))); localStorage.setItem('cq-vs:' + vid, JSON.stringify(lines)); } catch {} };
  const open = async u => {
    vid = ytIdOf(u); if (!vid) { toast(t('vsBad')); return; }
    let keep = null; try { keep = JSON.parse(localStorage.getItem('cq-vs:' + vid) || 'null'); } catch {}
    main.innerHTML = `<div class="vsgrid"><div class="vsleft"><div class="vsvid" id="vsv"><div id="vsyt"></div></div><div class="vscap" id="vscap"></div>
        <div class="pbar vsbar"><button class="icon-btn play" id="vsp" aria-label="${t('listen')}">${ICON.play}</button>
          <span class="speed" id="vsr">${[.5, .75, 1].map(r => `<button data-r="${r}" aria-pressed="${r === 1}">${r}×</button>`).join('')}</span>
          <span class="speed" id="vsm">${[['flow', 'vsFlow'], ['pause', 'vsPause'], ['loop', 'vsLoop']].map(([k, l]) => `<button data-m="${k}" aria-pressed="${k === mode}">${t(l)}</button>`).join('')}</span>
          <label class="chk"><input type="checkbox" id="vsPy" checked> Pinyin</label><label class="chk"><input type="checkbox" id="vsTr" checked> ${t('translation')}</label><label class="chk"><input type="checkbox" id="vsH"> ${t('hideText')}</label></div></div>
      <div class="vsright"><div class="ctrl" style="justify-content:space-between;margin-bottom:8px"><h3>${t('vsScript')}</h3><button class="linkbtn" id="vsEdit">${t('vsEditScript')}</button></div><div class="slist vslist" id="vsl"></div></div></div>`;
    try { const YT = await Promise.race([loadYT(), new Promise((_, r) => setTimeout(() => r(), 9000))]);
      await new Promise(res => { const yp = new YT.Player('vsyt', { videoId: vid, playerVars: { playsinline: 1, rel: 0, controls: 1, cc_load_policy: 0 }, events: { onReady: () => { P = { play: () => yp.playVideo(), pause: () => yp.pauseVideo(), time: () => yp.getCurrentTime?.() || 0, seek: x => yp.seekTo(x, true), rate: r => yp.setPlaybackRate(r), paused: () => yp.getPlayerState?.() !== 1, destroy: () => { try { yp.destroy(); } catch {} } }; res(); }, onStateChange: e => { $('#vsp').innerHTML = e.data === 1 ? ICON.stop : ICON.play; if (e.data === 1) loop(); }, onError: () => { toast(t('vsNoPlay')); res(); } } }); });
    } catch { $('#vsv').innerHTML = `<div class="ytoff"><p>${t('vsNoYT')}</p></div>`; }
    if (keep?.length) { lines = keep; paint(); } else scriptForm();
    $('#vsp').onclick = () => { if (!P) return; if (P.paused()) P.play(); else P.pause(); };
    $('#vsr').onclick = e => { const b = e.target.closest('button'); if (!b) return; P?.rate(+b.dataset.r); $$('#vsr button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
    $('#vsm').onclick = e => { const b = e.target.closest('button'); if (!b) return; mode = b.dataset.m; repLeft = 0; $$('#vsm button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
    $('#vsPy').onchange = e => { showPy = e.target.checked; paint(); }; $('#vsTr').onchange = e => { showTr = e.target.checked; paint(); }; $('#vsH').onchange = e => { hide = e.target.checked; paint(); };
    $('#vsEdit').onclick = scriptForm;
  };
  function scriptForm() {
    const bg = sheet(`<h2 style="font-size:26px;margin-bottom:8px">${t('vsScript')}</h2><p class="muted" style="font-size:15px;line-height:1.6">${t('vsHow')}</p>
      <form class="form" id="vssf" style="margin-top:12px"><textarea id="vsst" rows="10" placeholder="0:03\n大家好，欢迎来到我的频道。\n0:07\n今天我们聊一聊……">${esc(lines.map(l => (l.t != null ? fmtTs(l.t) + '\n' : '') + l.a).join('\n'))}</textarea><button class="btn">${t('vsUse')}</button></form>`);
    $('#vssf', bg).onsubmit = async e => {
      e.preventDefault(); let L = parseScript($('#vsst', bg).value); if (!L.length) { toast(t('vsEmpty')); return; }
      /* gộp mẩu quá ngắn vào câu sau */
      L = L.reduce((acc, l) => { const p = acc[acc.length - 1]; if (p && l.t != null && p.t != null && [...p.a].length < 3) { p.a += l.a; } else acc.push({ ...l }); return acc; }, []);
      L.forEach((l, i) => { if (l.t != null && l.e == null) l.e = L[i + 1]?.t ?? l.t + 4; });
      bg.close(); toast(t('preparing'));
      try { const j = await (await fetch('/api/prepare', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lines: L.map(l => ({ t: l.t, a: l.a })), to: S.ui === 'en' ? 'en' : 'vi' }) })).json(); (j.lines || []).forEach((x, i) => { if (L[i]) L[i].b = x.b; }); } catch {}
      lines = L; store(lines[0]?.a?.slice(0, 24)); paint();
      if (lines.some(l => l.t == null)) toast(t('vsTapHint'));
    };
  }
  const fmtTs = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function paint() {
    const untimed = lines.some(l => l.t == null);
    $('#vsl').innerHTML = (untimed ? `<div class="vstap card"><p>${t('vsTapP')}</p><button class="btn sm" id="vsTap">${t('vsTapBtn')}</button></div>` : '') + lines.map((l, i) => `<div class="srow"><button class="sline vsline" data-i="${i}" aria-pressed="${i === cur}"><span class="t han" style="${hide && i !== cur ? 'filter:blur(8px)' : ''}">${spk(l.a, showPy)}</span>${showTr && l.b ? `<span class="s">${esc(l.b)}</span>` : ''}<span class="s muted">${l.t != null ? fmtTs(l.t) : '—'}</span></button><button class="icon-btn cbtn" data-c="${i}" aria-label="${t('coachBtn')}">${ICON.mic.replace('<svg', '<svg width="18" height="18"')}</button></div>`).join('');
    $$('#vsl .vsline').forEach(b => b.onclick = () => { const l = lines[+b.dataset.i]; if (!P || l.t == null) return; cur = +b.dataset.i; repLeft = mode === 'loop' ? reps : 0; waiting = false; P.seek(l.t); P.play(); });
    $$('#vsl [data-c]').forEach(b => b.onclick = () => { P?.pause(); openCoach(lines[+b.dataset.c].a.replace(/^[^：:]{1,8}[：:]\s*/, ''), lines[+b.dataset.c].b || ''); });
    $('#vsTap')?.addEventListener('click', () => { if (!P) return; if (P.paused()) P.play(); tapI = lines.findIndex(l => l.t == null); if (tapI < 0) return; lines[tapI].t = Math.max(0, P.time() - .3); if (tapI > 0 && lines[tapI - 1].e == null) lines[tapI - 1].e = lines[tapI].t; if (tapI === lines.length - 1) { lines[tapI].e = lines[tapI].t + 5; store(lines[0]?.a?.slice(0, 24)); } paint(); });
    caption();
  }
  /* "Nhân vật: câu" → tên người nói tách riêng */
  const spk = (a, py) => { const m = a.match(/^([^：:]{1,8})[：:]\s*(.+)$/); const body = m ? m[2] : a; return (m ? `<b class="vsspk">${esc(m[1])}</b>` : '') + (isZhText(body) && py ? ruby(body) : esc(body)); };
  const caption = () => { const l = lines[cur], box = $('#vscap'); if (!box) return; box.innerHTML = l ? `<div class="han vsc1" style="${hide ? 'filter:blur(10px)' : ''}">${spk(l.a, showPy)}</div>${showTr && l.b ? `<div class="vsc2">${esc(l.b)}</div>` : ''}` : ''; };
  function loop() {
    cancelAnimationFrame(raf); if (!alive || !P) return;
    const now = P.time(); let i = -1; lines.forEach((l, j) => { if (l.t != null && now >= l.t - .05 && now < (l.e ?? Infinity)) i = j; });
    if (i !== cur && i >= 0 && !waiting) { const prev = cur; cur = i; $$('#vsl .vsline').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === cur)); $(`#vsl .vsline[data-i="${cur}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); caption(); if (mode === 'loop' && prev !== cur) repLeft = reps; }
    const l = lines[cur];
    if (l && l.e != null && now >= l.e - .08 && !waiting) {
      if (mode === 'pause') { waiting = true; P.pause(); const ms = Math.min(12, (l.e - l.t)) * 1100 + 600; setTimeout(() => { if (!alive) return; waiting = false; cur = cur; P.seek(l.e); P.play(); }, ms); return; }
      if (mode === 'loop' && repLeft > 1) { repLeft--; P.seek(l.t); }
    }
    if (!P.paused()) raf = requestAnimationFrame(loop);
  }
  $('#vsf').onsubmit = e => { e.preventDefault(); open($('#vsu').value.trim()); };
  $('#vsSaved')?.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $('#vsu').value = 'https://youtu.be/' + b.dataset.v; open(b.dataset.v); });
}
function shadowLong(root) {
  const advP = x => ({ id: x.id, lv: 'C', lvl: x.lv, kind: 'adv', kz: '高级', t: x.title, tz: x.tz || x.title, s: x.s.map((y, i) => Array.isArray(y) ? [y[0], y[1], ''] : [x.zs?.[i] || '', y, '']), gloss: x.h && Array.isArray(x.h) ? x.h : null });
  const POOL = [...PASSAGES, ...(window.ADV_ZH || []).map(advP), ...(window.ADV_VI || []).filter(x => x.zs || !isZh()).map(advP)];
  let auto = S.seen.pAuto !== false;
  let P = POOL.find(p => p.id === pendingPassage) || POOL[0], cur = -1, running = false, run = 0, gap = 1.5, reps = 1, showPy = true, showTr = true, blur = false;
  cleanup.push(() => { running = false; run++; });
  const kindL = p => S.ui === 'zh' ? p.kz : p.kind;
  let fLv = 'all', fK = 'all';
  const kinds = [...new Map(POOL.filter(p => p.kind !== 'adv').map(p => [p.kind, p])).values()];
  const plList = () => POOL.filter(p => (fLv === 'all' || String(p.lv) === fLv) && (fK === 'all' || p.kind === fK));
  const plHTML = () => plList().map(p => `<button class="pcard" data-id="${p.id}" aria-pressed="${p === P}"><span class="pk">${p.kind === 'adv' ? esc(p.lvl) + ' · ' + t('advShort') : esc(kindL(p)) + ' · ' + t('level') + ' ' + p.lv}</span><b class="${isZh() && S.ui === 'zh' ? 'han' : ''}">${esc(S.ui === 'zh' ? p.tz : p.t)}</b><span class="muted">${p.s.length} ${t('sentences')}</span></button>`).join('');
  root.innerHTML = `<div class="chips" id="pfl" style="margin-bottom:8px">${['all', '1', '2', '3', 'C'].map(l => `<button data-l="${l}" aria-pressed="${l === 'all'}">${l === 'all' ? t('all') : l === 'C' ? t('advLv') : t('level') + ' ' + l}</button>`).join('')}</div>
    <div class="chips" id="pfk" style="margin-bottom:14px"><button data-k="all" aria-pressed="true">${t('all')}</button>${kinds.map(p => `<button data-k="${esc(p.kind)}" aria-pressed="false">${esc(kindL(p))}</button>`).join('')}</div>
    <div class="plist" id="pl">${plHTML()}</div>
    <div class="pstage">
      <button class="linkbtn pback" id="pBack">↑ ${t('pickOther')}</button>
      <div class="pbar">
        <button class="icon-btn play" id="pp" aria-label="${t('listen')}">${ICON.play}</button>
        <span class="speed" id="prate">${[.6, .75, .9, 1].map(r => `<button data-r="${r}" aria-pressed="${S.rate == r}">${r}×</button>`).join('')}</span>
        <span class="speed" id="pgap">${[[0, 'gapNone'], [1, 'gap1'], [1.5, 'gap15'], [2, 'gap2']].map(([g, l]) => `<button data-g="${g}" aria-pressed="${gap == g}">${t(l)}</button>`).join('')}</span>
        <span class="speed" id="preps">${[1, 2, 3].map(r => `<button data-r="${r}" aria-pressed="${reps == r}">${r}×</button>`).join('')}</span>
        <label class="chk"><input type="checkbox" id="pPy" checked> ${isZh() ? 'Pinyin' : '中文'}</label>
        <label class="chk"><input type="checkbox" id="pTr" checked> ${t('translation')}</label>
        <label class="chk"><input type="checkbox" id="pBl"> ${t('hideText')}</label>
        <label class="chk"><input type="checkbox" id="pAu" ${auto ? 'checked' : ''}> ${t('autoNext')}</label>
      </div>
      <p class="muted pstate" id="pst"></p>
      <div class="ptext" id="ptx"></div>
    </div>`;
  pendingPassage = null;
  const tx = $('#ptx'), st = $('#pst');
  const T = s => isZh() ? s[0] : s[1];
  const paint = () => {
    $$('#pl .pcard').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === P.id));
    tx.className = 'ptext' + (showPy ? '' : ' no-py') + (showTr ? '' : ' no-tr') + (blur ? ' blur' : '');
    tx.innerHTML = `<h2 class="${isZh() ? 'han' : ''}">${isZh() ? esc(P.tz) : esc(P.t)}</h2>` + (P.gloss ? `<details class="pgloss"><summary>${t('glossT')} (${P.gloss.length})</summary><div>${P.gloss.map(([v, z, py]) => `<span><b>${esc(v)}</b> <span class="han">${esc(z)}</span> <small>${esc(py || '')}</small></span>`).join('')}</div></details>` : '') + P.s.map((s, i) => `<button class="psent ${i === cur ? 'on' : ''}" data-i="${i}"><span class="t ${isZh() ? 'han' : ''}">${isZh() ? ruby(s[0]) : colorVi(s[1])}</span><span class="s ${isZh() ? '' : 'han'}">${esc(isZh() ? (S.ui === 'en' && s[2] ? s[2] : s[1]) : s[0])}${showEn() && S.ui !== 'en' ? ' · ' + esc(s[2]) : ''}</span></button>`).join('');
  };
  const hi = i => { cur = i; $$('.psent', tx).forEach((b, j) => b.classList.toggle('on', j === i)); const b = $$('.psent', tx)[i]; b?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  const sayP = text => new Promise(res => { const t0 = performance.now(); speak(text, { onend: () => res(performance.now() - t0) }); });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function play(from = 0) {
    const id = ++run; running = true; $('#pp').innerHTML = ICON.stop;
    for (let i = from; i < P.s.length; i++) {
      for (let r = 0; r < reps; r++) {
        if (id !== run) return; hi(i); st.textContent = `${i + 1}/${P.s.length}`;
        const ms = await sayP(T(P.s[i])); if (id !== run) return;
        if (gap > 0) { st.textContent = `${i + 1}/${P.s.length} · ${t('yourTurnShort')}`; await wait(Math.max(900, ms * gap)); } else await wait(250);
      }
    }
    if (id === run) { running = false; $('#pp').innerHTML = ICON.play; st.textContent = t('passDone'); addXP(15);
      if (auto) { const L = plList(), k = L.indexOf(P), nx = L[(k + 1) % L.length]; if (nx && nx !== P) { st.textContent = t('passDone') + ' · ' + t('nextIn'); await wait(2500); if (id !== run) return; P = nx; cur = -1; paint(); play(0); } } }
  }
  const stop = () => { run++; running = false; stopSpeak(); $('#pp').innerHTML = ICON.play; };
  $('#pp').onclick = () => running ? stop() : play(Math.max(0, cur));
  $('#prate').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.rate = +b.dataset.r; save(); $$('#prate button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  $('#pgap').onclick = e => { const b = e.target.closest('button'); if (!b) return; gap = +b.dataset.g; $$('#pgap button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  $('#preps').onclick = e => { const b = e.target.closest('button'); if (!b) return; reps = +b.dataset.r; $$('#preps button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  $('#pPy').onchange = e => { showPy = e.target.checked; paint(); };
  $('#pTr').onchange = e => { showTr = e.target.checked; paint(); };
  $('#pBl').onchange = e => { blur = e.target.checked; paint(); };
  $('#pBack').onclick = () => { $('#pfl', root).scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  $('#pAu').onchange = e => { auto = S.seen.pAuto = e.target.checked; save(); };
  $('#pfl').onclick = e => { const b = e.target.closest('button'); if (!b) return; fLv = b.dataset.l; $$('#pfl button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#pl').innerHTML = plHTML(); };
  $('#pfk').onclick = e => { const b = e.target.closest('button'); if (!b) return; fK = b.dataset.k; $$('#pfk button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#pl').innerHTML = plHTML(); };
  $('#pl').onclick = e => { const b = e.target.closest('.pcard'); if (!b) return; stop(); P = POOL.find(p => p.id === b.dataset.id); cur = -1; st.textContent = ''; paint(); const stg = $('.pstage', root); stg.classList.remove('flash'); void stg.offsetWidth; stg.classList.add('flash'); stg.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); };
  tx.onclick = e => { const b = e.target.closest('.psent'); if (!b) return; stop(); play(+b.dataset.i); };
  paint();
}
function shadowShort(root) {
  let idx = 0, reps = 1, hide = false, rec = null, chunks = [], alive = true; cleanup.push(() => { alive = false; try { rec?.stop(); } catch {} });
  const lines = SENTENCES.concat(DIALOGUES.flatMap(d => d.lines.map(l => [l[1], l[2], l[3], l[4]])));
  const T = l => isZh() ? l[0] : l[2];
  root.innerHTML = `<div class="split"><div class="slist" id="sl">${lines.slice(0, 60).map((l, i) => `<button class="sline" data-i="${i}" aria-pressed="${i === 0}"><span class="t ${isZh() ? 'han' : ''}">${isZh() ? esc(l[0]) : esc(l[2])}</span><span class="s">${esc(isZh() ? (S.ui === 'en' ? l[3] : l[2]) : l[0])}</span></button>`).join('')}</div>
    <aside class="sticky"><div class="stage" id="stg"></div></aside></div>`;
  const stg = $('#stg');
  const paint = () => {
    const l = lines[idx];
    stg.innerHTML = `<div class="t ${isZh() ? 'han' : ''}" style="${hide ? 'filter:blur(10px)' : ''}">${isZh() ? ruby(l[0]) : colorVi(l[2])}</div>
      <div class="s" style="${hide ? 'filter:blur(8px)' : ''}">${esc(isZh() ? (S.ui === 'en' ? l[3] : l[2]) : l[0] + ' · ' + l[1])}${showEn() && S.ui !== 'en' ? '<br>' + esc(l[3]) : ''}</div>
      <div class="ctrl"><button class="icon-btn play" id="sp" aria-label="${t('listen')}">${ICON.play}</button>
        <span class="speed" id="ssp">${[.5, .75, 1].map(r => `<button data-r="${r}" aria-pressed="${S.rate == r}">${r}×</button>`).join('')}</span></div>
      <div class="ctrl"><span class="speed" id="srep">${[1, 3, 5].map(r => `<button data-r="${r}" aria-pressed="${reps == r}">${t('repeat')} ${r}</button>`).join('')}</span><button class="btn soft sm" id="sh" style="background:#3a3a3c;color:#f5f5f7">${t('hideText')}</button></div>
      <div class="rec"><button class="btn sm" id="srec">${ICON.mic.replace('<svg', '<svg width="16" height="16"')} ${t('coachBtn')}</button><span id="sinfo"></span></div><div class="rec" id="sout"></div>`;
    $('#sp').onclick = () => { let k = 0; const go = () => { if (!alive || k++ >= reps) return; speak(T(l), { onend: () => setTimeout(go, 1200 / S.rate + T(l).length * 90) }); }; go(); };
    $('#ssp').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.rate = +b.dataset.r; save(); paint(); };
    $('#srep').onclick = e => { const b = e.target.closest('button'); if (!b) return; reps = +b.dataset.r; paint(); };
    $('#sh').onclick = () => { hide = !hide; paint(); };
    $('#srec').onclick = () => openCoach(T(l), isZh() ? (S.ui === 'en' ? l[3] : l[2]) : l[0]);
  };
  $('#sl').onclick = e => { const b = e.target.closest('.sline'); if (!b) return; idx = +b.dataset.i; $$('#sl .sline').forEach(x => x.setAttribute('aria-pressed', x === b)); paint(); speak(T(lines[idx])); };
  paint();
}

/* ---------- karaoke ---------- */
const idb = (() => {
  let dbp; const open = () => dbp ||= new Promise((res, rej) => { try { const r = indexedDB.open('cau-qiao', 1); r.onupgradeneeded = () => r.result.createObjectStore('audio'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } });
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const s = db.transaction('audio', mode).objectStore('audio'); const r = fn(s); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); };
  return { get: k => tx('readonly', s => s.get(k)).catch(() => null), set: (k, v) => tx('readwrite', s => s.put(v, k)).catch(() => null), del: k => tx('readwrite', s => s.delete(k)).catch(() => null) };
})();
function parseLyrics(txt) {
  return txt.split('\n').map(l => l.trim()).filter(Boolean).map(l => { const m = l.match(/^\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$/); const body = m ? m[3] : l; const [a, b = ''] = body.split('|').map(s => s.trim()); return { t: m ? +m[1] * 60 + +m[2] : null, a, b }; });
}
const fmt = s => { s = Math.max(0, s); const m = Math.floor(s / 60), r = (s - m * 60).toFixed(1); return `${String(m).padStart(2, '0')}:${r.padStart(4, '0')}`; };
/* ---------- lessons (curriculum) ---------- */
let LP = null, LPH = null, pendingTalk = null, pendingPassage = null;
const advCards = lvName => { const zhC = isZh(), L = [...(window.ADV_ZH || []).filter(x => !lvName || x.lv === lvName).map(x => ({ ...x, d: zhC ? 'zh-vi' : 'zh-vi' })), ...(zhC && lvName !== 'HSK 7–9' ? [] : (window.ADV_VI || []).filter(x => !lvName || x.lv === lvName).map(x => ({ ...x, tz: x.title, d: 'vi-zh' })))];
  return L.length ? `<p class="muted" style="margin:-4px 0 10px;font-size:15px">${t('advIntro')}</p><div class="lgrid">${L.map(x => `<a class="lcard" href="#tr-${x.id}"><span class="ln">${esc(x.lv)} · ${x.d === 'vi-zh' ? 'Việt → 中文' : '中文 → Việt'}</span><b class="${S.ui === 'zh' && x.tz !== x.title ? 'han' : ''}">${esc(S.ui === 'zh' ? x.tz : x.title)}</b><span class="lmeta">${esc(x.topic)} · ${x.s.length} ${t('sentences')}${S.tr?.[x.id] != null ? ` · ${S.tr[x.id]}%` : ''}</span></a>`).join('')}</div>` : ''; };
function vLessons(main) {
  if (location.hash.startsWith('#hw-')) return vHomework(main, location.hash.slice(4));
  const id = location.hash.startsWith('#lesson-') ? location.hash.slice(8) : null;
  if (!isZh()) return vLessonsVi(main, id);
  const L = id && LESSONS_ZH.find(x => x.id === id);
  S.done ||= {};
  if (!L) {
    main.innerHTML = `<div class="page wrap"><div class="page-head"><h1>${t('lessons')}</h1><p>${t('lessonsP')}</p></div>
      ${(window.COURSE_LEVELS?.zh || [0, 1, 2, 3].map(i => ({ id: String(i), name: String(i) }))).map(L0 => { const lv = L0.id, ls = LESSONS_ZH.filter(x => String(x.lv) === lv); return `<p class="group-t">${lv === '0' ? t('phonetics') : esc(L0.name)}${ls.length || advCards(L0.name) ? '' : ` · <span class="muted">${t('soon')}</span>`}</p>${!ls.length ? advCards(L0.name) : ''}${ls.length ? `<div class="lgrid">${ls.map(x => `<a class="lcard" href="#lesson-${x.id}"><span class="ln">${S.done[x.id] ? '✓ ' : ''}${esc(x.tz)}</span><b>${esc(S.ui === 'zh' ? x.tz : x.t)}</b><span class="muted">${esc(x.goal)}</span><span class="lmeta">${x.words.length} ${t('wordsN')} · ${x.grammar.length} ${x.lv ? t('grammarN') : t('rulesN')}</span></a>`).join('')}</div>` : ''}`; }).join('')}</div>`;
    return;
  }
  const words = L.words.map(z => V.find(w => w.zh === z)).filter(Boolean);
  const dlg = L.talk && DIALOGUES.concat(window.DIALOGUES_MORE || []).find(d => d.id === L.talk), psg = L.read && PASSAGES.find(p => p.id === L.read);
  main.innerHTML = `<div class="page wrap lesson">
    <a class="btn soft sm" href="#lessons">‹ ${t('lessons')}</a>
    <div class="page-head" style="margin-top:18px"><h1>${esc(L.t)}</h1><p class="han" style="font-size:20px;color:var(--ink)">${ruby(L.tz)}</p><p>${esc(L.goal)}</p></div>
    ${kTextHTML(L)}
    <section class="lsec"><h2>${t('lsWords')}</h2><div class="words">${words.map(w => `<button class="word" data-id="${esc(w.id)}"><span class="w">${big(w)}</span><span class="r">${reading(w)}</span><span class="m">${esc(gloss(w))}</span>${w.hv ? `<span class="hv">${t('hv')} · ${esc(w.hv)}</span>` : ''}</button>`).join('')}</div></section>
    <section class="lsec"><h2>${t('lsPhrases')}</h2><div class="slist">${L.phrases.map((p, i) => `<div class="srow"><button class="sline" data-ph="${i}"><span class="t han">${ruby(p[0])}</span><span class="s">${esc(p[1])}</span></button><button class="icon-btn cbtn" data-coach="${esc(p[0])}" data-mean="${esc(p[1])}" aria-label="${t('coachBtn')}">${ICON.mic.replace('<svg', '<svg width="18" height="18"')}</button></div>`).join('')}</div></section>
    <section class="lsec"><h2>${t('lsGrammar')}</h2><div class="gram">${L.grammar.map(g => `<div class="gcard"><h3>${esc(g.p)}</h3><p>${esc(g.vi)}</p>${g.cmp ? `<p class="gcmp"><b>${t('vsVi')}</b> ${esc(g.cmp)}</p>` : ''}<div class="slist">${g.ex.map(e => { const say = (e[0].match(/^[\u4e00-\u9fff，。？！、]+/) || [e[0]])[0]; return `<div class="srow"><button class="sline" data-say="${esc(say)}"><span class="t han">${isZhText(e[0]) && !/[a-z]/i.test(e[0]) ? ruby(e[0]) : esc(e[0])}</span><span class="s">${esc(e[1])}</span></button>${/[\u4e00-\u9fff]/.test(say) ? `<button class="icon-btn cbtn" data-coach="${esc(say)}" data-mean="${esc(e[1])}" aria-label="${t('coachBtn')}">${ICON.mic.replace('<svg', '<svg width="18" height="18"')}</button>` : ''}</div>`; }).join('')}</div></div>`).join('')}</div></section>
    ${L.note ? `<section class="lsec"><h2>${t('lsNote')}</h2><div class="tips">${L.note.map(([h, x]) => `<div><b>${esc(h)}</b><p>${esc(x)}</p></div>`).join('')}</div></section>` : ''}
    ${L.go ? `<section class="lsec"><a class="btn ghost" href="#${L.go}">${t('goSounds')}</a></section>` : ''}
    ${dlg || psg ? `<section class="lsec"><h2>${t('lsApply')}</h2><div class="ctrl">${dlg ? `<button class="btn ghost" id="goTalk">${t('talk')}: ${esc(dlg.t)}</button>` : ''}${psg ? `<button class="btn ghost" id="goRead">${t('shadow')}: ${esc(psg.t)}</button>` : ''}</div></section>` : ''}
    ${hwCard(L)}
    <section class="lsec"><h2>${t('lsPractice')}</h2><div class="ctrl">${['flash', 'match', 'listen', 'tone', 'write', 'speak'].map(x => `<button class="btn soft" data-ex="${x}">${t(EXS().find(e => e[0] === x)[1])}</button>`).join('')}</div>
      <button class="btn" id="ldone" style="margin-top:20px">${S.done[L.id] ? '✓ ' + t('lessonDone') : t('markDone')}</button></section></div>`;
  wireKText(main, L);
  $$('.word', main).forEach(b => b.onclick = () => openWord(V.find(w => w.id === b.dataset.id)));
  $$('[data-ph]', main).forEach(b => b.onclick = () => speak(L.phrases[+b.dataset.ph][0], { lang: 'zh-CN' }));
  $$('[data-say]', main).forEach(b => b.onclick = () => speak(b.dataset.say, { lang: 'zh-CN' }));
  $$('[data-coach]', main).forEach(b => b.onclick = () => openCoach(b.dataset.coach, b.dataset.mean));
  $('#goTalk')?.addEventListener('click', () => { pendingTalk = dlg.id; location.hash = 'talk'; });
  $('#goRead')?.addEventListener('click', () => { pendingPassage = psg.id; S.seen.shMode = 'long'; location.hash = 'shadow'; });
  $$('[data-ex]', main).forEach(b => b.onclick = () => { LP = words; LPH = L.phrases.concat(L.grammar.flatMap(g => g.ex.filter(e => !/[a-z]/i.test(e[0])))).map(p => ({ zh: p[0], vi: p[1], en: '' })); pendingEx = b.dataset.ex; location.hash = 'practice'; });
  $('#ldone').onclick = () => { S.done[L.id] = !S.done[L.id]; if (S.done[L.id]) addXP(30); save(); render(); };
}

/* ---------- giáo trình tiếng Việt (cho người Trung) ---------- */
function vLessonsVi(main, id) {
  const LS = window.LESSONS_VI || [], L = id && LS.find(x => x.id === id);
  S.done ||= {}; S.hw ||= {};
  if (!L) {
    main.innerHTML = `<div class="page wrap"><div class="page-head"><h1>${t('lessons')}</h1><p>${t('viLessonsP')}</p></div>
      ${(window.COURSE_LEVELS?.vi || []).map(L0 => { const ls = LS.filter(x => String(x.lv) === L0.id), adv = !ls.length && L0.id === '5' ? advCards(null) : ''; return `<p class="group-t">${esc(L0.name)}${ls.length || adv ? '' : ` · <span class="muted">${t('soon')}</span>`}</p>${adv}${ls.length ? `<div class="lgrid">${ls.map(x => `<a class="lcard" href="#lesson-${x.id}"><span class="ln">${S.done[x.id] ? '✓ ' : ''}${esc(x.t.split(':')[0])}</span><b>${esc(S.ui === 'zh' ? x.tz : x.t.replace(/^[^:]+:\s*/, ''))}</b><span class="lmeta">${x.vocab.length} ${t('wordsN')} · ${x.grammar.length} ${t('grammarN')}${S.hw[x.id] != null ? ` · ${t('hwShort')} ${S.hw[x.id]}%` : ''}</span></a>`).join('')}</div>` : ''}`; }).join('')}</div>`;
    return;
  }
  const dlg = L.talk && DIALOGUES.concat(window.DIALOGUES_MORE || []).find(d => d.id === L.talk);
  const viSay = s => `<button class="sline" data-v="${esc(s[0])}"><span class="t">${colorVi(s[0])}</span><span class="s han">${esc(s[1])}</span></button>`;
  main.innerHTML = `<div class="page wrap lesson">
    <a class="btn soft sm" href="#lessons">‹ ${t('lessons')}</a>
    <div class="page-head" style="margin-top:18px"><h1>${esc(L.t)}</h1><p class="han" style="font-size:20px;color:var(--ink)">${esc(L.tz)}</p><p class="han">${esc(L.goal)}</p></div>
    <section class="lsec"><h2>${t('lsWords')}</h2><div class="words">${L.vocab.map(([v, z]) => `<button class="word" data-v="${esc(v)}"><span class="w">${colorVi(v)}</span><span class="m han">${esc(z)}</span></button>`).join('')}</div></section>
    <section class="lsec"><h2>${t('lsPhrases')}</h2><div class="slist">${L.phrases.map(p => `<div class="srow">${viSay(p)}<button class="icon-btn cbtn" data-coach="${esc(p[0])}" data-mean="${esc(p[1])}" aria-label="${t('coachBtn')}">${ICON.mic.replace('<svg', '<svg width="18" height="18"')}</button></div>`).join('')}</div></section>
    <section class="lsec"><h2>${t('lsGrammar')}</h2><div class="gram">${L.grammar.map(g => `<div class="gcard"><h3>${esc(g.p)}</h3><p class="han">${esc(g.zh)}</p>${g.cmp ? `<p class="gcmp han"><b>${t('vsZh')}</b> ${esc(g.cmp)}</p>` : ''}<div class="slist">${g.ex.map(e => `<div class="srow">${viSay(e)}<button class="icon-btn cbtn" data-coach="${esc(e[0])}" data-mean="${esc(e[1])}" aria-label="${t('coachBtn')}">${ICON.mic.replace('<svg', '<svg width="18" height="18"')}</button></div>`).join('')}</div></div>`).join('')}</div></section>
    ${L.note ? `<section class="lsec"><h2>${t('lsNoteZh')}</h2><div class="tips">${L.note.map(([h, x]) => `<div><b class="han">${esc(h)}</b><p class="han">${esc(x)}</p></div>`).join('')}</div></section>` : ''}
    ${L.go ? `<section class="lsec"><a class="btn ghost" href="#${L.go}">${t('goSounds')}</a></section>` : ''}
    ${dlg ? `<section class="lsec"><h2>${t('lsApply')}</h2><button class="btn ghost" id="goTalk">${t('talk')}: ${esc(S.ui === 'zh' ? dlg.tz : dlg.t)}</button></section>` : ''}
    ${hwCard(L)}
    <section class="lsec"><button class="btn" id="ldone">${S.done[L.id] ? '✓ ' + t('lessonDone') : t('markDone')}</button></section></div>`;
  $$('[data-v]', main).forEach(b => b.onclick = () => speak(b.dataset.v, { lang: 'vi-VN' }));
  $$('[data-coach]', main).forEach(b => b.onclick = () => openCoach(b.dataset.coach, b.dataset.mean));
  $('#goTalk')?.addEventListener('click', () => { pendingTalk = dlg.id; location.hash = 'talk'; });
  $('#ldone').onclick = () => { S.done[L.id] = !S.done[L.id]; if (S.done[L.id]) addXP(30); save(); render(); };
}
/* bài khóa: pinyin bật/tắt, rê chuột / chạm vào từ để xem pinyin + nghĩa */
function kTextHTML(L) {
  const T = window.TEXTS_ZH?.[L.id]; if (!T) return '';
  const lw = new Set([...(L.words || []), ...String(L.w || '').split(/\s+/)].filter(Boolean));
  const tok = tk => tk.length === 1 ? esc(tk[0]) : `<span class="tw${lw.has(tk[0]) ? ' lw' : ''}" tabindex="0" data-py="${esc(tk[1])}" data-vi="${esc(tk[2])}"><ruby>${esc(tk[0])}<rt>${esc(tk[1])}</rt></ruby></span>`;
  const py = S.seen.kPy !== false, tr = S.seen.kTr !== false;
  return `<section class="lsec ktext${py ? '' : ' nopy'}${tr ? '' : ' notr'}" id="ktext"><div class="khead"><h2>${t('kT')}</h2><div class="ctrl">
      <label class="chk"><input type="checkbox" id="kPy" ${py ? 'checked' : ''}> Pinyin</label><label class="chk"><input type="checkbox" id="kTr" ${tr ? 'checked' : ''}> ${t('kTrans')}</label>
      <button class="btn soft sm" id="kAll">▶ ${t('kPlay')}</button></div></div>
    <p class="muted kp">${t('kP')}</p>
    <div class="kbox"><h3 class="kt han">${T.tt.map(tok).join('')}</h3><p class="kvi kvt">${esc(T.vi)}</p>
    ${T.s.map(([sp, toks, vi], i) => `<div class="kline" data-i="${i}">${sp ? `<span class="kspk han">${esc(sp)}</span>` : ''}<div class="kbody"><p class="kzh han">${toks.map(tok).join('')}</p><p class="kvi">${esc(vi)}</p></div><button class="icon-btn ksay" data-i="${i}" aria-label="${t('listen')}">🔊</button></div>`).join('')}</div>
    <div class="ktip" id="ktip" role="tooltip" hidden></div></section>`;
}
function wireKText(root, L) {
  const box = $('#ktext', root); if (!box) return; const T = TEXTS_ZH[L.id], tip = $('#ktip', box);
  const zhOf = i => T.s[i][1].map(x => x[0]).join('').replace(/\u200b/g, '');
  let cur = null;
  const show = el => { if (cur) cur.classList.remove('on'); cur = el; el.classList.add('on');
    tip.innerHTML = `<b class="han">${esc(el.firstChild.firstChild.textContent)}</b><span>${esc(el.dataset.py)}</span>${el.dataset.vi ? `<em>${esc(el.dataset.vi)}</em>` : ''}`; tip.hidden = false;
    const r = el.getBoundingClientRect(), b = box.getBoundingClientRect(); const tw = tip.offsetWidth;
    let x = r.left - b.left + r.width / 2 - tw / 2; x = Math.max(4, Math.min(x, b.width - tw - 4));
    tip.style.left = x + 'px'; tip.style.top = (r.top - b.top - tip.offsetHeight - 8) + 'px'; };
  const hide = () => { if (cur) cur.classList.remove('on'); cur = null; tip.hidden = true; };
  box.addEventListener('pointerover', e => { const w = e.target.closest('.tw'); if (w && e.pointerType === 'mouse') show(w); });
  box.addEventListener('pointerout', e => { const w = e.target.closest('.tw'); if (w && e.pointerType === 'mouse' && !w.contains(e.relatedTarget)) hide(); });
  box.addEventListener('focusin', e => { const w = e.target.closest('.tw'); if (w) show(w); });
  box.addEventListener('focusout', hide);
  box.addEventListener('click', e => { const w = e.target.closest('.tw'); if (w) { show(w); speak(w.firstChild.firstChild.textContent, { lang: 'zh-CN' }); } });
  $('#kPy', box).onchange = e => { S.seen.kPy = e.target.checked; save(); box.classList.toggle('nopy', !e.target.checked); };
  $('#kTr', box).onchange = e => { S.seen.kTr = e.target.checked; save(); box.classList.toggle('notr', !e.target.checked); };
  const mark = i => $$('.kline', box).forEach(x => x.classList.toggle('cur', +x.dataset.i === i));
  $$('.ksay', box).forEach(b => b.onclick = () => { mark(+b.dataset.i); speak(zhOf(+b.dataset.i), { lang: 'zh-CN', onend: () => mark(-1) }); });
  let run = 0;
  $('#kAll', box).onclick = () => { const id = ++run; const go = i => { if (id !== run || i >= T.s.length) { mark(-1); return; } mark(i); speak(zhOf(i), { lang: 'zh-CN', onend: () => setTimeout(() => go(i + 1), 500) }); }; go(0); };
  cleanup.push(() => { run++; });
}
const hwCard = L => `<section class="lsec hwcard card"><h2>${t('hwT')}</h2><p class="muted">${t('hwP')}</p>${S.hw?.[L.id] != null ? `<p style="margin-top:6px">${t('hwBest')}: <b>${S.hw[L.id]}%</b></p>` : ''}<a class="btn" href="#hw-${L.id}" style="margin-top:12px">${t(S.hw?.[L.id] != null ? 'hwAgain' : 'hwStart')}</a></section>`;

/* ---------- bài tập về nhà: tạo từ chính nội dung bài, mỗi lần làm một đề mới ---------- */
function vHomework(main, id) {
  const zhC = !!(window.LESSONS_ZH || []).find(x => x.id === id), L = zhC ? LESSONS_ZH.find(x => x.id === id) : (window.LESSONS_VI || []).find(x => x.id === id);
  if (!L) { location.hash = 'lessons'; return; }
  const lang = zhC ? 'zh-CN' : 'vi-VN';
  /* cặp [mục tiêu, nghĩa] */
  const words = zhC ? L.words.map(z => V.find(w => w.zh === z)).filter(Boolean).map(w => [w.zh, S.ui === 'en' ? w.en : w.vi, w.py]) : L.vocab.map(([v, z]) => [v, z]);
  const sents = (zhC ? L.phrases.concat(L.grammar.flatMap(g => g.ex.filter(e => /^[㐀-鿿]/.test(e[0])))) : L.phrases.concat(L.grammar.flatMap(g => g.ex))).filter(p => p[0] && p[1] && !/[|]/.test(p[0]));
  const grammarOf = s => L.grammar.find(g => g.ex.some(e => e[0] === s[0]));
  const showT = s => zhC ? ruby(s) : colorVi(s), cls = zhC ? 'han' : '';
  const tokensOf = s => zhC ? [...new Intl.Segmenter('zh', { granularity: 'word' }).segment(s.replace(/[，。？！、,.!?]/g, ''))].filter(x => x.isWordLike).map(x => x.segment) : s.replace(/[,.!?…]/g, '').split(/\s+/).filter(Boolean);
  const norm = s => String(s).normalize('NFC').toLowerCase().replace(/[\s，。？！、,.!?…'"“”]/g, '');
  const Q = [];
  const W = shuffle(words), Sx = shuffle(sents);
  W.slice(0, 3).forEach(w => Q.push({ k: 'mean', w }));
  W.slice(3, 5).forEach(w => Q.push({ k: 'listen', w }));
  Sx.filter(s => words.some(w => s[0].includes(w[0]) && w[0].length < s[0].length)).slice(0, 2).forEach(s => Q.push({ k: 'cloze', s, w: words.filter(w => s[0].includes(w[0]) && w[0].length < s[0].length).sort((a, b) => b[0].length - a[0].length)[0] }));
  Sx.filter(s => tokensOf(s[0]).length >= 3 && tokensOf(s[0]).length <= 9).slice(0, 2).forEach(s => Q.push({ k: 'order', s }));
  Sx.slice(2, 4).forEach(s => Q.push({ k: 'trans', s }));
  W.slice(5, 7).forEach(w => Q.push({ k: 'type', w }));
  const quiz = shuffle(Q).slice(0, 12);
  let i = 0, score = 0;
  const head = () => `<a class="btn soft sm" href="#lesson-${L.id}">‹ ${esc(zhC ? L.t : (S.ui === 'zh' ? L.tz : L.t))}</a><div class="page-head" style="margin-top:14px"><h1>${t('hwT')}</h1><p>${t('hwP')}</p></div><div class="hwbar"><i style="width:${i / quiz.length * 100}%"></i></div><p class="muted" style="margin:6px 0 14px">${i + 1} / ${quiz.length}</p>`;
  const finish = () => {
    const pct = Math.round(score / quiz.length * 100); S.hw ||= {}; S.hw[L.id] = Math.max(S.hw[L.id] || 0, pct); addXP(pct >= 80 ? 25 : 10); save();
    main.innerHTML = `<div class="page wrap">${head().replace(/<div class="hwbar">.*$/s, '')}<div class="card hwdone"><b class="${pct >= 80 ? 'g' : pct >= 50 ? 'm' : 'b'}">${pct}%</b><p>${t(pct >= 80 ? 'hwGreat' : pct >= 50 ? 'hwOk' : 'hwMore')}</p><div class="ctrl" style="justify-content:center;margin-top:14px"><button class="btn" id="again">${t('hwAgain')}</button><a class="btn soft" href="#lesson-${L.id}">${t('lessons')}</a></div></div></div>`;
    $('#again').onclick = () => vHomework(main, id);
  };
  const feedback = (ok, right, extra = '') => {
    if (ok) score++;
    const g = extra;
    $('#hwfb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? t('right') : t('wrong')}</b> ${ok ? '' : `<span class="${cls}">${esc(right)}</span>`}${g}</div><button class="btn" id="hwn">${t(i + 1 < quiz.length ? 'next' : 'hwFinish')}</button>`;
    $$('#hwq button, #hwq input').forEach(x => { if (x.id !== 'hwn') x.disabled = true; });
    $('#hwn').onclick = () => { i++; i < quiz.length ? show() : finish(); }; $('#hwn').focus();
  };
  const why = s => { const g = s && grammarOf(s); return g ? `<p class="hwwhy"><b>${esc(g.p)}</b> · <span class="${zhC ? '' : 'han'}">${esc(zhC ? g.vi : g.zh)}</span></p>` : ''; };
  const mc = (prompt, opts, right, onDone, sayIt) => {
    $('#hwq').innerHTML = `${prompt}<div class="hwopts">${opts.map((o, k) => `<button class="btn soft" data-k="${k}">${o.html}</button>`).join('')}</div><div id="hwfb"></div>`;
    $$('#hwq [data-k]').forEach(b => b.onclick = () => { const k = +b.dataset.k, ok = k === right; b.classList.add(ok ? 'ok' : 'bad'); $(`#hwq [data-k="${right}"]`).classList.add('ok'); onDone(ok); sayIt?.(); });
  };
  function show() {
    const q = quiz[i]; main.innerHTML = `<div class="page wrap hw">${head()}<div class="card hwq" id="hwq"></div></div>`;
    const others = (pool, cur, n, f) => pick(pool.filter(x => f(x) !== f(cur)), n);
    if (q.k === 'mean') { const ops = shuffle([q.w, ...others(words, q.w, 3, x => x[1])]); mc(`<p class="prompt">${t('hwMean')}</p><div class="big ${cls}" style="font-size:40px">${showT(q.w[0])}</div>`, ops.map(o => ({ html: `<span class="${zhC ? '' : 'han'}">${esc(o[1])}</span>` })), ops.indexOf(q.w), ok => feedback(ok, q.w[1]), () => speak(q.w[0], { lang })); }
    if (q.k === 'listen') { const ops = shuffle([q.w, ...others(words, q.w, 3, x => x[0])]); mc(`<p class="prompt">${t('hwListen')}</p><button class="icon-btn play" id="hwp">${ICON.play}</button>`, ops.map(o => ({ html: `<span class="${cls}">${esc(o[0])}</span>` })), ops.indexOf(q.w), ok => feedback(ok, q.w[0] + ' · ' + q.w[1])); $('#hwp').onclick = () => speak(q.w[0], { lang }); setTimeout(() => speak(q.w[0], { lang }), 300); }
    if (q.k === 'cloze') { const blank = q.s[0].replace(q.w[0], '＿＿'), ops = shuffle([q.w, ...others(words, q.w, 3, x => x[0])]); mc(`<p class="prompt">${t('hwCloze')}</p><div class="${cls}" style="font-size:26px;line-height:1.7">${esc(blank)}</div><p class="muted ${zhC ? '' : 'han'}">${esc(q.s[1])}</p>`, ops.map(o => ({ html: `<span class="${cls}">${esc(o[0])}</span>` })), ops.indexOf(q.w), ok => feedback(ok, q.s[0], why(q.s)), () => speak(q.s[0], { lang })); }
    if (q.k === 'trans') { const ops = shuffle([q.s, ...others(sents, q.s, 2, x => x[0])]); mc(`<p class="prompt">${t('hwTrans')}</p><div class="${zhC ? '' : 'han'}" style="font-size:22px">${esc(q.s[1])}</div>`, ops.map(o => ({ html: `<span class="${cls}">${esc(o[0])}</span>` })), ops.indexOf(q.s), ok => feedback(ok, q.s[0], why(q.s)), () => speak(q.s[0], { lang })); }
    if (q.k === 'order') {
      const toks = tokensOf(q.s[0]); let pickd = [];
      $('#hwq').innerHTML = `<p class="prompt">${t('hwOrder')}</p><p class="${zhC ? '' : 'han'}" style="font-size:19px">${esc(q.s[1])}</p><div class="hwans ${cls}" id="hwa"></div><div class="hwtoks ${cls}" id="hwt">${shuffle(toks.map((x, k) => [x, k])).map(([x, k]) => `<button class="btn soft" data-k="${k}">${esc(x)}</button>`).join('')}</div><button class="btn" id="hwc">${t('check')}</button><div id="hwfb"></div>`;
      $('#hwt').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; pickd.push(+b.dataset.k); b.disabled = true; $('#hwa').innerHTML += `<span>${esc(toks[+b.dataset.k])}</span>`; };
      $('#hwa').onclick = () => { pickd = []; $('#hwa').innerHTML = ''; $$('#hwt button').forEach(x => x.disabled = false); };
      $('#hwc').onclick = () => { const ok = norm(pickd.map(k => toks[k]).join('')) === norm(toks.join('')); feedback(ok, q.s[0], why(q.s)); speak(q.s[0], { lang }); };
    }
    if (q.k === 'type') {
      $('#hwq').innerHTML = `<p class="prompt">${t(zhC ? 'hwTypeZh' : 'hwTypeVi')}</p><div class="${zhC ? '' : 'han'}" style="font-size:24px">${esc(q.w[1])}</div><form id="hwf" class="chatf" style="margin-top:12px"><input id="hwi" autocomplete="off" class="${cls}" lang="${zhC ? 'zh' : 'vi'}"><button class="btn sm">${t('check')}</button></form><div id="hwfb"></div>`;
      $('#hwi').focus();
      $('#hwf').onsubmit = e => { e.preventDefault(); const v = $('#hwi').value; const py = q.w[2] ? norm(q.w[2]).normalize('NFD').replace(/[̀-ͯ]/g, '') : ''; const vv = norm(v).normalize('NFD').replace(/[̀-ͯ]/g, '');
        const ok = norm(v) === norm(q.w[0]) || (zhC && py && vv === py); const near = !zhC && !ok && vv === norm(q.w[0]).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd') ;
        feedback(ok, q.w[0] + (q.w[2] ? ' · ' + q.w[2] : ''), near ? `<p class="hwwhy">${t('hwMarks')}</p>` : ''); speak(q.w[0], { lang }); };
    }
  }
  show();
}

/* ---------- luyện dịch Việt ⇄ Trung ---------- */
(window.ADV_VI || []).forEach(x => { x.zs = window.ADV_VI_ZH?.[x.id] || null; x.tz = window.ADV_VI_ZT?.[x.id] || x.title; });
const trNorm = s => String(s || '').normalize('NFC').toLowerCase().replace(/[\s，。？！、,.!?…；;：:'"“”（）()\-–—]/g, '');
const dice = (a, b) => { const g = s => { const m = new Map(); for (let i = 0; i < s.length - 1; i++) { const k = s.slice(i, i + 2); m.set(k, (m.get(k) || 0) + 1); } return m; }; if (a.length < 2 || b.length < 2) return a === b ? 1 : 0; const A = g(a), B = g(b); let n = 0; A.forEach((v, k) => n += Math.min(v, B.get(k) || 0)); return 2 * n / (a.length - 1 + b.length - 1); };
const viTok = s => String(s || '').normalize('NFC').toLowerCase().split(/[^a-zà-ỹđ0-9]+/).filter(Boolean);
const diceW = (a, b) => { const A = viTok(a), B = viTok(b); if (!A.length || !B.length) return 0; const m = new Map(); B.forEach(x => m.set(x, (m.get(x) || 0) + 1)); let n = 0; A.forEach(x => { if (m.get(x)) { n++; m.set(x, m.get(x) - 1); } }); return 2 * n / (A.length + B.length); };
function trItems() {
  const zhC = isZh();
  const hsk2 = { id: 'hsk2', dir: 'vi-zh', lv: 'HSK 2', topic: 'Câu ngắn · 短句', title: t('trHsk2T'), n: (window.TRANS_HSK2 || []).length };
  const v79 = (window.ADV_VI || []).map(x => ({ id: x.id, dir: 'vi-zh', lv: x.lv, topic: x.topic, title: x.title, n: x.s.length }));
  const z = (window.ADV_ZH || []).map(x => ({ id: x.id, dir: 'zh-vi', lv: x.lv, topic: x.topic, title: S.ui === 'zh' ? x.tz : x.title, n: x.s.length }));
  const r79 = (window.ADV_VI || []).filter(x => x.zs).map(x => ({ id: 'r' + x.id.slice(1), dir: 'zh-vi', lv: x.lv, topic: x.topic, title: S.ui === 'zh' ? x.tz : x.title, n: x.s.length }));
  return zhC ? [hsk2, ...v79, ...z, ...r79] : [...z, ...r79, ...v79, hsk2];
}
function vTranslate(main) {
  const id = location.hash.startsWith('#tr-') ? location.hash.slice(4) : null;
  S.tr ||= {};
  if (id) return trDo(main, id);
  const items = trItems(); let dir = S.seen.trDir || 'all', topic = 'all';
  const topics = [...new Set(items.map(x => x.topic.split(' · ')[0]))];
  const draw = () => {
    const list = items.filter(x => (dir === 'all' || x.dir === dir) && (topic === 'all' || x.topic.startsWith(topic)));
    $('#trl').innerHTML = list.map(x => `<a class="lcard" href="#tr-${x.id}"><span class="ln">${x.dir === 'vi-zh' ? 'Việt → 中文' : '中文 → Việt'} · ${esc(x.lv)}</span><b class="${x.dir === 'zh-vi' && S.ui === 'zh' ? 'han' : ''}">${esc(x.title)}</b><span class="lmeta">${esc(x.topic)} · ${x.n} ${t('sentences')}${S.tr[x.id] != null ? ` · ${t('hwBest')} ${S.tr[x.id]}%` : ''}</span></a>`).join('');
  };
  main.innerHTML = `<div class="page wrap"><div class="page-head"><h1>${t('trT')}</h1><p>${t('trP')}</p></div>
    <div class="chips" id="trd" style="margin-bottom:8px">${[['all', t('all')], ['vi-zh', 'Việt → 中文'], ['zh-vi', '中文 → Việt']].map(([k, l]) => `<button data-k="${k}" aria-pressed="${k === dir}">${l}</button>`).join('')}</div>
    <div class="chips" id="trt" style="margin-bottom:16px"><button data-k="all" aria-pressed="true">${t('all')}</button>${topics.map(k => `<button data-k="${esc(k)}" aria-pressed="false">${esc(k)}</button>`).join('')}</div>
    <div class="lgrid" id="trl"></div></div>`;
  $('#trd').onclick = e => { const b = e.target.closest('button'); if (!b) return; dir = S.seen.trDir = b.dataset.k; save(); $$('#trd button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); };
  $('#trt').onclick = e => { const b = e.target.closest('button'); if (!b) return; topic = b.dataset.k; $$('#trt button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); };
  draw();
}
function trDo(main, id) {
  let task;
  if (id === 'hsk2') task = { dir: 'vi-zh', title: t('trHsk2T'), lv: 'HSK 2', items: shuffle(TRANS_HSK2).slice(0, 10).map(([src, refs, keys]) => ({ src, refs, keys })), hints: null };
  else if (id.startsWith('v79')) { const x = ADV_VI.find(p => p.id === id); task = { dir: 'vi-zh', title: x.title, lv: x.lv, topic: x.topic, items: x.s.map((src, i) => x.zs ? { src, refs: [x.zs[i]] } : { src }), hints: x.h.map(([v, z, p]) => ({ v, z, p })) }; }
  else if (id.startsWith('r79')) { const x = ADV_VI.find(p => p.id === 'v' + id.slice(1)); task = { dir: 'zh-vi', title: S.ui === 'zh' ? x.tz : x.title, lv: x.lv, topic: x.topic, items: x.zs.map((src, i) => ({ src, refs: [x.s[i]] })), hints: x.h.map(([v, z, p]) => ({ v, z, p })) }; }
  else { const x = ADV_ZH.find(p => p.id === id); task = { dir: 'zh-vi', title: S.ui === 'zh' ? x.tz : x.title, lv: x.lv, topic: x.topic, items: x.s.map(([src, ref]) => ({ src, refs: [ref] })), hints: x.h.split(/\s*·\s*/).map(p => { const [z, v] = p.split('='); return { z, v, p: pyAll(z).map(o => o.pinyin).join(' ') }; }) }; }
  const toZh = task.dir === 'vi-zh', results = [];
  main.innerHTML = `<div class="page wrap trdo"><a class="btn soft sm" href="#translate">‹ ${t('trT')}</a>
    <div class="page-head" style="margin-top:14px"><p class="muted">${toZh ? 'Việt → 中文' : '中文 → Việt'} · ${esc(task.lv)}${task.topic ? ' · ' + esc(task.topic) : ''}</p><h1 class="${toZh ? '' : 'han'}">${esc(task.title)}</h1><p>${t(toZh ? 'trHowZh' : 'trHowVi')}</p></div>
    ${task.hints ? `<section class="lsec"><div class="ctrl" style="justify-content:space-between"><h2>${t('trHints')}</h2><button class="linkbtn" id="trAll">${t('trShowAll')}</button></div><p class="muted" style="font-size:15px">${t('trHintsP')}</p><div class="trhints" id="trh">${task.hints.map((h, i) => `<button class="trhint" data-i="${i}" aria-pressed="false"><span class="q">${esc(toZh ? h.v : h.z)}</span><span class="a ${toZh ? 'han' : ''}">${esc(toZh ? h.z : h.v)}${toZh && h.p ? `<small>${esc(h.p)}</small>` : ''}</span></button>`).join('')}</div></section>` : ''}
    <section class="lsec"><div class="trlist">${task.items.map((it, i) => `<div class="tritem card" data-i="${i}"><p class="trsrc ${toZh ? '' : 'han'}"><b>${i + 1}.</b> ${toZh ? esc(it.src) : ruby(it.src)}</p>
      ${it.keys ? `<button class="linkbtn trk" data-i="${i}">${t('trStruct')}</button><p class="trkeys" hidden>${it.keys.map(k => `<span class="pill">${esc(k[1])}</span>`).join(' ')}</p>` : ''}
      <textarea class="trin ${toZh ? 'han' : ''}" rows="2" lang="${toZh ? 'zh' : 'vi'}" placeholder="${t(toZh ? 'trPhZh' : 'trPhVi')}"></textarea><div class="trfb"></div></div>`).join('')}</div>
      <button class="btn" id="trSub" style="margin-top:16px">${t('trSubmit')}</button><div id="trSum"></div></section></div>`;
  $$('#trh .trhint').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', 'true'));
  $('#trAll')?.addEventListener('click', () => $$('#trh .trhint').forEach(b => b.setAttribute('aria-pressed', 'true')));
  $$('.trk').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); });
  const grade = (it, ans) => {
    const out = { score: 0, notes: [] }; const a = trNorm(ans);
    if (!a) { out.notes.push(t('trEmpty')); return out; }
    let sim = 0;
    if (it.refs) sim = Math.max(...it.refs.map(r => toZh ? dice(a, trNorm(r)) : diceW(ans, r)));
    let keyOk = 1;
    if (it.keys) { let ok = 0; it.keys.forEach(([re, st, why]) => { if (new RegExp(re).test(ans.replace(/\s/g, ''))) ok++; else out.notes.push(`<b>${esc(st)}</b> — ${esc(why)}`); }); keyOk = ok / it.keys.length; }
    /* từ gợi ý xuất hiện trong câu nguồn → nên có trong bản dịch */
    const need = (task.hints || []).filter(h => (toZh ? it.src.toLowerCase().includes(h.v.toLowerCase().split(/[(/]/)[0].trim()) : it.src.includes(h.z)));
    const used = need.filter(h => toZh ? h.z.split(/\s*\/\s*/).some(z => ans.includes(z.trim())) : viTok(h.v.split(/[,(]/)[0]).every(w => viTok(ans).includes(w)));
    need.filter(h => !used.includes(h)).forEach(h => out.notes.push(`${t('trUse')} <b class="${toZh ? 'han' : ''}">${esc(toZh ? h.z : h.v)}</b> (${esc(toZh ? h.v : h.z)})`));
    const cov = need.length ? used.length / need.length : 1;
    if (toZh && !/[㐀-鿿]/.test(ans)) out.notes.unshift(t('trNotZh'));
    if (it.refs && it.keys) out.score = Math.round((.55 * keyOk + .45 * Math.min(1, sim / .8)) * 100);
    else if (it.refs) out.score = Math.round((.7 * Math.min(1, sim / .75) + .3 * cov) * 100);
    else { const ratio = [...a].filter(c => /[㐀-鿿]/.test(c)).length / Math.max(1, viTok(it.src).length); out.score = Math.round((.75 * cov + .25 * Math.min(1, ratio / .6)) * 100); if (ratio < .35) out.notes.push(t('trShort')); }
    if (toZh && !/[㐀-鿿]/.test(ans)) out.score = Math.min(out.score, 10);
    return out;
  };
  $('#trSub').onclick = () => {
    let total = 0;
    $$('.tritem').forEach(box => {
      const it = task.items[+box.dataset.i], ans = $('.trin', box).value.trim(), g = grade(it, ans); total += g.score;
      const lvl = g.score >= 85 ? 'ok' : g.score >= 55 ? 'mid' : 'no';
      $('.trfb', box).innerHTML = `<div class="trres ${lvl}"><b>${g.score}%</b> ${t(lvl === 'ok' ? 'trGood' : lvl === 'mid' ? 'trMid' : 'trBad')}</div>${g.notes.length ? `<ul class="trnotes">${g.notes.map(n => `<li>${n}</li>`).join('')}</ul>` : ''}${it.refs ? `<p class="trref"><span class="muted">${t('trRef')}</span> <span class="${toZh ? 'han' : ''}">${it.refs.map(esc).join(' <span class="muted">/</span> ')}</span></p>` : `<p class="muted" style="font-size:14px">${t('trNoRef')}</p>`}${toZh ? '' : ''}`;
      const k = box.querySelector('.trkeys'); if (k) k.hidden = false;
    });
    const pct = Math.round(total / task.items.length); S.tr[id] = Math.max(S.tr[id] || 0, pct); addXP(pct >= 80 ? 20 : 8); save();
    $('#trSum').innerHTML = `<div class="card hwdone" style="margin-top:16px"><b class="${pct >= 80 ? 'g' : pct >= 55 ? 'm' : 'b'}">${pct}%</b><p>${t('trSumP')}</p><div class="ctrl" style="justify-content:center"><button class="btn" id="trAgain">${t(id === 'hsk2' ? 'hwAgain' : 'trRetry')}</button><a class="btn soft" href="#translate">${t('trT')}</a></div></div>`;
    $('#trAgain').onclick = () => trDo(main, id); $('#trSum').scrollIntoView({ behavior: 'smooth' });
  };
}

/* ---------- learn to sing ---------- */
function parseLRC(txt) {
  const out = [];
  for (const raw of String(txt || '').split(/\r?\n/)) {
    const stamps = [...raw.matchAll(/\[(\d{1,2}):(\d{1,2}(?:[.:]\d{1,3})?)\]/g)];
    const text = raw.replace(/\[[^\]]*\]/g, '').trim();
    if (!text || /^(作词|作曲|编曲|制作|监制|演唱|词|曲|混音|录音|和声|出品|OP|SP)\s*[:：]/i.test(text) || /^[^\s:：]{1,8}\s*[:：]\s*\S/.test(text) && stamps.length && +stamps[0][1] === 0 && parseFloat(stamps[0][2]) < 15) continue;
    if (stamps.length) stamps.forEach(m => out.push({ t: +m[1] * 60 + parseFloat(m[2].replace(':', '.')), a: text }));
    else if (!/^\[/.test(raw.trim())) out.push({ t: null, a: text });
  }
  return out.sort((x, y) => (x.t ?? 1e9) - (y.t ?? 1e9));
}
function loadYT() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  return loadYT.p ||= new Promise((res, rej) => {
    window.onYouTubeIframeAPIReady = () => res(window.YT);
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = rej; document.head.append(s);
  });
}
function vSing(main) {
  const zhT = isZh();
  let song = null, P = null, raf, loop = null, alive = true, whole = false, curLine = -2, curToks = [], ttsI = -1, ttsT0 = 0, ttsDur = 0, lastRes = null;
  cleanup.push(() => { alive = false; cancelAnimationFrame(raf); P?.destroy(); stopSpeak(); });
  const sampleSong = { id: 'sample', title: t('sample'), tts: true, start_sec: 0, offset_ms: 0, lines: SAMPLE_SONG.lines.map(([z, v, vt]) => ({ t: null, a: zhT ? z : vt, b: zhT ? v : z.split('/').map(x => x.split('=')[0].trim()).join('') })) };
  const tokens = a => {
    let parts;
    if (a.includes('/') || a.includes('=')) parts = a.split(a.includes('/') ? '/' : /\s+/);
    else if (zhT || isZhText(a)) { const s = a.replace(/[，。？！、,.!?\s]/g, ''); try { parts = [...new Intl.Segmenter('zh', { granularity: 'word' }).segment(s)].filter(x => x.isWordLike).map(x => x.segment); } catch { parts = [...s]; } }
    else parts = a.split(/\s+/);
    return parts.map(p => p.trim()).filter(Boolean).map(p => {
      const [w, m0] = p.split('='); const word = w.trim();
      const hit = isZhText(word) ? V.find(x => x.zh === word) : V.find(x => x.vi.toLowerCase() === word.toLowerCase().replace(/[.,!?]/g, ''));
      const m = (m0 || '').trim() || (hit ? (isZhText(word) ? (S.ui === 'en' ? hit.en : hit.vi) : hit.zh) : '');
      return { w: word, py: isZhText(word) ? pyAll(word).filter(o => o.isZh).map(o => o.pinyin).join('') : '', m };
    });
  };
  main.innerHTML = `<div class="kpage">
    <div class="wrap shead"><div class="page-head" style="margin:24px 0 12px"><h1>${t('sing')}</h1><p>${t('singP')}</p></div>
      <form class="sfind" id="sf"><input id="sq" type="search" autocomplete="off" placeholder="${t('singPh')}" aria-label="${t('singPh')}"><button class="btn" type="submit">${t('find')}</button></form>
      <p class="sstate muted" id="sst" aria-live="polite"></p><div id="sres"></div></div>
    <section class="kstage" id="kstage">
      <div class="ksky" aria-hidden="true"><svg viewBox="0 0 400 300" preserveAspectRatio="none"><path d="M0 196 L0 188 Q14 180 22 186 L30 172 L36 184 Q52 176 60 182 L72 166 L80 182 Q96 172 108 180 L118 170 L126 182 Q150 178 170 184 L196 186 L230 184 Q252 178 266 182 L280 160 L290 180 Q306 174 318 182 L330 168 L338 180 Q356 174 372 182 L386 170 L400 182 L400 196Z" fill="#1b2433"/><rect x="0" y="196" width="400" height="104" fill="url(#kw)"/><path d="M0 200 L400 200" stroke="rgba(255,214,186,.5)" stroke-width="1"/><defs><linearGradient id="kw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a63"/><stop offset=".25" stop-color="#6d7488"/><stop offset="1" stop-color="#232c3d"/></linearGradient></defs></svg></div>
      <div class="kvideo" id="kvid" hidden><div id="ytp"></div></div>
      <div class="kcard" aria-live="polite"><svg class="knote" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg><div class="kline" id="kline"></div><div class="ktr" id="ktr"></div></div>
      <div class="kchips" id="kchips"></div>
      <div class="kbar">
        <button class="icon-btn play" id="kp" aria-label="${t('listen')}">${ICON.play}</button>
        <span class="speed" id="ksp">${[.5, .75, 1].map(r => `<button data-r="${r}" aria-pressed="${r === 1}">${r}×</button>`).join('')}</span>
        <span class="speed" id="kview">${[['full', 'modeFull'], ['hide-py', 'modeNoPy'], ['hide-tr', 'modeNoTr'], ['hide-all', 'modeMem']].map(([k, l]) => `<button data-v="${k}" aria-pressed="${k === 'full'}">${t(l)}</button>`).join('')}</span>
        <span id="ktime" class="ktime"></span>
      </div>
    </section>
    <div class="wrap kside">
      <div class="ctrl" style="justify-content:space-between;margin:24px 0 10px"><h3 id="stitle">${t('lyrics')}</h3>
        <span class="ctrl"><span class="speed" id="kseg"><button data-w="0" aria-pressed="true">${t('seg60')}</button><button data-w="1" aria-pressed="false">${t('segAll')}</button></span>
        <span class="speed" id="koff"><button data-sync="1">${t('syncBtn')}</button><button data-d="-500">−0.5s</button><button data-d="500">+0.5s</button></span></span></div>
      <p class="muted" style="font-size:14px;margin-bottom:10px">${t('lineHelp')}</p>
      <div class="slist" id="klist"></div>
      <div class="newwords" id="nw"></div></div></div>`;
  const stage = $('#kstage'), kline = $('#kline'), ktr = $('#ktr'), kchips = $('#kchips'), sst = $('#sst');
  /* ---- display ---- */
  const showLine = i => {
    if (i === curLine) return; curLine = i;
    $$('.kitem').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    if (i < 0 || !song) { kline.innerHTML = `<span class="kidle">${esc(song?.title || '')}</span>`; ktr.textContent = song?.artist || ''; kchips.innerHTML = ''; curToks = []; return; }
    const l = song.lines[i]; curToks = tokens(l.a);
    kline.innerHTML = curToks.map((k, j) => `<span class="kw" data-j="${j}"><span class="kpy">${esc(k.py)}</span><span class="kh ${isZhText(k.w) ? 'han' : ''}">${esc(k.w)}<i class="kmark"></i></span></span>`).join('');
    ktr.textContent = l.b || ''; kchips.innerHTML = '';
  };
  const fillLine = k => {
    const total = curToks.reduce((s, x) => s + [...x.w].length, 0) || 1; let acc = 0;
    $$('.kw', kline).forEach((el, j) => {
      const n = [...curToks[j].w].length; const a = acc / total, b = (acc + n) / total; acc += n;
      const f = Math.max(0, Math.min(1, (k - a) / (b - a)));
      el.style.setProperty('--f', f); el.classList.toggle('sung', f > 0);
      if (f > 0 && !el.dataset.chip && curToks[j].m) { el.dataset.chip = 1; const c = document.createElement('button'); c.className = 'kchip'; c.innerHTML = `<b class="${isZhText(curToks[j].w) ? 'han' : ''}">${esc(curToks[j].w)}</b><span>${esc(curToks[j].m)}</span>`; c.onclick = () => speak(curToks[j].w, { lang: isZhText(curToks[j].w) ? 'zh-CN' : 'vi-VN' }); kchips.append(c); }
    });
  };
  const paintList = () => {
    $('#stitle').textContent = song ? `${song.title}${song.artist ? ' · ' + song.artist : ''}` : t('lyrics');
    const st = song.start_sec || 0;
    $('#klist').innerHTML = song.lines.map((l, i) => { const inSeg = whole || l.t == null || (l.t >= st - .01 && l.t < st + 60); const tk = tokens(l.a); return `<div class="kitem-row ${inSeg ? '' : 'out'}"><button class="sline kitem" data-i="${i}"><span class="t ${isZhText(l.a) ? 'han' : ''}">${isZhText(l.a) ? tk.map(x => `<ruby>${esc(x.w)}<rt>${esc(x.py)}</rt></ruby>`).join('') : esc(tk.map(x => x.w).join(' '))}</span><span class="s">${l.t != null ? fmt(l.t) + ' · ' : ''}${esc(l.b || '')}</span></button>${l.t != null && !song.tts ? `<button class="icon-btn" data-start="${i}" aria-label="${t('setStart')}" title="${t('setStart')}">${ICON.flag}</button>` : ''}</div>`; }).join('');
    /* new words of this song, with meaning; words already in the course are marked */
    const seen = new Map();
    song.lines.forEach(l => tokens(l.a).forEach(x => { if (x.m && isZhText(x.w) && !seen.has(x.w)) seen.set(x.w, x); }));
    const ws = [...seen.values()];
    $('#nw').innerHTML = ws.length && !song.tts ? `<h3 style="margin:28px 0 12px">${t('songWords')} <span class="muted" style="font-size:15px;font-weight:400">${ws.length}</span></h3><div class="words">${ws.map(x => { const inV = V.find(v => v.zh === x.w); return `<button class="word" data-w="${esc(x.w)}"><span class="w han">${colorHan(x.w)}</span><span class="r">${colorPy(x.w)}</span><span class="m">${esc(x.m)}</span>${inV ? `<span class="hv">${t('inCourse')}</span>` : ''}</button>`; }).join('')}</div>` : '';
    $$('#nw .word').forEach(b => b.onclick = () => { const v = V.find(x => x.zh === b.dataset.w); v ? openWord(v) : speak(b.dataset.w, { lang: 'zh-CN' }); });
  };
  let syncing = false;
  const offKey = () => 'cq-off:' + song.video_id;
  const saveOff = () => { try { localStorage.setItem(offKey(), String(song.offset_ms || 0)); } catch {} };
  const offS = () => (song?.offset_ms || 0) / 1000;
  /* ---- players ---- */
  let lastBuild = null, ytErrShown = false;
  const ytReach = () => (vSing.ytp ||= Promise.race([loadYT().then(() => true, () => false), new Promise(r => setTimeout(() => r(false), 6000))])).then(ok => { if (!ok) vSing.ytp = null; return ok; });
  const ytPlayer = async (videoId, start) => {
    const YT = await Promise.race([loadYT(), new Promise((_, rej) => setTimeout(() => rej(new Error('yt-timeout')), 9000))]);
    $('#kvid').hidden = false; $('#kvid').innerHTML = '<div id="ytp"></div>';
    return new Promise((res, rej) => {
      const to = setTimeout(() => rej(new Error('yt-timeout')), 12000);
      const yp = new YT.Player('ytp', { videoId, playerVars: { playsinline: 1, rel: 0, start: Math.floor(start), controls: 1 }, events: {
        onReady: () => { clearTimeout(to); res(wrapYT(yp)); },
        onError: e => { clearTimeout(to); onYtError(e.data, videoId); },
        onStateChange: e => { if (e.data === 1) { $('#kp').innerHTML = ICON.stop; tick(); } else if (e.data === 2 || e.data === 0) $('#kp').innerHTML = ICON.play; } } });
    });
  };
  /* video không cho nhúng / bị xóa: thử video khác cùng bài; hết video thì chạy lời theo đồng hồ */
  const onYtError = (code, videoId) => {
    if (!alive || !lastBuild) return;
    const { res, vi, li, input } = lastBuild, nextI = res.videos.findIndex((v, i) => i > vi && v.videoId !== videoId);
    if ([2, 5, 100, 101, 150, 153].includes(code) && nextI >= 0) { toast(t('ytTryNext')); build(res, nextI, li, input); return; }
    if ((res.netease || []).length) { toast(t('toNe')); buildNe(res, 0, input); return; }
    useClock(videoId);
  };
  const useClock = videoId => {
    if (!song) return; P?.destroy();
    $('#kvid').hidden = false;
    $('#kvid').innerHTML = `<div class="ytoff"><p>${t('ytOffP')}</p><div class="ctrl">${videoId && !String(videoId).startsWith('ne') ? `<a class="btn soft sm" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${esc(videoId)}">${t('openYT')}</a>` : ''}<button class="btn sm" id="clockGo">${t('clockGo')}</button></div></div>`;
    $('#clockGo').onclick = () => { clockArmed = true; P.play(); };
    let t0 = 0, acc = (song.start_sec || 0), run = false, rate = 1, clockArmed = false;
    P = { clock: true, play: () => { if (!clockArmed) { toast(t('noMusic')); return; } if (!run) { run = true; t0 = performance.now(); $('#kp').innerHTML = ICON.stop; tick(); } }, pause: () => { if (run) { acc += (performance.now() - t0) / 1000 * rate; run = false; $('#kp').innerHTML = ICON.play; } },
      time: () => acc + (run ? (performance.now() - t0) / 1000 * rate : 0), seek: x => { acc = x; t0 = performance.now(); }, rate: r => { if (run) { acc += (performance.now() - t0) / 1000 * rate; t0 = performance.now(); } rate = r; },
      paused: () => !run, duration: () => 0, destroy: () => { run = false; } };
    if (!ytErrShown) { ytErrShown = true; toast(t('ytOff2')); }
    tick();
  };
  const wrapYT = yp => ({ play: () => yp.playVideo(), pause: () => yp.pauseVideo(), time: () => yp.getCurrentTime?.() || 0, seek: s => yp.seekTo(s, true), rate: r => yp.setPlaybackRate(r), paused: () => yp.getPlayerState?.() !== 1, duration: () => yp.getDuration?.() || 0, destroy: () => { try { yp.destroy(); } catch {} } });
  /* ---- timing loop ---- */
  const ends = () => song.lines.map((l, i) => song.lines[i + 1]?.t ?? (l.t != null ? l.t + 6 : 0));
  const tick = () => {
    cancelAnimationFrame(raf); if (!alive || !song) return;
    if (song.tts) { if (ttsI >= 0) { showLine(ttsI); fillLine(Math.min(1, (performance.now() - ttsT0) / ttsDur)); raf = requestAnimationFrame(tick); } return; }
    if (!P) return;
    const now = P.time() - (song.offset_ms || 0) / 1000, E = ends(), st = song.start_sec || 0;
    if (!whole && P.time() >= st + offS() + 60) { P.pause(); P.seek(st + offS()); }
    if (loop && now >= loop[1]) P.seek(loop[0] + (song.offset_ms || 0) / 1000);
    let i = -1; song.lines.forEach((l, j) => { if (l.t != null && now >= l.t && now < E[j]) i = j; });
    showLine(i); if (i >= 0) fillLine((now - song.lines[i].t) / Math.max(.3, E[i] - song.lines[i].t));
    $('#ktime').textContent = whole ? fmt(P.time()) : `${fmt(Math.max(0, P.time() - st - offS()))} / 01:00`;
    if (!P.paused()) raf = requestAnimationFrame(tick);
  };
  const ttsPlay = (from = 0) => {
    const go = i => {
      if (!alive || i >= song.lines.length) { ttsI = -1; $('#kp').innerHTML = ICON.play; return; }
      ttsI = i; curLine = -2; ttsT0 = performance.now(); ttsDur = Math.max(1200, [...song.lines[i].a.replace(/=[^/]*/g, '').replace(/[\s/]/g, '')].length * (zhT ? 330 : 120) / S.rate); tick();
      speak(tokens(song.lines[i].a).map(x => x.w).join(zhT ? '' : ' '), { onstart: j => { ttsT0 = performance.now(); if (j?.ms) ttsDur = j.ms; }, onend: () => { ttsDur = Math.min(ttsDur, performance.now() - ttsT0); setTimeout(() => alive && ttsI === i && go(loop != null ? i : i + 1), 500); } });
    };
    $('#kp').innerHTML = ICON.stop; go(from);
  };
  const load = async s => {
    stopSpeak(); P?.destroy(); P = null; loop = null; ttsI = -1; curLine = -2; song = s;
    $('#kvid').hidden = true; paintList(); showLine(-1);
    let saved = null; try { saved = localStorage.getItem('cq-off:' + s.video_id); } catch {}
    if (saved != null) s.offset_ms = +saved || 0;
    if (s.audio) { P = await audioPlayer(s.audio).catch(() => null); if (!P) { onNeError(); return; } P.seek(Math.max(0, (s.start_sec || 0) + offS())); }
    else if (s.video_id) P = await ytPlayer(s.video_id, Math.max(0, (s.start_sec || 0) + offS())).catch(() => { const lb = lastBuild; if (lb?.res?.netease?.length) { S.musicSrc = 'ne'; save(); toast(t('toNe')); buildNe(lb.res, 0, lb.input); return null; } useClock(s.video_id); return P; });
    if (!P && s.audio === undefined && lastBuild?.res?.netease?.length && !s.tts && s.video_id) return;
    /* video re-uploads often cut or add a few seconds of intro: guess the shift from the two lengths */
    if (P && saved == null && s.lyDur && s.lines.some(l => l.t != null)) {
      let vd = 0; for (let k = 0; k < 20 && !(vd = P.duration()); k++) await new Promise(r => setTimeout(r, 150));
      const d = vd - s.lyDur;
      if (vd && Math.abs(d) >= 1.5 && Math.abs(d) <= 6) { s.offset_ms = Math.round(d * 10) * 100; P.seek(Math.max(0, (s.start_sec || 0) + offS())); P.pause?.(); toast(`${t('autoSync')}: ${d > 0 ? '+' : ''}${(s.offset_ms / 1000).toFixed(1)}s`); }
      else if (vd && Math.abs(d) > 6) toast(t('syncHint'));
    }
    tick();
  };
  $('#kp').onclick = () => {
    if (!song) return;
    if (song.tts) { if (ttsI >= 0) { stopSpeak(); ttsI = -1; $('#kp').innerHTML = ICON.play; } else ttsPlay(0); return; }
    if (!P) return;
    if (P.paused()) { const st = (song.start_sec || 0) + offS(); if (!whole && (P.time() < st - .5 || P.time() > st + 60)) P.seek(Math.max(0, st)); P.play(); } else P.pause();
  };
  $('#ksp').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.rate = +b.dataset.r; P?.rate(+b.dataset.r); $$('#ksp button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  $('#kview').onclick = e => { const b = e.target.closest('button'); if (!b) return; stage.classList.remove('hide-py', 'hide-tr', 'hide-all'); if (b.dataset.v !== 'full') stage.classList.add(b.dataset.v); $$('#kview button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  $('#kseg').onclick = e => { const b = e.target.closest('button'); if (!b) return; whole = b.dataset.w === '1'; $$('#kseg button').forEach(x => x.setAttribute('aria-pressed', x === b)); if (song) paintList(); };
  $('#koff').onclick = e => { const b = e.target.closest('button'); if (!b || !song || song.tts) return; if (b.dataset.sync) { syncing = !syncing; b.setAttribute('aria-pressed', syncing); if (syncing) toast(t('syncHelp')); return; } song.offset_ms = (song.offset_ms || 0) + +b.dataset.d; saveOff(); toast(`${t('offset')}: ${(song.offset_ms / 1000).toFixed(1)}s`); tick(); };
  $('#klist').onclick = e => {
    const sb = e.target.closest('[data-start]');
    if (sb) { const l = song.lines[+sb.dataset.start]; song.start_sec = Math.max(0, l.t - 1); paintList(); P?.seek(Math.max(0, song.start_sec + offS())); toast(t('startSet')); return; }
    const b = e.target.closest('.kitem'); if (!b || !song) return; const i = +b.dataset.i;
    if (syncing && P && !song.tts && song.lines[i].t != null) {
      /* the tap comes ~0.25 s after the singer starts the line */
      song.offset_ms = Math.round((P.time() - .25 - song.lines[i].t) * 10) * 100; saveOff();
      syncing = false; $('#koff [data-sync]').setAttribute('aria-pressed', 'false'); curLine = -2; tick();
      toast(`${t('synced2')}: ${(song.offset_ms / 1000).toFixed(1)}s`); return;
    }
    const same = song.tts ? loop === i : loop && loop[0] === song.lines[i].t;
    $$('.kitem').forEach(x => x.classList.remove('loop'));
    if (same) { loop = null; return; }
    b.classList.add('loop'); stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (song.tts) { loop = i; stopSpeak(); ttsPlay(i); return; }
    const st = song.lines[i].t; if (st == null || !P) return; loop = [st, ends()[i]]; P.seek(st + (song.offset_ms || 0) / 1000); P.play();
  };
  /* ---- paste a link (or a title / a few lines) → play at once ---- */
  $('#sf').onsubmit = async e => {
    e.preventDefault(); const input = $('#sq').value.trim(); if (!input) return;
    await apiReady; $('#sres').innerHTML = '';
    if (!API.ok) { sst.textContent = t('needServer'); return; }
    sst.textContent = t('searching');
    const res = await fetch('/api/resolve', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ input }) }).then(r => r.json()).catch(() => ({}));
    lastRes = { res, input };
    const li = Math.max(0, (res.lyrics || []).findIndex(x => x.synced));
    const yt = (res.videos || []).length && S.musicSrc !== 'ne' && await ytReach();
    if (yt) { await build(res, 0, li, input); return; }
    if ((res.netease || []).length) { await buildNe(res, 0, input); return; }
    sst.textContent = t((res.videos || []).length ? 'ytOff' : 'noVideo');
  };
  async function lineify(lines, ly) {
    let approx = false;
    if (lines.length && lines.every(l => l.t == null) && ly?.duration) {
      approx = true; const n = lines.length, s0 = Math.min(15, ly.duration * .08), span = ly.duration - s0 - 5;
      lines.forEach((l, i) => l.t = Math.round((s0 + span * i / n) * 10) / 10);
    }
    if (lines.length && zhT) {
      try { const j = await (await fetch('/api/prepare', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lines, to: S.ui === 'en' ? 'en' : 'vi' }) })).json(); if (j.lines?.length) lines = j.lines; } catch {}
    }
    return { lines, approx };
  }
  /* NetEase: nhạc phát bằng <audio> trong trình duyệt → lời khớp tuyệt đối với bản nhạc của chính NetEase */
  async function buildNe(res, ni, input) {
    lastBuild = { res, vi: -1, li: 0, input, ni };
    const ne = res.netease[ni]; if (!ne) { sst.textContent = t('noVideo'); return; }
    sst.textContent = t('preparing');
    let lrc = ''; try { lrc = (await (await fetch('/api/netease?id=' + ne.id)).json()).lrc || ''; } catch {}
    let ly = null, lines = parseLRC(lrc).filter(l => l.t != null);
    if (!lines.length) { ly = (res.lyrics || []).find(x => x.synced) || res.lyrics?.[0]; lines = ly ? parseLRC(ly.synced || ly.plain) : []; }
    const r = await lineify(lines, ly || { duration: ne.duration }); lines = r.lines;
    const start = lines.find(l => l.t != null)?.t ?? 0;
    const s = { title: ne.title, artist: ne.artist, audio: `https://music.163.com/song/media/outer/url?id=${ne.id}.mp3`, ne_id: ne.id, video_id: 'ne' + ne.id, lyDur: 0, start_sec: Math.max(0, start - 1), offset_ms: 0, lines: lines.length ? lines : [{ t: null, a: '…', b: t('noLyrics') }] };
    sst.innerHTML = `${esc(s.title)} · ${esc(s.artist)} · <span class="pill">NetEase</span> · <button class="linkbtn" id="swap">${t('wrongSong')}</button>`;
    $('#swap').onclick = () => pickPanel(res, -1, 0, input, ni);
    await load(s); stage.scrollIntoView({ behavior: 'smooth' });
  }
  const audioPlayer = url => new Promise((res, rej) => {
    $('#kvid').hidden = false; $('#kvid').innerHTML = `<audio id="kau" controls preload="auto" src="${esc(url)}" referrerpolicy="no-referrer"></audio>`;
    const a = $('#kau'); let done = false;
    const to = setTimeout(() => { if (!done) { done = true; rej(new Error('audio-timeout')); } }, 15000);
    a.oncanplay = () => { if (done) return; done = true; clearTimeout(to); res({ play: () => a.play().catch(() => toast(t('tapPlay'))), pause: () => a.pause(), time: () => a.currentTime, seek: x => { a.currentTime = x; }, rate: r => { a.playbackRate = r; }, paused: () => a.paused, duration: () => a.duration || 0, destroy: () => { a.pause(); a.removeAttribute('src'); a.load(); } }); };
    a.onerror = () => { if (done) { onNeError(); return; } done = true; clearTimeout(to); rej(new Error('audio-error')); };
    a.onplay = () => { $('#kp').innerHTML = ICON.stop; tick(); }; a.onpause = a.onended = () => { $('#kp').innerHTML = ICON.play; };
  });
  const onNeError = () => {
    if (!alive || !lastBuild) return; const { res, input, ni = -1 } = lastBuild;
    const next = (res.netease || []).findIndex((x, i) => i > ni);
    if (next >= 0) { toast(t('neTryNext')); buildNe(res, next, input); }
    else if ((res.videos || []).length && lastBuild.vi < 0) { build(res, 0, Math.max(0, (res.lyrics || []).findIndex(x => x.synced)), input); }
    else useClock(null);
  };
  async function build(res, vi, li, input) {
    lastBuild = { res, vi, li, input };
    const v = res.videos[vi], ly = res.lyrics?.[li];
    sst.textContent = t('preparing');
    let lines = ly ? parseLRC(ly.synced || ly.plain) : [];
    let approx = false;
    if (lines.length && lines.every(l => l.t == null) && ly?.duration) {
      /* lyrics without timestamps: spread the lines over the song so they still scroll */
      approx = true; const n = lines.length, s0 = Math.min(15, ly.duration * .08), span = ly.duration - s0 - 5;
      lines.forEach((l, i) => l.t = Math.round((s0 + span * i / n) * 10) / 10);
    }
    if (lines.length && zhT) {
      try { const j = await (await fetch('/api/prepare', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lines, to: S.ui === 'en' ? 'en' : 'vi' }) })).json(); if (j.lines?.length) lines = j.lines; } catch {}
    }
    let start = lines.find(l => l.t != null)?.t ?? 0;
    if (res.source?.kind === 'text') {
      const goal = clean(input); let best = -1, bs = 0;
      lines.forEach((l, i) => { const s = sim(clean(l.a.replace(/=[^/]*/g, '').replace(/[\s/]/g, '')), goal.slice(0, Math.max(4, clean(l.a).length))); if (s > bs && l.t != null) { bs = s; best = i; } });
      if (best >= 0 && bs > .4) start = lines[best].t;
    }
    const s = { title: ly?.title || cleanTitleC(v.title || ''), artist: ly?.artist || v.channel || '', video_id: v.videoId, lyDur: approx ? 0 : (ly?.duration || 0), start_sec: Math.max(0, start - 1), offset_ms: 0, lines: lines.length ? lines : [{ t: null, a: '…', b: t('noLyrics') }] };
    sst.innerHTML = `${esc(s.title)}${s.artist ? ' · ' + esc(s.artist) : ''}${approx ? ' · ' + t('approxTiming') : ''} · <button class="linkbtn" id="swap">${t('wrongSong')}</button>`;
    $('#swap').onclick = () => pickPanel(res, vi, li, input);
    await load(s); stage.scrollIntoView({ behavior: 'smooth' });
  }
  function pickPanel(res, vSel, lSel, input, nSel = -1) {
    const box = $('#sres');
    const draw = () => {
      box.innerHTML = `${(res.netease || []).length ? `<div class="rgroup" style="margin-bottom:16px"><h3>${t('pickNe')}</h3><div class="vlist">${res.netease.map((n, i) => `<button class="vitem" data-n="${i}" aria-pressed="${i === nSel}"><span class="vph ne">♫</span><span><b>${esc(n.title)}</b><span class="muted">${esc(n.artist)}${n.vip ? ' · VIP' : ''}</span></span></button>`).join('')}</div></div>` : ''}<div class="rgrid"><div class="rgroup"><h3>${t('pickVideo')}</h3><div class="vlist">${res.videos.map((v, i) => `<button class="vitem" data-v="${i}" aria-pressed="${i === vSel}">${v.thumb && /^https:\/\//.test(v.thumb) ? `<img src="${esc(v.thumb)}" alt="" loading="lazy">` : '<span class="vph"></span>'}<span><b>${esc(v.title || '')}</b><span class="muted">${esc(v.channel || '')}</span></span></button>`).join('')}</div></div>
        <div class="rgroup"><h3>${t('pickLyrics')}</h3>${(res.lyrics || []).length ? `<div class="vlist">${res.lyrics.map((l, i) => `<button class="vitem" data-l="${i}" aria-pressed="${i === lSel}"><span><b>${esc(l.title)}</b><span class="muted">${esc(l.artist)} · ${l.synced ? t('synced') : t('plainOnly')}</span></span></button>`).join('')}</div>` : `<p class="muted">${t('noLyrics')}</p>`}</div></div>
        <button class="btn" id="learnIt">${t('learnIt')}</button>`;
      $$('[data-v]', box).forEach(b => b.onclick = () => { vSel = +b.dataset.v; nSel = -1; draw(); });
      $$('[data-n]', box).forEach(b => b.onclick = () => { nSel = +b.dataset.n; vSel = -1; draw(); });
      $$('[data-l]', box).forEach(b => b.onclick = () => { lSel = +b.dataset.l; draw(); });
      $('#learnIt', box).onclick = () => { box.innerHTML = ''; if (nSel >= 0) { S.musicSrc = 'ne'; save(); buildNe(res, nSel, input); } else { S.musicSrc = 'yt'; save(); build(res, Math.max(0, vSel), lSel, input); } };
    };
    draw();
  }
  const cleanTitleC = x => x.replace(/[\[【(（][^\]】)）]*[\]】)）]/g, '').replace(/(official|mv|lyrics?|歌词|动态歌词)/gi, '').trim();
  load(sampleSong);
}

/* ---------- progress ---------- */
function vProgress(main) {
  const d = today(); const week = Array.from({ length: 7 }, (_, i) => d - 6 + i); const mx = Math.max(10, ...week.map(k => S.log[k] || 0));
  main.innerHTML = `<div class="page wrap"><div class="page-head"><h1>${t('progress')}</h1><p>${t('progressP')}</p></div>
    <div class="stats"><div class="stat"><b>${S.xp}</b><span>${t('xpTotal')}</span></div><div class="stat"><b>${S.streak}</b><span>${t('streak')}</span></div><div class="stat"><b>${dueWords(V).length}</b><span>${t('due')}</span></div><div class="stat"><b>${learned(V).length}</b><span>${t('learned')}</span></div></div>
    <div class="split" style="margin-top:16px"><div class="card"><h3>${t('last7')}</h3><div class="week">${week.map(k => `<div><span>${S.log[k] || 0}</span><i style="height:${(S.log[k] || 0) / mx * 120}px"></i><span>${dayLabel(k)}</span></div>`).join('')}</div></div>
    <div class="card"><h3 style="margin-bottom:16px">${t('byLevel')}</h3><div class="lv">${[1, 2, 3].map(l => { const all = VV().filter(w => wLv(w) === l), k = learned(all).length; return `<div><span>${t('level')} ${l}</span><span class="track"><i style="width:${k / all.length * 100}%"></i></span><em>${k}/${all.length}</em></div>`; }).join('')}</div>
    <button class="btn soft" id="rst" style="margin-top:24px">${t('reset')}</button></div></div></div>`;
  let armed = false;
  $('#rst').onclick = () => { if (!armed) { armed = true; toast(t('resetQ')); return; } Object.assign(S, { xp: 0, streak: 0, last: 0, log: {}, srs: {} }); save(); render(); };
}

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
  let SRi = null, rec = null, stream = null, ac = null, raf = 0, url = '', heard = '', frames = [], busy = false;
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
  const stopAll = () => { cancelAnimationFrame(raf); try { SRi?.abort(); } catch {} try { rec?.state === 'recording' && rec.stop(); } catch {} stream?.getTracks().forEach(x => x.stop()); try { ac?.close(); } catch {} };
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
    stopAll(); busy = false; live.textContent = ''; $('#cRec', bg).innerHTML = `${ICON.mic.replace('<svg', '<svg width="18" height="18"')} ${t('again')}`;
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
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; SRi = null;
    if (SR) { SRi = new SR(); SRi.lang = lang; SRi.interimResults = true; SRi.maxAlternatives = 1;
      SRi.onresult = e => { heard = [...e.results].map(r => r[0].transcript).join(''); live.textContent = heard; };
      SRi.onerror = () => {}; SRi.onend = () => { if (busy) finish(); };
      try { SRi.start(); } catch { SRi = null; } }
    tick();
  };
  return bg;
}

window.CQ = { $, $$, esc, toast, sheet, S, save, UI, isZh, isZhText, ruby, colorVi, speak, openCoach, addXP, onCleanup: f => cleanup.push(f), render, kTextHTML, wireKText, V, today };

render();
}
