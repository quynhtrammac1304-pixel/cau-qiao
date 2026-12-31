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
{ id: 's4', lv: 1, cast: { '王老师': 'Thầy Vương, giáo viên tiếng Hán', '阿兰': 'Lan' },
  t: 'Truyện 4. Bạn sống ở đâu?', scene: 'Buổi học đầu tiên, thầy Vương hỏi chuyện Lan.', icon: 'school',
  words: [['同学', 'tóngxué', 'bạn học'], ['住', 'zhù', 'ở, sống'], ['哪儿', 'nǎr', 'đâu'], ['学校', 'xuéxiào', 'trường học'], ['房间', 'fángjiān', 'căn phòng'], ['在', 'zài', 'ở; ở tại'], ['医生', 'yīshēng', 'bác sĩ'], ['医院', 'yīyuàn', 'bệnh viện'], ['工作', 'gōngzuò', 'làm việc'], ['大学', 'dàxué', 'đại học'], ['的', 'de', '(của)'], ['电话', 'diànhuà', 'điện thoại'], ['打电话', 'dǎ diànhuà', 'gọi điện'], ['谢谢', 'xièxie', 'cảm ơn']],
  quiz: [
    { q: 'Lan sống ở đâu?', o: ['Ở Hà Nội', 'Trong trường, cùng phòng với Lý Nguyệt', 'Nhà thầy Vương'], a: 1 },
    { q: 'Bố Lan làm nghề gì?', o: ['Giáo viên', 'Bác sĩ', 'Học sinh'], a: 1 },
    { q: 'Mẹ Lan làm việc ở đâu?', o: ['Bệnh viện', 'Một trường đại học', 'Cửa hàng'], a: 1 },
  ],
  find: [
    { ex: ['我住在学校里。', '我爸爸在医院工作。'], hl: ['在学校', '在医院'], q: '"在 + nơi chốn" đứng ở đâu so với động từ 工作?', o: ['Trước động từ', 'Sau động từ', 'Cuối câu'], a: 0,
      rule: 'Nơi làm việc: Chủ ngữ + 在 + nơi + động từ (在医院工作). Riêng 住 thường nói 住在 + nơi.', err: 'Người Việt hay nói 我工作在医院 ✗ → 我在医院工作 ✓' },
    { ex: ['你住在哪儿？', '你爸爸妈妈在哪儿？'], hl: ['哪儿'], q: '哪儿 nghĩa là gì?', o: ['Cái gì', 'Ở đâu', 'Khi nào'], a: 1,
      rule: '哪儿 = "đâu". Vẫn giữ quy tắc: từ để hỏi đứng đúng chỗ câu trả lời (在哪儿 → 在河内).', err: '' },
    { ex: ['这是我的电话。', '我爸爸是医生。'], hl: ['我的', '我爸爸'], q: 'Vì sao câu thứ hai không có 的?', o: ['Vì quên', 'Người thân thiết, gia đình thường bỏ 的', 'Vì 爸爸 là động từ'], a: 1,
      rule: 'Sở hữu: A 的 B (我的电话 — điện thoại của tôi). Với người thân, bạn bè, đơn vị của mình thường bỏ 的: 我爸爸, 我们学校.', err: 'Thứ tự ngược tiếng Việt: "điện thoại của tôi" → 我的电话, không nói 电话的我.' },
    { ex: ['有问题给我打电话。'], hl: ['给我'], q: '"Gọi điện cho tôi" nói thế nào?', o: ['打电话给我 hoặc 给我打电话', 'Chỉ 我打电话'], a: 0,
      rule: '给 + người + 打电话: gọi điện cho ai. Khẩu ngữ hay đặt 给我 trước động từ.', err: '' },
  ],
  drill: [
    { pat: '我住在 ___ 。', fill: ['学校里', '河内', '北京'], vi: 'Tôi sống ở ___.' },
    { pat: '我爸爸在 ___ 工作。', fill: ['医院', '学校', '大学'], vi: 'Bố tôi làm việc ở ___.' },
  ],
  order: [
    { ok: ['你', '住', '在', '哪儿', '？'], vi: 'Bạn sống ở đâu?' },
    { ok: ['我', '妈妈', '在', '大学', '工作', '。'], vi: 'Mẹ tôi làm việc ở trường đại học.' },
    { ok: ['这', '是', '我', '的', '电话', '。'], vi: 'Đây là số điện thoại của tôi.' },
  ],
  ask: [
    { q: '你住在哪儿？', vi: 'Bạn sống ở đâu?', a: '我住在学校里。', av: 'Tôi sống trong trường.' },
    { q: '你爸爸做什么工作？', vi: 'Bố bạn làm nghề gì?', a: '我爸爸是医生。', av: 'Bố tôi là bác sĩ.' },
    { q: '你妈妈在哪儿工作？', vi: 'Mẹ bạn làm việc ở đâu?', a: '她在大学工作。', av: 'Mẹ tôi làm ở trường đại học.' },
  ],
  me: { tpl: '我住在{地方}。我爸爸是{工作1}，我妈妈是{工作2}。', vi: 'Tôi sống ở … Bố tôi là … mẹ tôi là …', fields: { '地方': 'Nơi ở (ví dụ: 河内)', '工作1': 'Nghề của bố (ví dụ: 医生)', '工作2': 'Nghề của mẹ (ví dụ: 老师)' } } },

{ id: 's5', lv: 1, cast: { '李月': 'Lý Nguyệt', '阿兰': 'Lan', '服务员': 'Nhân viên phục vụ' },
  t: 'Truyện 5. Bạn muốn ăn gì?', scene: 'Buổi trưa, hai bạn vào quán ăn gần trường.', icon: 'food',
  words: [['饿', 'è', 'đói'], ['饭店', 'fàndiàn', 'quán ăn, nhà hàng'], ['吃饭', 'chī fàn', 'ăn cơm'], ['想', 'xiǎng', 'muốn'], ['要', 'yào', 'cần, lấy, muốn'], ['碗', 'wǎn', 'bát'], ['面条', 'miàntiáo', 'mì sợi'], ['鸡蛋', 'jīdàn', 'trứng gà'], ['米饭', 'mǐfàn', 'cơm'], ['菜', 'cài', 'món ăn'], ['好吃', 'hǎochī', 'ngon'], ['喝', 'hē', 'uống'], ['杯', 'bēi', 'cốc, ly'], ['茶', 'chá', 'trà'], ['太…了', 'tài…le', '… quá']],
  quiz: [
    { q: 'Lý Nguyệt gọi món gì?', o: ['Một bát cơm', 'Một bát mì và một quả trứng', 'Hai cốc trà'], a: 1 },
    { q: 'Lan muốn ăn gì?', o: ['Mì', 'Cơm và một món ăn', 'Trứng'], a: 1 },
    { q: 'Hai bạn uống gì?', o: ['Hai cốc trà', 'Hai cốc nước', 'Không uống gì'], a: 0 },
  ],
  find: [
    { ex: ['我要一碗面条。', '两杯茶。'], hl: ['一碗', '两杯'], q: 'Giữa số và tên món ăn có gì?', o: ['Không có gì', 'Lượng từ chỉ đồ đựng: 碗, 杯'], a: 1,
      rule: 'Số + lượng từ + danh từ: 一碗米饭, 一杯茶, 一个鸡蛋. Hai cái là 两, không dùng 二: 两杯茶.', err: '二杯茶 ✗ → 两杯茶 ✓' },
    { ex: ['我想吃米饭。', '我要这个菜。'], hl: ['想', '要'], q: 'Khi gọi món với nhân viên, câu nào dứt khoát hơn?', o: ['我想吃…', '我要…'], a: 1,
      rule: '想 + động từ: muốn (mong muốn nhẹ). 要 + danh từ: lấy, gọi (dứt khoát) — rất hay dùng khi gọi món, mua hàng.', err: '' },
    { ex: ['我饿了。'], hl: ['了'], q: '了 trong câu này cho biết gì?', o: ['Việc trong quá khứ xa', 'Trạng thái đã thay đổi: (giờ thì) đói rồi'], a: 1,
      rule: 'Tính từ / trạng thái + 了 ở cuối câu: báo một thay đổi mới ("… rồi"): 我饿了, 下雨了.', err: '' },
    { ex: ['这个菜太好吃了！'], hl: ['太', '了'], q: 'Cấu trúc nào nghĩa là "… quá!"?', o: ['太 + tính từ + 了', '很 + tính từ + 了'], a: 0,
      rule: '太 + tính từ + 了: "… quá!" (cảm thán). 太贵了 đắt quá, 太好了 tuyệt quá.', err: '' },
  ],
  drill: [
    { pat: '我要一碗 ___ 。', fill: ['米饭', '面条', '汤'], vi: 'Tôi lấy một bát ___.' },
    { pat: '我想喝 ___ 。', fill: ['茶', '水', '咖啡'], vi: 'Tôi muốn uống ___.' },
  ],
  order: [
    { ok: ['你', '想', '吃', '什么', '？'], vi: 'Bạn muốn ăn gì?' },
    { ok: ['我', '要', '两', '杯', '茶', '。'], vi: 'Tôi lấy hai cốc trà.' },
    { ok: ['这个', '菜', '太', '好吃', '了', '！'], vi: 'Món này ngon quá!' },
  ],
  ask: [
    { q: '你想吃什么？', vi: 'Bạn muốn ăn gì?', a: '我想吃面条。', av: 'Tôi muốn ăn mì.' },
    { q: '你喝什么？', vi: 'Bạn uống gì?', a: '我要一杯茶。', av: 'Tôi lấy một cốc trà.' },
    { q: '这个菜好吃吗？', vi: 'Món này ngon không?', a: '很好吃！', av: 'Ngon lắm!' },
  ],
  me: { tpl: '我饿了。我要一碗{吃的}和一杯{喝的}。', vi: 'Tôi đói rồi. Tôi lấy một bát … và một cốc …', fields: { '吃的': 'Món ăn (ví dụ: 米饭)', '喝的': 'Đồ uống (ví dụ: 茶)' } } },

{ id: 's6', lv: 1, cast: { '阿兰': 'Lan', '售货员': 'Người bán hàng' },
  t: 'Truyện 6. Cái này bao nhiêu tiền?', scene: 'Lan đi mua một cái cốc ở cửa hàng gần ký túc xá.', icon: 'shop',
  words: [['这个', 'zhège', 'cái này'], ['那个', 'nàge', 'cái kia'], ['多少', 'duōshao', 'bao nhiêu'], ['钱', 'qián', 'tiền'], ['块', 'kuài', 'tệ (đồng)'], ['贵', 'guì', 'đắt'], ['便宜', 'piányi', 'rẻ'], ['一点儿', 'yìdiǎnr', 'một chút'], ['杯子', 'bēizi', 'cái cốc'], ['大', 'dà', 'to, lớn'], ['小', 'xiǎo', 'nhỏ'], ['买', 'mǎi', 'mua'], ['给', 'gěi', 'đưa cho'], ['不客气', 'bú kèqi', 'không có gì'], ['再见', 'zàijiàn', 'tạm biệt']],
  quiz: [
    { q: 'Lúc đầu cái cốc nhỏ giá bao nhiêu?', o: ['20 tệ', '30 tệ', '40 tệ'], a: 1 },
    { q: 'Cuối cùng Lan mua với giá bao nhiêu?', o: ['25 tệ', '30 tệ', '40 tệ'], a: 0 },
    { q: 'Lan mua cái cốc nào?', o: ['Cái to', 'Cái nhỏ'], a: 1 },
  ],
  find: [
    { ex: ['这个杯子多少钱？', '那个四十块。'], hl: ['这个', '那个'], q: '这个 và 那个 khác nhau thế nào?', o: ['Này (gần) – kia (xa)', 'Một – nhiều'], a: 0,
      rule: '这 (này) / 那 (kia) + lượng từ + danh từ: 这个杯子, 那个杯子. Có thể bỏ danh từ: 我买这个.', err: 'Đừng nói 这杯子 trong khẩu ngữ thông thường; nhớ thêm lượng từ 个.' },
    { ex: ['三十块。', '二十五块。'], hl: ['块'], q: 'Khi nói giá tiền, 块 đứng ở đâu?', o: ['Trước số', 'Sau số'], a: 1,
      rule: 'Số + 块 (tệ). Khẩu ngữ dùng 块, giấy tờ viết 元. Hỏi giá: … 多少钱？', err: '' },
    { ex: ['便宜一点儿吧。'], hl: ['一点儿'], q: '"Rẻ một chút" — 一点儿 đứng ở đâu?', o: ['Sau tính từ', 'Trước tính từ'], a: 0,
      rule: 'Tính từ + 一点儿: "… hơn một chút" (dùng khi đề nghị, so sánh): 便宜一点儿, 慢一点儿.', err: '一点儿便宜 ✗ → 便宜一点儿 ✓' },
    { ex: ['我买这个小的吧。'], hl: ['小的'], q: '这个小的 ở đây nghĩa là gì?', o: ['Cái nhỏ này', 'Rất nhỏ'], a: 0,
      rule: 'Tính từ + 的 thay cho danh từ đã biết: 小的 (cái nhỏ), 大的 (cái to), 红的 (cái màu đỏ).', err: '' },
  ],
  drill: [
    { pat: '这个 ___ 多少钱？', fill: ['杯子', '苹果', '包'], vi: '___ này bao nhiêu tiền?' },
    { pat: '太贵了，___ 一点儿吧。', fill: ['便宜', '小', '快'], vi: 'Đắt quá, ___ một chút đi.' },
  ],
  order: [
    { ok: ['这个', '多少', '钱', '？'], vi: 'Cái này bao nhiêu tiền?' },
    { ok: ['便宜', '一点儿', '吧', '。'], vi: 'Rẻ một chút đi.' },
    { ok: ['我', '买', '这个', '小', '的', '。'], vi: 'Tôi mua cái nhỏ này.' },
  ],
  ask: [
    { q: '这个杯子多少钱？', vi: 'Cái cốc này bao nhiêu tiền?', a: '三十块。', av: 'Ba mươi tệ.' },
    { q: '你买大的还是小的？', vi: 'Bạn mua cái to hay cái nhỏ?', a: '我买小的。', av: 'Tôi mua cái nhỏ.' },
    { q: '二十五块，怎么样？', vi: 'Hai mươi lăm tệ, thế nào?', a: '好，我买。', av: 'Được, tôi mua.' },
  ],
  me: { tpl: '这个{东西}多少钱？太贵了，便宜一点儿吧。', vi: '… này bao nhiêu tiền? Đắt quá, rẻ một chút đi.', fields: { '东西': 'Đồ vật (ví dụ: 杯子)' } } },

{ id: 's7', lv: 1, cast: { '阿兰': 'Lan', '路人': 'Người đi đường' },
  t: 'Truyện 7. Cửa hàng ở đâu?', scene: 'Lan đi dạo quanh trường và hỏi đường một người qua đường.', icon: 'map',
  words: [['请问', 'qǐngwèn', 'xin hỏi'], ['这儿', 'zhèr', 'ở đây'], ['前面', 'qiánmiàn', 'phía trước'], ['远', 'yuǎn', 'xa'], ['右边', 'yòubian', 'bên phải'], ['左边', 'zuǒbian', 'bên trái'], ['怎么', 'zěnme', 'thế nào, làm sao'], ['走', 'zǒu', 'đi (bộ)'], ['分钟', 'fēnzhōng', 'phút'], ['到', 'dào', 'đến'], ['火车站', 'huǒchēzhàn', 'ga tàu'], ['坐', 'zuò', 'ngồi; đi (xe)'], ['出租车', 'chūzūchē', 'taxi'], ['就', 'jiù', 'ngay, là']],
  quiz: [
    { q: 'Cửa hàng ở đâu?', o: ['Bên trái bệnh viện', 'Bên phải bệnh viện', 'Ở ga tàu'], a: 1 },
    { q: 'Đi bộ đến cửa hàng mất bao lâu?', o: ['5 phút', '15 phút', '1 tiếng'], a: 0 },
    { q: 'Người đi đường khuyên Lan đến ga tàu bằng gì?', o: ['Đi bộ', 'Taxi', 'Xe buýt'], a: 1 },
  ],
  find: [
    { ex: ['就在医院的右边。', '商店在前面。'], hl: ['在医院的右边', '在前面'], q: 'Nói "bên phải bệnh viện", thứ tự thế nào?', o: ['右边医院', '医院(的)右边'], a: 1,
      rule: 'Vị trí: Vật + 在 + mốc + (的) + từ phương hướng: 在医院(的)右边, 在学校前面. Mốc đứng TRƯỚC, phương hướng đứng SAU.', err: 'Ngược tiếng Việt: "bên phải bệnh viện" → 医院右边.' },
    { ex: ['我怎么去？'], hl: ['怎么'], q: '怎么 + động từ dùng để hỏi gì?', o: ['Hỏi cách làm', 'Hỏi lý do'], a: 0,
      rule: '怎么 + động từ: hỏi cách thức ("đi bằng cách nào", "làm thế nào"): 怎么去, 怎么说, 怎么写.', err: '' },
    { ex: ['你坐出租车去吧。'], hl: ['坐出租车去'], q: 'Phương tiện đứng ở đâu?', o: ['Sau 去', 'Trước 去, với 坐'], a: 1,
      rule: 'Chủ ngữ + 坐 + phương tiện + 去 + nơi: 坐出租车去火车站. Xe đạp, xe máy dùng 骑.', err: '我去火车站坐出租车 nghĩa khác: đến ga rồi mới đi taxi.' },
    { ex: ['五分钟就到了。'], hl: ['就'], q: '就 ở đây nhấn mạnh điều gì?', o: ['Nhanh, sớm, gần', 'Chậm, muộn'], a: 0,
      rule: 'Số lượng/thời gian + 就 + động từ: nhấn mạnh nhanh, ít, dễ ("… là tới rồi").', err: '' },
  ],
  drill: [
    { pat: '商店在医院的 ___ 。', fill: ['右边', '左边', '前面'], vi: 'Cửa hàng ở ___ bệnh viện.' },
    { pat: '你坐 ___ 去吧。', fill: ['出租车', '公共汽车', '飞机'], vi: 'Bạn đi bằng ___ nhé.' },
  ],
  order: [
    { ok: ['请问', '，', '商店', '在', '哪儿', '？'], vi: 'Xin hỏi, cửa hàng ở đâu?' },
    { ok: ['我', '怎么', '去', '？'], vi: 'Tôi đi bằng cách nào?' },
    { ok: ['五', '分钟', '就', '到', '了', '。'], vi: 'Năm phút là tới.' },
  ],
  ask: [
    { q: '请问，商店在哪儿？', vi: 'Xin hỏi, cửa hàng ở đâu?', a: '在前面，医院的右边。', av: 'Ở phía trước, bên phải bệnh viện.' },
    { q: '远不远？', vi: 'Có xa không?', a: '不远，五分钟就到了。', av: 'Không xa, năm phút là tới.' },
    { q: '火车站怎么去？', vi: 'Đến ga tàu đi thế nào?', a: '你坐出租车去吧。', av: 'Bạn đi taxi đi.' },
  ],
  me: { tpl: '请问，{地方}在哪儿？我怎么去？', vi: 'Xin hỏi, … ở đâu? Tôi đi bằng cách nào?', fields: { '地方': 'Nơi muốn đến (ví dụ: 火车站)' } } },

{ id: 's8', lv: 1, cast: { '李月': 'Lý Nguyệt', '阿兰': 'Lan' },
  t: 'Truyện 8. Bạn thích làm gì?', scene: 'Cuối tuần sắp đến, hai bạn nói về sở thích.', icon: 'heart',
  words: [['星期六', 'xīngqīliù', 'thứ Bảy'], ['看', 'kàn', 'xem'], ['电影', 'diànyǐng', 'phim'], ['喜欢', 'xǐhuan', 'thích'], ['听', 'tīng', 'nghe'], ['歌', 'gē', 'bài hát'], ['会', 'huì', 'biết (làm)'], ['唱', 'chàng', 'hát'], ['做菜', 'zuò cài', 'nấu ăn'], ['可是', 'kěshì', 'nhưng'], ['学', 'xué', 'học'], ['星期天', 'xīngqītiān', 'Chủ nhật'], ['能', 'néng', 'có thể, được'], ['都', 'dōu', 'đều'], ['朋友', 'péngyou', 'bạn bè']],
  quiz: [
    { q: 'Thứ Bảy Lan muốn làm gì?', o: ['Xem phim', 'Nấu ăn', 'Đi học'], a: 0 },
    { q: 'Lan có biết nấu món Trung Quốc không?', o: ['Biết', 'Không biết nhưng muốn học'], a: 1 },
    { q: 'Chủ nhật hai bạn đi đâu?', o: ['Rạp chiếu phim', 'Nhà Lý Nguyệt', 'Thư viện'], a: 1 },
  ],
  find: [
    { ex: ['你会唱中国歌吗？', '我能去你家吗？'], hl: ['会', '能'], q: '会 ở câu đầu nói về điều gì?', o: ['Kỹ năng học mới biết', 'Được phép'], a: 0,
      rule: '会: biết làm nhờ học (会唱歌, 会说汉语). 能: có khả năng / điều kiện cho phép (我能去吗? — tôi đi được không?).', err: 'Hỏi xin phép nên dùng 能/可以, không dùng 会.' },
    { ex: ['我也喜欢听歌。', '我们都喜欢朋友来。'], hl: ['也', '都'], q: '也 và 都 đứng ở đâu?', o: ['Đầu câu', 'Sau chủ ngữ, trước động từ'], a: 1,
      rule: '也 (cũng), 都 (đều) luôn đứng sau chủ ngữ, trước động từ. Đi cùng nhau: 也都.', err: 'Người Việt hay nói 也我喜欢 ✗ → 我也喜欢 ✓' },
    { ex: ['我会唱一点儿。'], hl: ['一点儿'], q: '"Hát được một chút" — 一点儿 đứng ở đâu?', o: ['Sau động từ', 'Trước 会'], a: 0,
      rule: 'Động từ + 一点儿: làm một chút, một ít (喝一点儿, 会一点儿).', err: '' },
    { ex: ['不会，可是我很想学。'], hl: ['可是'], q: '可是 nghĩa là gì?', o: ['Vì vậy', 'Nhưng'], a: 1,
      rule: '可是 = 但是 = "nhưng", đứng đầu vế sau.', err: '' },
  ],
  drill: [
    { pat: '我喜欢 ___ 。', fill: ['看电影', '听歌', '做菜'], vi: 'Tôi thích ___.' },
    { pat: '你会 ___ 吗？', fill: ['唱歌', '做中国菜', '说汉语'], vi: 'Bạn biết ___ không?' },
  ],
  order: [
    { ok: ['你', '喜欢', '做', '什么', '？'], vi: 'Bạn thích làm gì?' },
    { ok: ['我', '也', '喜欢', '听', '歌', '。'], vi: 'Tôi cũng thích nghe nhạc.' },
    { ok: ['我', '能', '去', '你', '家', '吗', '？'], vi: 'Tôi đến nhà bạn được không?' },
  ],
  ask: [
    { q: '你喜欢做什么？', vi: 'Bạn thích làm gì?', a: '我喜欢看电影。', av: 'Tôi thích xem phim.' },
    { q: '你会唱中国歌吗？', vi: 'Bạn biết hát bài hát Trung Quốc không?', a: '我会唱一点儿。', av: 'Tôi hát được một chút.' },
    { q: '星期天你能来吗？', vi: 'Chủ nhật bạn đến được không?', a: '能，我星期天有时间。', av: 'Được, Chủ nhật tôi có thời gian.' },
  ],
  me: { tpl: '我喜欢{爱好}。我会{会的}，可是我不会{不会的}。', vi: 'Tôi thích … Tôi biết … nhưng tôi không biết …', fields: { '爱好': 'Sở thích (ví dụ: 听歌)', '会的': 'Việc bạn biết làm (ví dụ: 做菜)', '不会的': 'Việc chưa biết (ví dụ: 唱中国歌)' } } },

{ id: 's9', lv: 1, cast: { '李月': 'Lý Nguyệt', '阿兰': 'Lan' },
  t: 'Truyện 9. Hôm nay thời tiết thế nào?', scene: 'Một sáng mùa đông ở Bắc Kinh, Lan thấy trong người không khỏe.', icon: 'sun',
  words: [['天气', 'tiānqì', 'thời tiết'], ['怎么样', 'zěnmeyàng', 'thế nào'], ['冷', 'lěng', 'lạnh'], ['热', 'rè', 'nóng'], ['外面', 'wàimiàn', 'bên ngoài'], ['下雨', 'xià yǔ', 'mưa'], ['怎么了', 'zěnme le', 'sao vậy'], ['有点儿', 'yǒudiǎnr', 'hơi, có chút'], ['舒服', 'shūfu', 'dễ chịu, khỏe'], ['热水', 'rè shuǐ', 'nước nóng'], ['冬天', 'dōngtiān', 'mùa đông'], ['夏天', 'xiàtiān', 'mùa hè'], ['明天', 'míngtiān', 'ngày mai'], ['晴天', 'qíngtiān', 'trời nắng'], ['不太', 'bú tài', 'không … lắm']],
  quiz: [
    { q: 'Hôm nay thời tiết thế nào?', o: ['Nóng và nắng', 'Lạnh, bên ngoài đang mưa', 'Ấm áp'], a: 1 },
    { q: 'Lan bị làm sao?', o: ['Hơi khó chịu, không muốn ăn', 'Đau chân', 'Rất vui'], a: 0 },
    { q: 'Mùa hè ở Hà Nội thế nào?', o: ['Rất lạnh', 'Rất nóng', 'Không nóng lắm'], a: 1 },
  ],
  find: [
    { ex: ['我有点儿不舒服。', '多喝点儿热水吧。'], hl: ['有点儿', '点儿'], q: 'Câu nào nói "hơi khó chịu" (điều không như ý)?', o: ['有点儿 + tính từ', 'Động từ + 一点儿'], a: 0,
      rule: '有点儿 + tính từ: "hơi …" — thường là điều không vừa ý (有点儿冷, 有点儿贵). Động từ / tính từ + (一)点儿: "thêm một chút".', err: '我有点儿高兴 nghe lạ; khen thì dùng 很高兴.' },
    { ex: ['今天天气怎么样？', '你怎么了？'], hl: ['怎么样', '怎么了'], q: '你怎么了？ dùng khi nào?', o: ['Hỏi ý kiến', 'Thấy người khác có vẻ không ổn: "Bạn sao vậy?"'], a: 1,
      rule: '… 怎么样？ hỏi tình hình / ý kiến ("thế nào?"). 你怎么了？ hỏi thăm khi thấy có chuyện.', err: '' },
    { ex: ['外面下雨了。'], hl: ['下雨了'], q: '下雨了 nghĩa là gì?', o: ['Mưa rồi (vừa bắt đầu mưa)', 'Hôm qua mưa'], a: 0,
      rule: 'Hiện tượng thời tiết + 了: báo tình hình mới xảy ra: 下雨了, 下雪了, 天晴了.', err: '' },
    { ex: ['不太冷。', '很冷。'], hl: ['不太', '很'], q: '不太冷 nghĩa là gì?', o: ['Rất lạnh', 'Không lạnh lắm'], a: 1,
      rule: '不太 + tính từ: "không … lắm" — cách nói giảm, lịch sự hơn 不.', err: '' },
  ],
  drill: [
    { pat: '今天很 ___ 。', fill: ['冷', '热', '好'], vi: 'Hôm nay rất ___.' },
    { pat: '我有点儿 ___ 。', fill: ['冷', '累', '不舒服'], vi: 'Tôi hơi ___.' },
  ],
  order: [
    { ok: ['今天', '天气', '怎么样', '？'], vi: 'Hôm nay thời tiết thế nào?' },
    { ok: ['我', '有点儿', '不', '舒服', '。'], vi: 'Tôi hơi khó chịu.' },
    { ok: ['外面', '下雨', '了', '。'], vi: 'Bên ngoài mưa rồi.' },
  ],
  ask: [
    { q: '今天天气怎么样？', vi: 'Hôm nay thời tiết thế nào?', a: '今天很冷，外面下雨了。', av: 'Hôm nay rất lạnh, bên ngoài mưa rồi.' },
    { q: '你怎么了？', vi: 'Bạn sao vậy?', a: '我有点儿不舒服。', av: 'Tôi hơi khó chịu.' },
    { q: '河内夏天热吗？', vi: 'Mùa hè Hà Nội có nóng không?', a: '河内夏天很热。', av: 'Mùa hè Hà Nội rất nóng.' },
  ],
  me: { tpl: '今天天气{天气}。{城市}的夏天很热，冬天{冬天}。', vi: 'Hôm nay thời tiết … Mùa hè ở … rất nóng, mùa đông …', fields: { '天气': 'Thời tiết (ví dụ: 很好)', '城市': 'Thành phố (ví dụ: 河内)', '冬天': 'Mùa đông thế nào (ví dụ: 不太冷)' } } },

{ id: 's10', lv: 1, cast: { '李月': 'Lý Nguyệt', '阿兰': 'Lan' },
  t: 'Truyện 10. A lô, bạn đang làm gì đấy?', scene: 'Buổi chiều, Lý Nguyệt gọi điện cho Lan đang ở thư viện.', icon: 'phone',
  words: [['喂', 'wéi', 'a lô'], ['正在…呢', 'zhèngzài…ne', 'đang …'], ['图书馆', 'túshūguǎn', 'thư viện'], ['看书', 'kàn shū', 'đọc sách'], ['什么时候', 'shénme shíhou', 'khi nào'], ['回来', 'huílai', 'trở về'], ['事', 'shì', 'việc'], ['请', 'qǐng', 'mời'], ['前面', 'qiánmiàn', 'phía trước'], ['到', 'dào', 'đến'], ['等', 'děng', 'đợi'], ['一下', 'yíxià', 'một chút'], ['一会儿', 'yíhuìr', 'một lát']],
  quiz: [
    { q: 'Lan đang làm gì?', o: ['Ăn cơm', 'Đọc sách ở thư viện', 'Ngủ'], a: 1 },
    { q: 'Ai muốn mời hai bạn ăn cơm?', o: ['Thầy Vương', 'Vương Minh', 'Mẹ Lý Nguyệt'], a: 1 },
    { q: 'Lan hẹn đến lúc mấy giờ?', o: ['6 giờ', '6 giờ rưỡi', '7 giờ'], a: 1 },
  ],
  find: [
    { ex: ['你在做什么呢？', '我正在图书馆看书呢。'], hl: ['在', '正在', '呢'], q: 'Cấu trúc nào nghĩa là "đang …"?', o: ['(正)在 + động từ (+ 呢)', 'Động từ + 了'], a: 0,
      rule: '正在 / 在 + động từ + (呢): hành động đang diễn ra. 呢 cuối câu làm câu mềm, tự nhiên hơn.', err: '' },
    { ex: ['你什么时候回来？', '六点回来。'], hl: ['什么时候', '六点'], q: '什么时候 hỏi về điều gì?', o: ['Thời gian', 'Nơi chốn'], a: 0,
      rule: '什么时候 = "khi nào"; trả lời bằng giờ/ngày đứng TRƯỚC động từ: 六点回来.', err: '回来六点 ✗' },
    { ex: ['你们等我一下。'], hl: ['一下'], q: '等我一下 nghĩa là gì?', o: ['Đợi tôi một chút', 'Đợi tôi một ngày'], a: 0,
      rule: 'Động từ + 一下: làm một chút, một lát — nghe nhẹ nhàng, lịch sự hơn.', err: '' },
    { ex: ['他想请我们吃饭。'], hl: ['请我们吃饭'], q: 'Ai là người sẽ ăn cơm?', o: ['Chỉ Vương Minh', 'Chúng tôi (được mời ăn)'], a: 1,
      rule: '请 + người + động từ: mời ai làm gì. Người được mời vừa là tân ngữ của 请, vừa là người làm việc sau.', err: '' },
  ],
  drill: [
    { pat: '我正在 ___ 呢。', fill: ['看书', '吃饭', '上课'], vi: 'Tôi đang ___.' },
    { pat: '你 ___ 回来？', fill: ['什么时候', '几点', '明天'], vi: 'Bạn ___ về?' },
  ],
  order: [
    { ok: ['你', '在', '做', '什么', '呢', '？'], vi: 'Bạn đang làm gì đấy?' },
    { ok: ['你', '什么时候', '回来', '？'], vi: 'Khi nào bạn về?' },
    { ok: ['你们', '等', '我', '一下', '。'], vi: 'Mọi người đợi tôi một chút.' },
  ],
  ask: [
    { q: '喂，你在做什么呢？', vi: 'A lô, bạn đang làm gì đấy?', a: '我正在看书呢。', av: 'Tôi đang đọc sách.' },
    { q: '你什么时候回来？', vi: 'Khi nào bạn về?', a: '我六点回来。', av: 'Sáu giờ tôi về.' },
    { q: '晚上我请你吃饭，好吗？', vi: 'Tối nay tôi mời bạn ăn cơm, được không?', a: '好啊，谢谢！', av: 'Được đấy, cảm ơn!' },
  ],
  me: { tpl: '喂，我正在{做什么}呢。我{时间}回来。', vi: 'A lô, tôi đang … Tôi … về.', fields: { '做什么': 'Việc đang làm (ví dụ: 上课)', '时间': 'Thời gian (ví dụ: 五点)' } } },

];

/* các câu được ghép trong bài luyện (để tạo sẵn giọng đọc) */
window.STORIES_SAY = window.STORIES_ZH.flatMap(s => [...s.drill.flatMap(d => d.fill.map(w => d.pat.replace('___', w).replace(/\s+/g, ''))), ...s.order.map(o => o.ok.join(''))]);

(() => {
  const SESS = [
    { k: 'b1', t: 'Buổi 1 · Nghe và hiểu', d: 'Nghe truyện chưa có chữ, trả lời câu hỏi, rồi mới xem chữ và học từ mới.' },
    { k: 'b2', t: 'Buổi 2 · Tự khám phá', d: 'Nói theo từng câu, tự tìm quy tắc trong truyện, luyện thay từ và sắp xếp câu.' },
    { k: 'b3', t: 'Buổi 3 · Nói và dùng', d: 'Trả lời câu hỏi bằng lời, nhập vai với nhân vật, nói về chính bạn.' },
  ];
  const COL = { '阿兰': ['#B8171F', '#FFE3E4'], '李月': ['#032D65', '#DCE6F5'], '王老师': ['#8A6400', '#FFF3CF'], '服务员': ['#1E7A47', '#E3F3EA'], '售货员': ['#1E7A47', '#E3F3EA'], '路人': ['#4A5875', '#EEF1F6'] };
  const ICONS = {
    door: '<path d="M18 8h28v52H18z"/><path d="M40 34h2"/><path d="M10 60h44"/>',
    home: '<path d="M8 30 32 10l24 20"/><path d="M14 26v30h36V26"/><path d="M27 56V40h10v16"/>',
    clock: '<circle cx="32" cy="32" r="24"/><path d="M32 18v14l9 6"/>',
    school: '<path d="M6 24 32 12l26 12-26 12z"/><path d="M16 29v14c8 6 24 6 32 0V29"/><path d="M58 24v16"/>',
    food: '<path d="M10 34h44a22 22 0 0 1-44 0z"/><path d="M24 22c0-4 4-4 4-8M34 22c0-4 4-4 4-8"/>',
    shop: '<path d="M12 22h40l-4 32H16z"/><path d="M24 22a8 8 0 0 1 16 0"/>',
    map: '<path d="M32 56s-16-16-16-28a16 16 0 0 1 32 0c0 12-16 28-16 28z"/><circle cx="32" cy="28" r="6"/>',
    heart: '<path d="M32 52S10 38 10 24a11 11 0 0 1 22-4 11 11 0 0 1 22 4c0 14-22 28-22 28z"/>',
    sun: '<circle cx="32" cy="32" r="10"/><path d="M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4 4M45 45l4 4M15 49l4-4M45 19l4-4"/>',
    phone: '<rect x="20" y="8" width="24" height="48" rx="4"/><path d="M29 48h6"/>',
  };
  const av = sp => { const c = COL[sp] || ['#4A5875', '#EEF1F6']; const ch = /员|人$/.test(sp) ? sp[0] : sp.slice(-1); return `<span class="st-av" style="background:${c[1]};color:${c[0]}" aria-hidden="true">${ch}</span>`; };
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
