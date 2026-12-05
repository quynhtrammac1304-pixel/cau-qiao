/* 越南语教程（给中文母语者）· Giáo trình tiếng Việt cho người Trung Quốc.
   Khung bài theo bộ "Giáo trình tiếng Việt cho người nước ngoài" VSL 1 (phần phát âm 9 đơn vị + 12 bài) và VSL 3 (10 bài chủ đề),
   quy tắc chính tả – dấu câu trong "Quy tắc tiếng Việt", cùng tài liệu đối chiếu Trung–Việt trong Notebook.
   Câu mẫu, giải thích và ghi chú do Cầu · 桥 tự soạn (không chép nguyên văn sách).
   w = "từ=nghĩa" cách nhau bằng " · " ; ph = "câu tiếng Việt|中文" mỗi dòng ; g = { p, zh: giải thích tiếng Trung, cmp: so với tiếng Trung, ex: "câu|中文" } */
(() => {
const L = [
/* ================= 语音 Ngữ âm (VSL 1 – Phần phát âm) ================= */
{ id: 'vp1', lv: 0, t: 'Ngữ âm 1: b, đ, m, n · i, ê, e · thanh ngang, huyền', tz: '语音一：b đ m n · i ê e · 平声、玄声', go: 'sounds',
  goal: '认识越南语字母和最简单的声母、元音，学会平声（不带符号）和玄声（`）。',
  w: 'bê=小牛 · bé=小 · đi=去 · đề=题 · mẹ=妈妈 · me=罗望子 · nè=喂/这儿 · bà=奶奶 · ba=三；爸爸 · đèn=灯',
  ph: `Bà đi.|奶奶走了。
Mẹ đi đâu?|妈妈去哪儿？
Đèn đỏ.|红灯。
Bé bé đi.|小宝宝走路。`,
  g: [
    { p: 'Thanh ngang（平声，不标符号）', zh: '音高平稳，略高于说话的中音，像汉语一声但低一点、不用力。', cmp: '汉语一声更高更紧；越南语平声放松、自然。', ex: `ba|三；爸爸
đi|去` },
    { p: 'Thanh huyền（玄声 `）', zh: '从中音慢慢降到低音，声音柔和、带一点气。', cmp: '比汉语四声低、慢、轻，不要读成重重的四声。', ex: `bà|奶奶
đèn|灯` },
    { p: 'đ 和 d', zh: 'đ 是浊音 [ɗ]，舌尖顶上齿龈，声带振动，像带点“吞”的 d。越南语的 d 北方读 [z]，南方读 [j]，不是 đ。', cmp: '汉语拼音 d 是不送气清音 [t]；越南语 đ 要振动声带，比拼音 d 更“浊”。', ex: `đi|去
da|皮肤` },
  ],
  note: [['给中国学习者', '越南语用拉丁字母书写，每个音节分开写。声调写在主元音上：à á ả ã ạ。先记住“一个符号 = 一个声调”。']] },
{ id: 'vp2', lv: 0, t: 'Ngữ âm 2: c (k/q), ng (ngh), nh · u, ô, o · thanh sắc, nặng', tz: '语音二：c k q · ng ngh · nh · u ô o · 锐声、重声', go: 'sounds',
  goal: '分清 u / ô / o 三个圆唇元音；学会锐声（´）和重声（.）；掌握 c/k/q、ng/ngh 的拼写规则。',
  w: 'cá=鱼 · cô=姑姑；女老师 · có=有 · kẹo=糖 · quà=礼物 · ngủ=睡觉 · nghe=听 · nhà=房子 · nhỏ=小 · bố=爸爸',
  ph: `Cô có cá.|姑姑有鱼。
Bố ngủ.|爸爸睡觉。
Nhà nhỏ.|房子小。
Nghe cô nói.|听老师说。`,
  g: [
    { p: 'Thanh sắc（锐声 ´）', zh: '从中音快速升高，干脆有力。', cmp: '接近汉语二声，但更快更高。', ex: `cá|鱼
có|有` },
    { p: 'Thanh nặng（重声 .）', zh: '短、低、往下沉，最后喉咙一紧把音“卡住”。', cmp: '汉语没有。不要读成四声——重声更短、更低，像被截断。', ex: `mẹ|妈妈
kẹo|糖` },
    { p: 'c / k / q 和 ng / ngh 的写法', zh: '同一个音 [k]：在 i, e, ê 前写 k，在 u（w 音）前写 q（qu），其他写 c。[ŋ] 在 i, e, ê 前写 ngh，其他写 ng。', ex: `cá · kẹo · quà|鱼 · 糖 · 礼物
ngủ · nghe|睡觉 · 听` },
  ],
  note: [['ng 开头', '汉语普通话没有 ng 开头的音节（只在结尾）。练习：先说 “sing” 的 ng，再接元音 → ngủ。']] },
{ id: 'vp3', lv: 0, t: 'Ngữ âm 3: h, kh, g (gh) · ư, ơ, a · thanh ngã, hỏi', tz: '语音三：h kh g gh · ư ơ a · 跌声、问声', go: 'sounds',
  goal: '发好汉语没有的 ư 和 ơ；分清问声（?）和跌声（~）。',
  w: 'hai=二 · khá=挺；相当 · gà=鸡 · ghế=椅子 · thư=信 · cơm=米饭 · mở=打开 · ngã=摔倒 · hỏi=问 · khỏe=健康',
  ph: `Anh khỏe không?|你好吗？
Mở cửa.|开门。
Hai cái ghế.|两把椅子。
Tôi hỏi cô.|我问老师。`,
  g: [
    { p: 'Thanh hỏi（问声 ̉）', zh: '先降后稍微升，像汉语三声，但声音更低、更平缓（北方口音）。', cmp: '最接近汉语三声，可以借用三声的感觉。', ex: `hỏi|问
mở|打开` },
    { p: 'Thanh ngã（跌声 ~）', zh: '先升一点，中间喉咙一紧（声音断一下），再快速升高。', cmp: '汉语没有。练习：读二声时中间“咯”一下再往上。南方口音常把跌声读成问声。', ex: `ngã|摔倒
mỡ|油脂` },
    { p: 'ư 与 ơ', zh: 'ư：嘴角向两边，不圆唇的 u（像汉语“资”zi 的 i 再往后）。ơ：嘴半开、不圆唇，像汉语轻声的“的”de 的 e。', ex: `thư|信
cơm|米饭` },
  ],
  note: [['kh 与 h', 'kh 像汉语拼音 h（舌根摩擦）；越南语 h 更轻，只是喉咙呼气。']] },
{ id: 'vp4', lv: 0, t: 'Ngữ âm 4: ph, v, l, r · nguyên âm đôi ia, ưa, ua', tz: '语音四：ph v l r · 复元音 ia ưa ua', go: 'sounds',
  goal: '发好唇齿音 ph、v，以及复元音 ia（iê）、ưa、ua。',
  w: 'phở=河粉 · và=和 · vui=高兴 · lá=叶子 · rau=蔬菜 · mía=甘蔗 · mưa=雨 · mua=买 · cua=螃蟹 · bia=啤酒',
  ph: `Trời mưa.|下雨了。
Tôi mua rau.|我买菜。
Ăn phở và uống bia.|吃河粉、喝啤酒。
Tôi rất vui.|我很高兴。`,
  g: [
    { p: 'ph 和 v', zh: 'ph = [f]，上齿轻咬下唇；v 是同样的位置但声带振动。', cmp: '汉语有 f，没有 v，注意 v 要“嗡嗡”振动。', ex: `phở|河粉
vui|高兴` },
    { p: 'ia · ưa · ua', zh: '前一个元音长而清楚，后面滑向 ơ：ia = i→ơ，ưa = ư→ơ，ua = u→ơ。', cmp: 'mưa（雨）和 mua（买）只差一个元音，要分清。', ex: `mưa|雨
mua|买` },
    { p: 'r', zh: '北方多读 [z]（像 d/gi），南方读卷舌 [ʐ] 或 [r]。初学跟北方音：rau ≈ “zao”。', ex: `rau|蔬菜
rất|很` },
  ] },
{ id: 'vp5', lv: 0, t: 'Ngữ âm 5: t, th, ch, tr · âm đệm u/o', tz: '语音五：t th ch tr · 介音 u/o', go: 'sounds',
  goal: '分清不送气 t 与送气 th；ch 与 tr；读好带介音的音节（hoa, quê, thuê）。',
  w: 'tôi=我 · thích=喜欢 · chó=狗 · trà=茶 · hoa=花 · quê=家乡 · thuê=租 · toán=数学 · khoẻ=健康 · tuần=星期',
  ph: `Tôi thích hoa.|我喜欢花。
Quê tôi ở Hà Nội.|我的家乡在河内。
Uống trà nhé.|喝茶吧。
Tôi thuê nhà.|我租房子。`,
  g: [
    { p: 't 与 th', zh: 't 不送气（像拼音 d），th 送气（像拼音 t）。', cmp: '中国学习者常把越南语 t 读成拼音 t（送气），这是错的。', ex: `tôi|我
thích|喜欢` },
    { p: 'ch 与 tr', zh: 'ch：舌面，像拼音 j 但不送气、更短。tr：北方和 ch 一样，南方卷舌像拼音 zh。', cmp: '汉越音规律：tr ↔ zh/ch（茶 trà，中 trung）。', ex: `chó|狗
trà|茶` },
    { p: 'Âm đệm u/o（介音）', zh: '在 a, e, ă 前写 o（hoa, khoẻ），在 â, ê, y 前写 u（tuần, quê）；读音都是很短的 [w]。', ex: `hoa|花
tuần|星期` },
  ] },
{ id: 'vp6', lv: 0, t: 'Ngữ âm 6: x, s, d (gi) · âm cuối i/y, u/o', tz: '语音六：x s d gi · 韵尾 i/y u/o', go: 'sounds',
  goal: '分清 x 与 s；d/gi 的读法；以 i/y、u/o 结尾的韵（ai, ay, ao, au）。',
  w: 'xe=车 · sữa=牛奶 · da=皮肤 · gió=风 · tay=手 · hai=二 · cao=高 · sau=后 · đau=痛 · mai=明天',
  ph: `Tôi đau tay.|我手疼。
Ngày mai trời có gió.|明天有风。
Anh ấy cao.|他个子高。
Uống sữa sau khi ăn.|饭后喝牛奶。`,
  g: [
    { p: 'x 与 s', zh: '北方都读 [s]；南方 s 卷舌（像拼音 sh）。书写不能混。', cmp: '汉越音：x ↔ 拼音 x/q 的部分字（xuân 春），s ↔ sh（sư 师）。', ex: `xe|车
sữa|牛奶` },
    { p: 'ai 与 ay · ao 与 au', zh: 'ai 的 a 长，ay 的 a 短（ă）；ao 的 a 长，au 的 a 短。长短不同，意思不同。', ex: `hai · hay|二 · 好看/经常
cao · cau|高 · 槟榔` },
  ] },
{ id: 'vp7', lv: 0, t: 'Ngữ âm 7: â, ă · âm cuối m, n, nh, ng', tz: '语音七：â ă · 韵尾 m n nh ng', go: 'sounds',
  goal: '发好短元音 â、ă；鼻音韵尾 m、n、nh、ng。',
  w: 'ăn=吃 · năm=年；五 · cần=需要 · tầng=层 · anh=哥哥；你 · nhanh=快 · làm=做 · bạn=朋友 · ông=爷爷 · xanh=绿/蓝',
  ph: `Anh ăn cơm chưa?|你吃饭了吗？
Tôi cần làm nhanh.|我需要快点做。
Năm nay tôi hai mươi tuổi.|我今年二十岁。
Nhà tôi ở tầng năm.|我家在五楼。`,
  g: [
    { p: 'ă 与 â', zh: 'ă 是短的 a，â 是短的 ơ；它们不能单独出现，后面一定有韵尾。', ex: `ăn|吃
cần|需要` },
    { p: '-m 闭口韵', zh: '汉语普通话没有 -m 韵尾（粤语有）。读 làm、năm 时最后要闭上嘴唇。', cmp: '汉越音：-m 对应古汉语 -m（三 tam，心 tâm），普通话已变成 -n。', ex: `làm|做
năm|年` },
    { p: '-nh 与 -ng', zh: '-nh 在 i, ê, a 后，舌面靠前（anh 北方读近“ai+ng”）；-ng 舌根。', ex: `anh|哥哥；你
ông|爷爷` },
  ] },
{ id: 'vp8', lv: 0, t: 'Ngữ âm 8: iê, ươ, uô · âm cuối p, t, ch, c', tz: '语音八：iê ươ uô · 塞音韵尾 p t ch c', go: 'sounds',
  goal: '读好复元音 iê, ươ, uô；以 p t c ch 结尾的音节（只做口型，不爆破）。',
  w: 'tiền=钱 · nước=水；国家 · muốn=想要 · học=学习 · một=一 · sách=书 · đẹp=漂亮 · Việt=越 · được=可以；得到 · thuốc=药',
  ph: `Tôi muốn học tiếng Việt.|我想学越南语。
Quyển sách này đẹp.|这本书很漂亮。
Uống thuốc với nước.|用水吃药。
Một ly nước, được không?|一杯水，可以吗？`,
  g: [
    { p: '塞音韵尾 -p -t -c -ch', zh: '嘴做好 p/t/k 的位置就停住，不送气、不发出“破”的声音。只能配锐声或重声。', cmp: '普通话没有，粤语、闽南语有（如粤语“一 jat”）。汉越音保留了古入声：học 学、một 一、Việt 越。', ex: `học|学
một|一` },
    { p: 'iê · ươ · uô', zh: '和 ia/ưa/ua 同音，有韵尾时写成 iê/ươ/uô。', ex: `tiền|钱
nước|水` },
  ] },
{ id: 'vp9', lv: 0, t: 'Ngữ âm 9: Kết hợp 6 thanh · ngữ điệu', tz: '语音九：六个声调的组合 · 语调', go: 'sounds',
  goal: '在两字、三字组合里读准六个声调；掌握陈述句、疑问句的语调。',
  w: 'cảm ơn=谢谢 · xin lỗi=对不起 · không sao=没关系 · Việt Nam=越南 · bánh mì=法棍面包 · cà phê=咖啡 · điện thoại=电话 · bây giờ=现在',
  ph: `Cảm ơn bạn nhiều.|非常感谢你。
Xin lỗi, không sao.|对不起——没关系。
Bây giờ là mấy giờ?|现在几点？
Cà phê sữa đá, ngon lắm!|冰奶咖啡，很好喝！`,
  g: [
    { p: 'Sáu thanh（六个声调）', zh: '平 ngang（a）、玄 huyền（à）、锐 sắc（á）、问 hỏi（ả）、跌 ngã（ã）、重 nặng（ạ）。越南语声调不像汉语那样变调，每个字按本调读。', cmp: '汉语有三声变调（你好 ní hǎo）；越南语没有，cảm ơn 两字都按本调。', ex: `ma · mà · má · mả · mã · mạ|鬼 · 但是 · 妈 · 坟 · 马 · 秧苗` },
    { p: 'Ngữ điệu（语调）', zh: '越南语问句主要靠疑问词（không, chưa, gì…），句末语调只稍微提高，不能改变字的声调。', ex: `Anh có khỏe không?|你好吗？` },
  ],
  note: [['拼写规则（Quy tắc tiếng Việt）', '1. 句首和专有名词大写。2. 标点（. , ? ! : ; …）紧贴前一个字，后面空一格。3. 声调标在主元音上：hoà / hòa 都常见，课本多用 hoà、thuý、khoẻ。']] },

/* ================= 初级 Sơ cấp (VSL 1 – 12 bài) ================= */
{ id: 'v1', lv: 1, t: 'Bài 1: Xin lỗi, chị tên là gì?', tz: '第一课：对不起，你叫什么名字？', talk: 'greet',
  goal: '打招呼、问名字、介绍自己。学会 là、gì、có … không 和越南语的人称代词。',
  w: 'xin chào=你好 · tên=名字 · là=是 · gì=什么 · tôi=我 · anh=你（男，比自己大）/哥哥 · chị=你（女，比自己大）/姐姐 · em=你/我（比自己小）· bạn=你/朋友 · ông=您（老年男性）· bà=您（老年女性）· xin lỗi=对不起 · cảm ơn=谢谢 · rất vui=很高兴 · được=能 · gặp=见面 · khỏe=健康',
  ph: `Xin chào chị!|你好！（对年长女性）
Xin lỗi, chị tên là gì?|请问，你叫什么名字？
Tôi tên là Lan.|我叫阿兰。
Anh có khỏe không?|你身体好吗？
Cảm ơn, tôi khỏe.|谢谢，我很好。
Rất vui được gặp anh.|很高兴见到你。`,
  g: [
    { p: 'A là B', zh: '“A 是 B”，用于名字、身份、国籍。', cmp: '与汉语“是”相同，但形容词句不用 là：说 “Tôi khỏe”，不说 “Tôi là khỏe”。', ex: `Tôi là sinh viên.|我是学生。
Đây là anh Nam.|这是阿南。` },
    { p: 'Có … không?', zh: '用于问“有没有 / 是否”：Có + 动词/形容词 + không？回答：Có（是）/ Không（不）。', cmp: '相当于汉语的“……吗？”或“……不……？”。', ex: `Anh có khỏe không?|你身体好吗？
Chị có đi không?|你去吗？` },
    { p: 'Đại từ nhân xưng（人称代词）', zh: '越南语按年龄、性别、关系选择称呼：比自己大的男性叫 anh，女性叫 chị，小的叫 em，长辈叫 ông/bà/cô/chú。说话人也会随之改变自称。', cmp: '汉语一个“你”就够了；越南语用错称呼会显得不礼貌，这是中国学习者最常见的问题。', ex: `Chào anh, em tên là Mai.|哥你好，我叫阿梅。
Cháu chào ông ạ.|爷爷好。` },
  ],
  note: [['礼貌词 ạ', '对长辈说话时句末加 ạ 表示尊敬：Cháu cảm ơn bà ạ.（谢谢奶奶。）']] },
{ id: 'v2', lv: 1, t: 'Bài 2: Cô là người nước nào?', tz: '第二课：您是哪国人？',
  goal: '问国籍、语言；介绍别人。学会 dạ、phải không、còn、đây / đó / kia。',
  w: 'người=人 · nước=国家 · nào=哪 · Trung Quốc=中国 · Việt Nam=越南 · Nhật=日本 · Hàn Quốc=韩国 · Mỹ=美国 · tiếng=语言 · nói=说 · biết=会；知道 · đây=这 · đó=那 · kia=那（远）· còn=还；那么…呢 · dạ=是的（礼貌）· phải không=是不是',
  ph: `Cô là người nước nào?|您是哪国人？
Tôi là người Trung Quốc.|我是中国人。
Anh ấy là người Việt Nam, phải không?|他是越南人，对吗？
Dạ, phải.|是的。
Còn chị? Chị là người Nhật à?|你呢？你是日本人吗？
Đây là bạn tôi, tên là Minh.|这是我的朋友，叫阿明。`,
  g: [
    { p: '… phải không?', zh: '放在句末，表示确认：“……是不是？/……对吗？”。回答 Phải（对）/ Không phải（不对）。', ex: `Anh là sinh viên, phải không?|你是学生，对吗？` },
    { p: 'Còn …?', zh: '把同一个问题转给另一个人：“……呢？”。', cmp: '相当于汉语“你呢？”里的“呢”，但放在开头。', ex: `Tôi là người Trung Quốc. Còn anh?|我是中国人。你呢？` },
    { p: 'đây · đó · kia', zh: 'đây 这（近），đó/đấy 那（中），kia 那（远）。作主语时放句首：Đây là…；作定语时放名词后：người này。', cmp: '语序与汉语相反：汉语“这个人”，越南语 “người này”。', ex: `Đây là cô Hoa.|这是花老师。
Cái kia là gì?|那个是什么？` },
  ] },
{ id: 'v3', lv: 1, t: 'Bài 3: Dạo này anh làm gì?', tz: '第三课：最近你在做什么？',
  goal: '谈工作和日常。学会 đang、ở、làm、đấy 和礼貌语气词 ạ。',
  w: 'dạo này=最近 · làm=做 · làm việc=工作 · công ty=公司 · giáo viên=老师 · sinh viên=大学生 · bác sĩ=医生 · kỹ sư=工程师 · nhân viên=员工 · học=学习 · đang=正在 · ở=在 · bận=忙 · rảnh=有空 · ạ=（礼貌语气）',
  ph: `Dạo này anh làm gì?|最近你在做什么？
Tôi đang làm việc ở một công ty.|我在一家公司工作。
Chị làm nghề gì?|你做什么工作？
Tôi là giáo viên tiếng Trung.|我是汉语老师。
Dạo này em bận lắm ạ.|最近我很忙。`,
  g: [
    { p: 'đang + động từ', zh: '表示动作正在进行。', cmp: '相当于汉语“正在”，位置也一样在动词前。', ex: `Tôi đang học tiếng Việt.|我正在学越南语。` },
    { p: 'ở + nơi chốn', zh: 'ở 表示地点，放在动词后面。', cmp: '语序和汉语相反！汉语“在公司工作”，越南语 “làm việc ở công ty”（工作在公司）。', ex: `Anh ấy làm việc ở ngân hàng.|他在银行工作。
Tôi học ở trường đại học.|我在大学学习。` },
  ] },
{ id: 'v4', lv: 1, t: 'Bài 4: Bây giờ cô sống ở đâu?', tz: '第四课：你现在住在哪儿？',
  goal: '说地址、数字；学会 đã、được、mấy、xin。',
  w: 'sống=生活；住 · đâu=哪里 · địa chỉ=地址 · đường=路 · số=号码 · nhà=家 · quận=区 · thành phố=城市 · điện thoại=电话 · một=一 · hai=二 · ba=三 · bốn=四 · năm=五 · sáu=六 · bảy=七 · tám=八 · chín=九 · mười=十 · mấy=几 · xin=请；请求',
  ph: `Bây giờ cô sống ở đâu?|你现在住在哪儿？
Tôi sống ở quận Ba.|我住在第三郡。
Địa chỉ của anh là gì?|你的地址是什么？
Số điện thoại của chị là bao nhiêu?|你的电话号码是多少？
Xin cho tôi số điện thoại.|请给我电话号码。`,
  g: [
    { p: 'mấy · bao nhiêu', zh: 'mấy 问 10 以下或有限的数量；bao nhiêu 问较大或不确定的数量。', cmp: '与汉语“几 / 多少”一样。', ex: `Anh mấy tuổi?|你几岁？
Bao nhiêu tiền?|多少钱？` },
    { p: 'Số từ（数字）', zh: '十几：mười một（11）…；几十：hai mươi（20）；“一”在十位后读 mốt（21 hai mươi mốt），“五”在十位后读 lăm（15 mười lăm、25 hai mươi lăm）。', ex: `mười lăm|十五
hai mươi mốt|二十一` },
    { p: 'đã · được', zh: 'đã 表示动作已经发生；được 表示“能、可以”或“得到”。', ex: `Tôi đã đến Hà Nội.|我已经到河内了。
Tôi nói được tiếng Việt.|我会说越南语。` },
  ] },
{ id: 'v5', lv: 1, t: 'Bài 5: Bây giờ là mấy giờ?', tz: '第五课：现在几点？',
  goal: '说时间、日常作息。学会 thường、rất、à。',
  w: 'giờ=点；小时 · phút=分 · rưỡi=半 · kém=差 · sáng=早上 · trưa=中午 · chiều=下午 · tối=晚上 · đêm=夜里 · thường=常常 · dậy=起床 · ăn sáng=吃早饭 · đi làm=上班 · về nhà=回家 · ngủ=睡觉 · rất=很',
  ph: `Bây giờ là mấy giờ?|现在几点？
Bây giờ là bảy giờ rưỡi.|现在七点半。
Tám giờ kém mười lăm.|差一刻八点。
Tôi thường dậy lúc sáu giờ sáng.|我常常早上六点起床。
Anh về nhà lúc mấy giờ?|你几点回家？`,
  g: [
    { p: 'Cách nói giờ（时间）', zh: '……giờ ……phút；半点用 rưỡi；“差”用 kém。时间词 sáng/chiều/tối 放在后面。', cmp: '汉语“早上七点”，越南语 “bảy giờ sáng”（七点早上）。', ex: `chín giờ tối|晚上九点
mười giờ kém năm|差五分十点` },
    { p: 'lúc + giờ', zh: '表示在某个时刻做事，常放在句末。', cmp: '汉语时间放在动词前；越南语时间短语可以放句末。', ex: `Tôi ăn trưa lúc mười hai giờ.|我十二点吃午饭。` },
    { p: 'rất + tính từ · … à?', zh: 'rất 很（放形容词前）。句末 à 表示惊讶或确认：“……啊？”。', ex: `Hôm nay rất nóng.|今天很热。
Anh dậy lúc năm giờ à?|你五点就起床啊？` },
  ] },
{ id: 'v6', lv: 1, t: 'Bài 6: Cô học tiếng Việt ở đâu? (Ôn tập)', tz: '第六课：你在哪儿学越南语？（复习）',
  goal: '复习 1–5 课；学会 quá / rất、đâu / ở đâu。',
  w: 'trường=学校 · lớp=班 · tiếng Việt=越南语 · khó=难 · dễ=容易 · quá=太；非常 · hay=有意思；好 · tuần=星期 · tháng=月 · năm=年 · lâu=久 · đâu=哪里 · bao lâu=多久',
  ph: `Cô học tiếng Việt ở đâu?|你在哪儿学越南语？
Tôi học ở trường Đại học Hà Nội.|我在河内大学学习。
Tiếng Việt khó quá!|越南语太难了！
Nhưng rất hay.|但是很有意思。
Chị học tiếng Việt bao lâu rồi?|你学越南语多久了？`,
  g: [
    { p: 'rất / quá', zh: 'rất 放在形容词前，平叙；quá 放在形容词后，带感叹。', cmp: 'khó quá = 太难了！（感叹），rất khó = 很难。', ex: `Phở ngon quá!|河粉太好吃了！
Phở rất ngon.|河粉很好吃。` },
    { p: 'đâu / ở đâu', zh: 'đi đâu（去哪儿）用 đâu；问位置“在哪儿”用 ở đâu。', ex: `Anh đi đâu?|你去哪儿？
Nhà anh ở đâu?|你家在哪儿？` },
  ] },
{ id: 'v7', lv: 1, t: 'Bài 7: Hôm nay là thứ mấy?', tz: '第七课：今天星期几？',
  goal: '说星期、日期、计划。学会 sắp、sẽ、để、bao giờ。',
  w: 'hôm nay=今天 · ngày mai=明天 · hôm qua=昨天 · thứ hai=星期一 · chủ nhật=星期天 · tuần sau=下星期 · ngày=日 · sinh nhật=生日 · sắp=快要 · sẽ=将要 · bao giờ=什么时候 · để=为了 · đi chơi=去玩',
  ph: `Hôm nay là thứ mấy?|今天星期几？
Hôm nay là thứ tư.|今天星期三。
Bao giờ anh đi Đà Nẵng?|你什么时候去岘港？
Tuần sau tôi sẽ đi.|我下星期去。
Sắp đến sinh nhật mẹ tôi rồi.|快到我妈妈的生日了。`,
  g: [
    { p: 'Thứ trong tuần', zh: '星期一 thứ hai，星期二 thứ ba … 星期六 thứ bảy，星期天 chủ nhật。', cmp: '注意错位：thứ hai 是星期一，不是星期二！', ex: `thứ hai|星期一
chủ nhật|星期天` },
    { p: 'bao giờ … ? / … bao giờ?', zh: 'bao giờ 放句首问将来，放句末问过去。', cmp: '汉语只有“什么时候”，越南语靠位置区分时间。', ex: `Bao giờ chị về?|你什么时候回去？（将来）
Chị về bao giờ?|你什么时候回来的？（过去）` },
    { p: 'sắp · sẽ', zh: 'sắp：马上就要；sẽ：将要（不一定很近）。', ex: `Tàu sắp chạy.|火车快开了。
Năm sau tôi sẽ đi Việt Nam.|明年我会去越南。` },
  ] },
{ id: 'v8', lv: 1, t: 'Bài 8: Cô đi thẳng đường này', tz: '第八课：你沿着这条路直走', talk: 'way',
  goal: '问路、指路。学会 mới、lắm、không … đâu、đi（劝说）、hả。',
  w: 'đi thẳng=直走 · rẽ trái=左转 · rẽ phải=右转 · ngã tư=十字路口 · gần=近 · xa=远 · bên cạnh=旁边 · đối diện=对面 · bưu điện=邮局 · ngân hàng=银行 · chợ=市场 · lắm=很 · mới=才；新',
  ph: `Xin lỗi, bưu điện ở đâu ạ?|请问，邮局在哪儿？
Cô đi thẳng đường này, đến ngã tư thì rẽ trái.|你沿着这条路直走，到十字路口左转。
Có xa không?|远吗？
Không xa đâu, gần lắm.|一点儿也不远，很近。
Ngân hàng ở đối diện chợ.|银行在市场对面。`,
  g: [
    { p: '… lắm', zh: 'lắm 放在形容词后，口语里表示“很”。', ex: `Gần lắm.|很近。` },
    { p: 'không … đâu', zh: '加强否定：“一点儿也不……”。', ex: `Không khó đâu.|一点儿也不难。` },
    { p: 'Động từ + đi（劝说）', zh: '句末 đi 表示建议、催促：“……吧”。', cmp: '相当于汉语“吧”。', ex: `Ăn đi!|吃吧！
Đi thẳng đi.|直走吧。` },
  ] },
{ id: 'v9', lv: 1, t: 'Bài 9: Tôi nên đi bằng gì?', tz: '第九课：我该怎么去？', talk: 'taxi',
  goal: '谈交通工具、给建议。学会 nên、bằng、nếu … thì、vậy、thôi。',
  w: 'nên=应该 · bằng=用；乘 · xe máy=摩托车 · xe buýt=公交车 · tắc xi=出租车 · máy bay=飞机 · tàu hỏa=火车 · đi bộ=走路 · nếu=如果 · thì=就 · vậy=那么 · thôi=吧；算了 · mất=花（时间）',
  ph: `Tôi nên đi bằng gì?|我该坐什么去？
Chị nên đi bằng xe buýt, rẻ lắm.|你应该坐公交车，很便宜。
Nếu trời mưa thì đi tắc xi.|如果下雨就坐出租车。
Đi máy bay mất bao lâu?|坐飞机要多长时间？
Thôi, mình đi bộ vậy.|算了，那我们走路吧。`,
  g: [
    { p: 'đi bằng + phương tiện', zh: '“坐/用……去”，交通工具放在动词后。', cmp: '汉语“坐飞机去”，越南语 “đi bằng máy bay”（去用飞机）。', ex: `Tôi đi làm bằng xe máy.|我骑摩托车上班。` },
    { p: 'Nếu … thì …', zh: '如果……就……', ex: `Nếu anh bận thì để mai.|如果你忙，那就明天吧。` },
    { p: 'nên', zh: '“应该”，放在动词前，用来提建议。', ex: `Anh nên nghỉ ngơi.|你应该休息。` },
  ] },
{ id: 'v10', lv: 1, t: 'Bài 10: Gia đình chị có mấy người?', tz: '第十课：你家有几口人？',
  goal: '介绍家庭。学会 đã … chưa、cùng、chúng tôi / chúng ta。',
  w: 'gia đình=家庭 · bố=爸爸 · mẹ=妈妈 · anh trai=哥哥 · chị gái=姐姐 · em trai=弟弟 · em gái=妹妹 · con=孩子 · vợ=妻子 · chồng=丈夫 · ông bà=爷爷奶奶 · lập gia đình=成家 · chưa=还没 · cùng=一起 · chúng tôi=我们（不含听者）· chúng ta=咱们（含听者）',
  ph: `Gia đình chị có mấy người?|你家有几口人？
Gia đình tôi có năm người.|我家有五口人。
Anh đã lập gia đình chưa?|你成家了吗？
Chưa, tôi còn độc thân.|还没有，我还单身。
Chúng tôi sống cùng ông bà.|我们和爷爷奶奶一起住。`,
  g: [
    { p: '(đã) … chưa?', zh: '问是否已经做了：“……了吗？”。回答 Rồi（了）/ Chưa（还没）。', cmp: '相当于汉语“……了没有？”', ex: `Anh ăn cơm chưa?|你吃饭了吗？
Rồi, tôi ăn rồi.|吃了。` },
    { p: 'chúng tôi / chúng ta', zh: 'chúng tôi 不包括听话人，chúng ta 包括听话人。', cmp: '和汉语“我们 / 咱们”的区别一样。', ex: `Chúng ta đi thôi!|咱们走吧！` },
  ] },
{ id: 'v11', lv: 1, t: 'Bài 11: Anh cho tôi xem thực đơn', tz: '第十一课：请给我看一下菜单', talk: 'food',
  goal: '在餐馆点菜、买单。学会 cho、không … gì、gì … cũng、nhé。',
  w: 'thực đơn=菜单 · gọi món=点菜 · cho=给；让 · xem=看 · phở bò=牛肉河粉 · bún chả=烤肉米线 · nem rán=炸春卷 · nước mía=甘蔗汁 · ngon=好吃 · cay=辣 · tính tiền=结账 · nhé=吧（征求同意）· thêm=再加',
  ph: `Anh cho tôi xem thực đơn.|请给我看一下菜单。
Cho tôi một bát phở bò.|给我一碗牛肉河粉。
Đừng cho ớt nhé.|别放辣椒哦。
Tôi ăn gì cũng được.|我吃什么都可以。
Em ơi, tính tiền!|服务员，买单！`,
  g: [
    { p: 'Cho tôi + danh từ / động từ', zh: '“给我……”，点菜、买东西最常用。', ex: `Cho tôi hai ly cà phê.|给我两杯咖啡。` },
    { p: 'gì … cũng …', zh: '“什么……都……”', cmp: '与汉语结构完全一样。', ex: `Tôi uống gì cũng được.|我喝什么都行。` },
    { p: '… nhé', zh: '句末 nhé 表示商量、提醒：“……吧 / ……哦”。', ex: `Mai gặp nhé!|明天见哦！` },
  ],
  note: [['叫服务员', '越南人叫服务员常说 “Em ơi!”（年纪小的）或 “Anh ơi! / Chị ơi!”，不说“服务员”。']] },
{ id: 'v12', lv: 1, t: 'Bài 12: Quê anh ấy ở xa quá! (Ôn tập)', tz: '第十二课：他的家乡太远了！（复习）',
  goal: '复习 7–11 课；谈家乡。学会 nào … cũng、không … đâu / không … gì、bao lâu / bao giờ。',
  w: 'quê=家乡 · miền Bắc=北部 · miền Nam=南部 · miền Trung=中部 · núi=山 · biển=海 · đông=人多 · yên tĩnh=安静 · đặc sản=特产 · thăm=看望 · về quê=回老家 · Tết=春节',
  ph: `Quê anh ấy ở xa quá!|他的家乡太远了！
Quê tôi ở miền Trung, gần biển.|我老家在中部，靠海。
Tết nào tôi cũng về quê.|每年春节我都回老家。
Ở đó không đông đâu, yên tĩnh lắm.|那里人不多，很安静。
Bao giờ rảnh, mời anh về quê tôi chơi.|有空的时候，请你来我老家玩。`,
  g: [
    { p: '… nào cũng …', zh: '“每一个……都……”', cmp: '汉语“哪个都 / 每个都”。', ex: `Ngày nào tôi cũng học.|我每天都学习。` },
    { p: 'không … gì', zh: '“什么都不……”', ex: `Tôi không ăn gì.|我什么都不吃。` },
  ] },

/* ================= 中级 Trung cấp (VSL 3 – 10 bài chủ đề) ================= */
{ id: 'v31', lv: 3, t: 'Bài 1: Mô tả người', tz: '第一课：描述人物',
  goal: '描述外貌、性格和变化。学会 trông、có vẻ、hơi、so với。',
  w: 'cao=高 · thấp=矮 · béo=胖 · gầy=瘦 · tóc dài=长发 · tóc ngắn=短发 · đẹp trai=帅 · xinh=漂亮 · hiền=温和 · vui tính=开朗 · tự tin=自信 · tính nết=性格 · trông=看起来 · có vẻ=好像 · hơi=有点儿 · thay đổi=变化',
  ph: `Trông anh ấy có vẻ rất tự tin.|他看起来很自信。
Hồi sinh viên, anh ấy gầy lắm.|上大学时他很瘦。
Bây giờ anh ấy hơi béo.|现在他有点儿胖。
Cô ấy tóc dài, mắt to, rất hiền.|她长头发、大眼睛，很温柔。
So với mười năm trước, anh ấy thay đổi nhiều.|和十年前相比，他变化很大。`,
  g: [
    { p: 'trông + tính từ / có vẻ + tính từ', zh: '“看起来……”，表示从外表判断。', ex: `Trông chị mệt quá.|你看起来好累。` },
    { p: 'hơi + tính từ', zh: '“有点儿……”，多用于不太满意。', cmp: '和汉语“有点儿”一样放在形容词前。', ex: `Cái áo này hơi chật.|这件衣服有点儿紧。` },
    { p: 'A + tính từ + hơn + B / so với', zh: '比较：A 比 B……；so với：与……相比。', cmp: '语序和汉语不同：汉语“A 比 B 高”，越南语 “A cao hơn B”（A 高过 B）。', ex: `Anh ấy cao hơn tôi.|他比我高。` },
  ] },
{ id: 'v32', lv: 3, t: 'Bài 2: Sức khỏe', tz: '第二课：健康', talk: 'doctor',
  goal: '描述病情、看医生、给建议。学会 bị、thấy、nên / không nên。',
  w: 'sức khỏe=健康 · bị ốm=生病 · cảm=感冒 · sốt=发烧 · ho=咳嗽 · đau đầu=头疼 · đau bụng=肚子疼 · bệnh viện=医院 · khám bệnh=看病 · thuốc=药 · nghỉ ngơi=休息 · tập thể dục=锻炼 · bị=遭受 · thấy=觉得',
  ph: `Tôi thấy hơi mệt, chắc bị cảm rồi.|我觉得有点儿累，大概感冒了。
Anh bị sốt bao lâu rồi?|你发烧多久了？
Chị nên uống nhiều nước.|你应该多喝水。
Không nên thức khuya.|不应该熬夜。
Sáng nào tôi cũng tập thể dục.|我每天早上都锻炼。`,
  g: [
    { p: 'bị + động từ / bệnh', zh: '表示遭受不好的事：bị ốm（生病）、bị mất（丢了）。', cmp: '类似汉语“被”，但更常用于生病、受伤等。', ex: `Tôi bị đau đầu.|我头疼。` },
    { p: 'thấy + tính từ', zh: '“觉得……”，表达身体或心理感受。', ex: `Em thấy đỡ hơn rồi.|我觉得好些了。` },
  ] },
{ id: 'v33', lv: 3, t: 'Bài 3: Học tập', tz: '第三课：学习',
  goal: '谈学习经历、方法、考试。学会 càng … càng、vừa … vừa、để。',
  w: 'học tập=学习 · thi=考试 · đỗ=考上 · trượt=没考上 · điểm=分数 · bài tập=作业 · ôn tập=复习 · chăm chỉ=勤奋 · luyện=练习 · phát âm=发音 · từ vựng=词汇 · ngữ pháp=语法 · tiến bộ=进步 · kinh nghiệm=经验',
  ph: `Càng học tiếng Việt, tôi càng thấy hay.|越学越南语，我越觉得有意思。
Tôi vừa đi làm vừa đi học.|我一边工作一边上学。
Để nói giỏi, phải luyện mỗi ngày.|为了说得好，必须每天练习。
Kỳ thi vừa rồi tôi được tám điểm.|上次考试我得了八分。
Phát âm của bạn tiến bộ nhiều lắm.|你的发音进步很大。`,
  g: [
    { p: 'càng … càng …', zh: '越……越……', cmp: '和汉语结构完全对应。', ex: `Càng nghe càng hiểu.|越听越懂。` },
    { p: 'vừa … vừa …', zh: '一边……一边……；又……又……', ex: `Món này vừa rẻ vừa ngon.|这道菜又便宜又好吃。` },
    { p: 'để + động từ', zh: '“为了……”，表示目的。', ex: `Tôi học tiếng Việt để làm việc ở Việt Nam.|我学越南语是为了在越南工作。` },
  ] },
{ id: 'v34', lv: 3, t: 'Bài 4: Tiền bạc', tz: '第四课：金钱', talk: 'bank',
  goal: '买卖、讲价、银行、换钱。学会 đắt / rẻ、bớt、chỉ … thôi、mới。',
  w: 'tiền=钱 · đồng=越南盾 · nghìn=千 · triệu=百万 · đắt=贵 · rẻ=便宜 · trả giá=讲价 · bớt=减（价）· đổi tiền=换钱 · tỷ giá=汇率 · thẻ=卡 · tiền mặt=现金 · tiết kiệm=节约；储蓄 · chuyển khoản=转账',
  ph: `Cái này bao nhiêu tiền?|这个多少钱？
Ba trăm nghìn đồng.|三十万越南盾。
Đắt quá, bớt cho tôi một chút đi.|太贵了，便宜一点儿吧。
Tôi chỉ có tiền mặt thôi.|我只有现金。
Ở đây đổi tiền tỷ giá bao nhiêu?|这里换钱汇率是多少？`,
  g: [
    { p: 'chỉ … thôi', zh: '“只……而已”', ex: `Tôi chỉ xem thôi.|我只是看看。` },
    { p: 'Cách đọc giá tiền', zh: '越南盾单位大：nghìn（千）、trăm nghìn（十万）、triệu（百万）。口语常省略 đồng：“năm mươi nghìn”。', ex: `hai trăm năm mươi nghìn|二十五万
một triệu rưỡi|一百五十万` },
  ] },
{ id: 'v35', lv: 3, t: 'Bài 5: Hình như tôi đã gặp anh ở đâu rồi thì phải (Ôn tập)', tz: '第五课：我好像在哪儿见过你（复习）',
  goal: '复习 1–4 课；表达不确定：hình như … thì phải、chắc、có lẽ。',
  w: 'hình như=好像 · chắc=大概 · có lẽ=也许 · nhớ=记得 · quên=忘记 · nhận ra=认出 · lâu rồi=很久了 · tình cờ=偶然 · gặp lại=再见到',
  ph: `Hình như tôi đã gặp anh ở đâu rồi thì phải.|我好像在哪儿见过你。
Chắc là ở lớp tiếng Việt năm ngoái.|大概是在去年的越南语班。
Lâu rồi không gặp!|好久不见！
Có lẽ mai trời mưa.|也许明天下雨。`,
  g: [
    { p: 'hình như … (thì phải)', zh: '“好像……”，语气不确定；句末加 thì phải 更委婉。', ex: `Hình như anh ấy không đến thì phải.|他好像不来了。` },
  ] },
{ id: 'v36', lv: 3, t: 'Bài 6: Y phục', tz: '第六课：服装',
  goal: '买衣服、谈穿着。学会 mặc / đội / đi（穿戴动词）、vừa、thử。',
  w: 'quần áo=衣服 · áo dài=奥黛 · áo sơ mi=衬衫 · quần=裤子 · váy=裙子 · giày=鞋 · mũ=帽子 · mặc=穿（衣服）· đội=戴（帽子）· đi=穿（鞋）· đeo=戴（眼镜、首饰）· thử=试 · vừa=合身 · rộng=宽 · chật=紧 · màu=颜色',
  ph: `Tôi mặc thử cái áo này được không?|我可以试穿这件衣服吗？
Áo này hơi rộng, có cỡ nhỏ hơn không?|这件有点儿大，有小一号的吗？
Đôi giày này vừa quá!|这双鞋正合适！
Phụ nữ Việt Nam mặc áo dài rất đẹp.|越南女性穿奥黛很漂亮。`,
  g: [
    { p: 'mặc · đội · đi · đeo', zh: '越南语按身体部位用不同的“穿戴”动词：衣服 mặc，帽子 đội，鞋袜 đi，眼镜首饰 đeo。', cmp: '汉语分“穿 / 戴”两类，越南语分得更细。', ex: `đội mũ|戴帽子
đi giày|穿鞋` },
  ],
  note: [['文化', '奥黛（áo dài）是越南传统服装，学生、空姐、婚礼上常见。']] },
{ id: 'v37', lv: 3, t: 'Bài 7: Nhà ở', tz: '第七课：住房', talk: 'rent',
  goal: '租房、描述房子。学会 cho thuê、được（被允许）、mà（转折/强调）。',
  w: 'nhà ở=住房 · căn hộ=公寓 · phòng ngủ=卧室 · phòng khách=客厅 · nhà bếp=厨房 · nhà vệ sinh=卫生间 · tầng=层 · tiền thuê=房租 · cho thuê=出租 · hợp đồng=合同 · đặt cọc=押金 · tiện=方便 · sạch sẽ=干净 · ồn=吵',
  ph: `Ở đây có căn hộ cho thuê không?|这里有公寓出租吗？
Tiền thuê một tháng là bao nhiêu?|一个月房租多少？
Căn hộ có hai phòng ngủ, gần chợ, rất tiện.|公寓有两个卧室，离市场近，很方便。
Phải đặt cọc hai tháng.|要交两个月押金。
Nhà đẹp mà rẻ.|房子漂亮而且便宜。`,
  g: [
    { p: 'cho thuê / thuê', zh: 'thuê 租（租入），cho thuê 出租（租出）。cho 表示“给别人”。', ex: `Tôi muốn thuê nhà.|我想租房。` },
  ] },
{ id: 'v38', lv: 3, t: 'Bài 8: Gia đình', tz: '第八课：家庭',
  goal: '谈家庭关系、传统。学会亲属称呼、vẫn、đều、lẫn nhau。',
  w: 'họ hàng=亲戚 · ông nội=爷爷 · ông ngoại=外公 · cô=姑姑 · chú=叔叔 · dì=姨 · cậu=舅舅 · cháu=孙子；侄子 · con dâu=儿媳 · con rể=女婿 · nhiều thế hệ=几代人 · kính trọng=尊敬 · chăm sóc=照顾 · vẫn=仍然',
  ph: `Ở Việt Nam, nhiều gia đình vẫn sống chung ba thế hệ.|在越南，很多家庭还是三代同堂。
Con cháu phải kính trọng ông bà.|子孙要尊敬祖父母。
Ông ngoại tôi năm nay tám mươi tuổi.|我外公今年八十岁。
Anh chị em luôn giúp đỡ lẫn nhau.|兄弟姐妹总是互相帮助。`,
  g: [
    { p: 'nội / ngoại', zh: 'nội 指父亲那边（ông nội 爷爷），ngoại 指母亲那边（ông ngoại 外公）。', cmp: '对应汉语“爷爷 / 外公”的区分；越南语用同一个词加 nội/ngoại。', ex: `bà nội · bà ngoại|奶奶 · 外婆` },
    { p: 'vẫn', zh: '“仍然、还是”，放在动词前。', ex: `Anh ấy vẫn chưa về.|他还没回来。` },
  ] },
{ id: 'v39', lv: 3, t: 'Bài 9: Kỳ nghỉ', tz: '第九课：假期',
  goal: '谈旅游计划和经历。学会 đã từng、chưa bao giờ、định、vừa mới。',
  w: 'kỳ nghỉ=假期 · du lịch=旅游 · đặt phòng=订房 · khách sạn=宾馆 · vé=票 · hành lý=行李 · bãi biển=海滩 · phong cảnh=风景 · đặc sản=特产 · chụp ảnh=照相 · định=打算 · đã từng=曾经 · vừa mới=刚刚',
  ph: `Kỳ nghỉ hè này anh định đi đâu?|这个暑假你打算去哪儿？
Tôi định đi Hạ Long.|我打算去下龙湾。
Chị đã từng đến Huế chưa?|你去过顺化吗？
Tôi chưa bao giờ đi máy bay.|我从来没坐过飞机。
Tôi vừa mới đặt phòng khách sạn.|我刚刚订了宾馆。`,
  g: [
    { p: 'đã từng … / chưa bao giờ …', zh: '表示经历：“曾经……/从来没……”。', cmp: '相当于汉语“过”。', ex: `Tôi đã từng ăn sầu riêng.|我吃过榴莲。` },
    { p: 'định + động từ', zh: '“打算……”', ex: `Tôi định học thạc sĩ.|我打算读硕士。` },
  ] },
{ id: 'v310', lv: 3, t: 'Bài 10: Lo gì mà xa quá vậy, em? (Ôn tập)', tz: '第十课：担心那么远的事干什么？（复习）',
  goal: '复习 6–9 课；用 mà、vậy、chứ 等语气词表达情绪。',
  w: 'lo=担心 · tương lai=未来 · kế hoạch=计划 · cố gắng=努力 · chắc chắn=一定 · thành công=成功 · bình tĩnh=冷静 · chứ=当然；嘛 · vậy=那么；呢',
  ph: `Lo gì mà xa quá vậy, em?|你担心那么远的事干什么？
Cứ bình tĩnh, chắc chắn sẽ ổn thôi.|别着急，一定会好的。
Anh đi chứ?|你去吧？（当然去吧）
Cố gắng lên, em sẽ thành công!|加油，你会成功的！`,
  g: [
    { p: 'Động từ + gì mà … vậy?', zh: '反问：“干嘛……呢？”，带点责备或安慰。', ex: `Khóc gì mà khóc?|哭什么哭？` },
    { p: '… chứ', zh: '句末 chứ 表示理所当然或确认：“当然……/……吧？”。', ex: `Tất nhiên là đi chứ!|当然去啦！` },
  ] },
];
const lines = s => (s || '').trim().split('\n').map(x => x.split('|').map(y => y.trim()));
window.LESSONS_VI = L.map(x => ({ ...x, vocab: x.w.split(/\s*·\s*/).map(p => { const i = p.indexOf('='); return [p.slice(0, i).trim(), p.slice(i + 1).trim()]; }), words: x.w.split(/\s*·\s*/).map(p => p.split('=')[0].trim()), phrases: lines(x.ph), grammar: x.g.map(g => ({ ...g, vi: g.zh, ex: lines(g.ex) })) }));
if (window.COURSE_LEVELS) window.COURSE_LEVELS.vi = [{ id: '0', name: 'Ngữ âm · 语音' }, { id: '1', name: 'Sơ cấp · 初级 (VSL 1)' }, { id: '2', name: 'Sơ cấp 2 · 初级二 (VSL 2)' }, { id: '3', name: 'Trung cấp · 中级 (VSL 3)' }, { id: '4', name: 'Trung cấp 2 · 中级二' }, { id: '5', name: 'Cao cấp · 高级' }];
})();
