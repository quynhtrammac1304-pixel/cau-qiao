/* Giáo trình tiếng Trung sơ cấp (bản đầu, bám theo HSK 1–3).
   Khi đọc được tài liệu trong Notebook, các bài sẽ được bổ sung / sắp xếp lại theo tài liệu đó.
   words: chữ Hán có trong VOCAB_RAW · phrases: câu mẫu [chữ Hán, tiếng Việt]
   grammar: { p: cấu trúc, vi: giải thích, ex: [[chữ Hán, tiếng Việt], ...] } · talk: id hội thoại · read: id đoạn shadowing */
window.LESSONS_ZH = [
  { id: 'l1', lv: 1, t: 'Bài 1. Xin chào', tz: '第一课 你好', goal: 'Chào hỏi, cảm ơn, xin lỗi, tạm biệt. Làm quen với 4 thanh điệu.',
    words: ['你好','谢谢','不客气','对不起','没关系','再见','我','你','他','她'],
    phrases: [['你好！','Xin chào!'],['谢谢你！','Cảm ơn bạn!'],['不客气。','Không có gì.'],['对不起。','Xin lỗi.'],['没关系。','Không sao.'],['再见！','Tạm biệt!']],
    grammar: [
      { p: 'Biến điệu thanh 3: 3 + 3 → 2 + 3', vi: 'Hai âm tiết thanh 3 đứng liền nhau thì âm đầu đọc thành thanh 2. Chữ viết vẫn giữ dấu thanh 3.', ex: [['你好 nǐ hǎo → ní hǎo','Xin chào'],['很好 hěn hǎo → hén hǎo','Rất tốt']] },
      { p: 'Biến điệu 不: 不 + thanh 4 → bú', vi: '不 bình thường đọc thanh 4 (bù), nhưng đứng trước một âm thanh 4 thì đọc thành thanh 2 (bú).', ex: [['不客气 bú kèqi','Không có gì'],['不是 bú shì','Không phải']] },
    ], talk: 'greet' },
  { id: 'l2', lv: 1, t: 'Bài 2. Bạn tên là gì?', tz: '第二课 你叫什么名字？', goal: 'Hỏi tên, quốc tịch. Câu hỏi với 吗 và 什么.',
    words: ['叫','什么','是','不','人','中国','老师','学生','朋友','认识','吗'],
    phrases: [['你叫什么名字？','Bạn tên là gì?'],['我叫阿兰。','Tôi tên là Lan.'],['你是中国人吗？','Bạn là người Trung Quốc à?'],['我不是中国人，我是越南人。','Tôi không phải người Trung Quốc, tôi là người Việt Nam.']],
    grammar: [
      { p: 'A 是 B', vi: '是 nghĩa là "là", nối hai danh từ. Phủ định: A 不是 B.', ex: [['我是学生。','Tôi là học sinh.'],['他不是老师。','Anh ấy không phải giáo viên.']] },
      { p: 'Câu + 吗？', vi: 'Thêm 吗 vào cuối câu trần thuật để thành câu hỏi có/không, giống "…không?" hay "…à?" trong tiếng Việt.', ex: [['你是老师吗？','Bạn là giáo viên à?'],['你好吗？','Bạn khỏe không?']] },
      { p: 'Từ để hỏi 什么 / 谁 / 哪', vi: 'Từ để hỏi đứng đúng vị trí của thông tin cần hỏi, không đảo lên đầu câu (giống tiếng Việt).', ex: [['你叫什么？','Bạn tên là gì?'],['他是谁？','Anh ấy là ai?']] },
    ], talk: 'greet', read: 'me' },
  { id: 'l3', lv: 1, t: 'Bài 3. Gia đình tôi', tz: '第三课 我的家', goal: 'Giới thiệu gia đình, đếm người. Dùng 有, 几 và lượng từ 个/口.',
    words: ['家','爸爸','妈妈','儿子','女儿','有','几','一','二','三','四','五'],
    phrases: [['你家有几口人？','Nhà bạn có mấy người?'],['我家有四口人。','Nhà tôi có bốn người.'],['我有一个妹妹。','Tôi có một em gái.']],
    grammar: [
      { p: '有 / 没有', vi: '有 là "có" (sở hữu, tồn tại). Phủ định dùng 没有, không dùng 不有.', ex: [['我有哥哥。','Tôi có anh trai.'],['我没有姐姐。','Tôi không có chị gái.']] },
      { p: 'Số + lượng từ + danh từ', vi: 'Giữa số và danh từ phải có lượng từ, giống loại từ tiếng Việt (một CON mèo, một QUYỂN sách). 个 là lượng từ chung nhất.', ex: [['一个人','một người'],['三本书','ba quyển sách']] },
      { p: '几 hỏi số lượng nhỏ', vi: '几 dùng khi đoán số dưới 10, luôn đi với lượng từ.', ex: [['你有几个朋友？','Bạn có mấy người bạn?']] },
    ], read: 'me' },
  { id: 'l4', lv: 1, t: 'Bài 4. Số đếm và thời gian', tz: '第四课 现在几点？', goal: 'Đếm 1–100, hỏi giờ, ngày, thứ.',
    words: ['六','七','八','九','十','现在','点','今天','明天','昨天','年','月'],
    phrases: [['现在几点？','Bây giờ mấy giờ?'],['现在八点。','Bây giờ tám giờ.'],['今天星期几？','Hôm nay thứ mấy?'],['今天几月几号？','Hôm nay ngày mấy tháng mấy?']],
    grammar: [
      { p: 'Trật tự thời gian: lớn → nhỏ', vi: 'Tiếng Trung nói năm → tháng → ngày → giờ, ngược với tiếng Việt.', ex: [['2026年12月5日','ngày 5 tháng 12 năm 2026'],['明天早上八点','8 giờ sáng mai']] },
      { p: 'Thời gian đứng trước động từ', vi: 'Trạng ngữ thời gian đặt trước động từ (hoặc đầu câu), không đặt cuối câu như tiếng Việt.', ex: [['我明天去北京。','Ngày mai tôi đi Bắc Kinh.']] },
    ], talk: 'taxi' },
  { id: 'l5', lv: 1, t: 'Bài 5. Đi mua sắm', tz: '第五课 这个多少钱？', goal: 'Hỏi giá, mặc cả, chọn đồ.',
    words: ['钱','块','买','东西','衣服','多少','大','小','多','少'],
    phrases: [['这个多少钱？','Cái này bao nhiêu tiền?'],['太贵了！','Đắt quá!'],['便宜一点儿吧。','Rẻ một chút đi.'],['我要这个。','Tôi lấy cái này.']],
    grammar: [
      { p: '多少 / 几', vi: '多少 hỏi số lượng bất kỳ (không cần lượng từ), dùng khi hỏi giá.', ex: [['多少钱？','Bao nhiêu tiền?']] },
      { p: '太 + tính từ + 了', vi: 'Diễn tả "quá…", thường kèm cảm xúc.', ex: [['太贵了！','Đắt quá!'],['太好了！','Tốt quá!']] },
      { p: 'Tính từ + 一点儿', vi: 'Sau tính từ để nói "hơn một chút" khi so sánh, mặc cả.', ex: [['便宜一点儿','rẻ hơn một chút'],['大一点儿的','cái to hơn một chút']] },
    ], talk: 'shop' },
  { id: 'l6', lv: 1, t: 'Bài 6. Ăn uống', tz: '第六课 你想吃什么？', goal: 'Gọi món, nói sở thích ăn uống. Dùng 想, 要, 喜欢.',
    words: ['吃','喝','米饭','面条','水','茶','苹果','水果','菜','饭店','想','喜欢'],
    phrases: [['你想吃什么？','Bạn muốn ăn gì?'],['我想吃面条。','Tôi muốn ăn mì.'],['我喜欢喝茶。','Tôi thích uống trà.']],
    grammar: [
      { p: '想 / 要 + động từ', vi: '想 là "muốn" (nhẹ nhàng), 要 là "muốn, cần" (dứt khoát hơn). Khi gọi món thường dùng 要.', ex: [['我想喝咖啡。','Tôi muốn uống cà phê.'],['我要一碗米饭。','Cho tôi một bát cơm.']] },
      { p: '很 + tính từ', vi: 'Tính từ làm vị ngữ thường có 很 đứng trước, không dùng 是.', ex: [['这个菜很好吃。','Món này rất ngon.']] },
    ], talk: 'food' },
  { id: 'l7', lv: 1, t: 'Bài 7. Ở đâu?', tz: '第七课 你住在哪儿？', goal: 'Hỏi và chỉ nơi chốn, hỏi đường. Dùng 在.',
    words: ['在','住','哪儿','学校','医院','商店','北京','去','来','出租车'],
    phrases: [['你住在哪儿？','Bạn sống ở đâu?'],['洗手间在哪儿？','Nhà vệ sinh ở đâu?'],['我去学校。','Tôi đến trường.']],
    grammar: [
      { p: 'Chủ ngữ + 在 + nơi chốn', vi: '在 là "ở". Nơi chốn + động từ: 在 + nơi chốn đứng TRƯỚC động từ.', ex: [['我在学校。','Tôi ở trường.'],['我在家吃饭。','Tôi ăn cơm ở nhà.']] },
    ], talk: 'way' },
  { id: 'l8', lv: 2, t: 'Bài 8. Cuối tuần làm gì?', tz: '第八课 周末你做什么？', goal: 'Nói về sở thích, hoạt động. Phân biệt 会, 能.',
    words: ['唱歌','跳舞','游泳','旅游','运动','玩','会','能','喜欢'],
    phrases: [['你周末做什么？','Cuối tuần bạn làm gì?'],['我喜欢看电影。','Tôi thích xem phim.'],['你会游泳吗？','Bạn biết bơi không?']],
    grammar: [
      { p: '会 / 能', vi: '会: biết làm (do học mà có). 能: có thể (đủ điều kiện, được phép).', ex: [['我会说中文。','Tôi biết nói tiếng Trung.'],['我今天不能去。','Hôm nay tôi không đi được.']] },
    ], read: 'day' },
  { id: 'l9', lv: 2, t: 'Bài 9. Đã làm gì rồi?', tz: '第九课 你吃饭了吗？', goal: 'Nói về việc đã xảy ra. Dùng 了 và 过.',
    words: ['昨天','早上','晚上','时间','准备','找','等','送'],
    phrases: [['你吃饭了吗？','Bạn ăn cơm chưa?'],['我吃了。','Tôi ăn rồi.'],['你去过北京吗？','Bạn đã từng đến Bắc Kinh chưa?'],['我还没去过。','Tôi vẫn chưa từng đi.']],
    grammar: [
      { p: 'Động từ + 了', vi: 'Hành động đã hoàn thành, giống "rồi / đã". Phủ định: 没 + động từ (bỏ 了).', ex: [['我买了一本书。','Tôi đã mua một quyển sách.'],['我没买。','Tôi chưa mua.']] },
      { p: 'Động từ + 过', vi: 'Kinh nghiệm đã từng làm. Phủ định: 没 + động từ + 过.', ex: [['我去过中国。','Tôi đã từng đến Trung Quốc.'],['我没吃过烤鸭。','Tôi chưa từng ăn vịt quay.']] },
    ], talk: 'late', read: 'market' },
  { id: 'l10', lv: 2, t: 'Bài 10. Thời tiết và so sánh', tz: '第十课 今天比昨天冷', goal: 'Nói về thời tiết, so sánh với 比.',
    words: ['热','冷','雪','快','慢','远','近','新','贵','便宜'],
    phrases: [['今天比昨天冷。','Hôm nay lạnh hơn hôm qua.'],['外面在下雨。','Bên ngoài đang mưa.'],['别忘了带伞。','Đừng quên mang ô.']],
    grammar: [
      { p: 'A 比 B + tính từ', vi: 'So sánh hơn. Không dùng 很 trước tính từ trong câu so sánh.', ex: [['他比我高。','Anh ấy cao hơn tôi.'],['地铁比公共汽车快。','Tàu điện ngầm nhanh hơn xe buýt.']] },
      { p: '在 + động từ (đang)', vi: 'Hành động đang diễn ra, thường thêm 呢 ở cuối câu.', ex: [['我在学习呢。','Tôi đang học.']] },
    ], talk: 'weather' },
  { id: 'l11', lv: 2, t: 'Bài 11. Đi khám bệnh', tz: '第十一课 我有点儿不舒服', goal: 'Mô tả triệu chứng, mua thuốc.',
    words: ['医生','医院','累','健康','检查','注意'],
    phrases: [['我有点儿不舒服。','Tôi hơi khó chịu trong người.'],['你应该去看医生。','Bạn nên đi khám bác sĩ.']],
    grammar: [
      { p: '有点儿 + tính từ', vi: '"Hơi…", thường mang ý không hài lòng. Khác với tính từ + 一点儿 (dùng khi so sánh).', ex: [['有点儿累','hơi mệt'],['有点儿贵','hơi đắt']] },
      { p: '应该 + động từ', vi: '"Nên…", đưa ra lời khuyên.', ex: [['你应该多休息。','Bạn nên nghỉ ngơi nhiều.']] },
    ], talk: 'doctor' },
  { id: 'l12', lv: 3, t: 'Bài 12. Công việc', tz: '第十二课 我在找工作', goal: 'Phỏng vấn, giới thiệu năng lực. Câu phức 虽然…但是, 如果…就.',
    words: ['公司','努力','解决','相信','同意','重要','简单'],
    phrases: [['我对这个工作很感兴趣。','Tôi rất hứng thú với công việc này.'],['虽然很累，但是很开心。','Tuy rất mệt nhưng rất vui.'],['如果明天下雨，我们就不去了。','Nếu mai mưa thì chúng ta không đi nữa.']],
    grammar: [
      { p: '虽然…，但是…', vi: '"Tuy… nhưng…". Có thể bỏ một trong hai từ nối.', ex: [['虽然中文很难，但是很有意思。','Tuy tiếng Trung khó nhưng rất thú vị.']] },
      { p: '如果…，就…', vi: '"Nếu… thì…". 就 đứng sau chủ ngữ của vế sau.', ex: [['如果你有时间，就来我家吧。','Nếu bạn có thời gian thì đến nhà tôi nhé.']] },
    ], talk: 'interview', read: 'pod1' },
  { id: 'l13', lv: 3, t: 'Bài 13. Câu chữ 把 và câu bị động 被', tz: '第十三课 把字句和被字句', goal: 'Nhấn mạnh tác động lên sự vật.',
    words: ['练习','检查','发现','干净'],
    phrases: [['我把作业写完了。','Tôi đã làm xong bài tập rồi.'],['我被老师表扬了。','Tôi được cô giáo khen.']],
    grammar: [
      { p: 'Chủ ngữ + 把 + tân ngữ + động từ + thành phần khác', vi: 'Đưa tân ngữ lên trước động từ để nói đã xử lý nó thế nào. Động từ không được đứng trơ trọi.', ex: [['请把门关上。','Làm ơn đóng cửa lại.'],['我把钱包丢了。','Tôi làm mất ví rồi.']] },
      { p: 'Chủ ngữ + 被 + người làm + động từ', vi: 'Câu bị động, gần với "bị / được" của tiếng Việt.', ex: [['我的自行车被偷了。','Xe đạp của tôi bị trộm rồi.']] },
    ], talk: 'lost', read: 'crow' },
];
