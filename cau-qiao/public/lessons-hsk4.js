/* Giáo trình HSK 4 (Cầu · 桥 biên soạn). Chủ đề và điểm ngữ pháp theo trình tự cấp 4 của HSK 3.0;
   bài khóa, giải thích và ví dụ là nội dung riêng của Cầu. Bài khóa: scripts/texts-zh-src/d.js. */
window.addLessons('zh', [
{ id: 'd1', lv: 4, t: 'Bài 1. Đi du học Trung Quốc', tz: '第一课 留学生活',
  goal: 'Nói về việc xin học, học bổng, giai đoạn mới. 任何, 要是…就…, 随着, 一方面…另一方面….',
  w: '申请 奖学金 录取 本科 研究生 学分 讲座 教授 阶段 期待 交际 口语 词汇 论文 任何 随着',
  ph: `我申请到了奖学金。|Tôi xin được học bổng rồi.
任何问题都可以来问我。|Bất kỳ vấn đề gì cũng có thể đến hỏi tôi.
随着时间的变化，我越来越适应这里的生活了。|Theo thời gian, tôi ngày càng thích nghi với cuộc sống ở đây.
要是你有空，就来听讲座吧。|Nếu bạn rảnh thì đến nghe tọa đàm nhé.
一方面我想提高口语，另一方面也想多交朋友。|Một mặt tôi muốn nâng cao khẩu ngữ, mặt khác cũng muốn kết thêm bạn.`,
  g: [
    { p: '任何 + danh từ + 都/也 …', vi: '"Bất kỳ … nào": mở rộng phạm vi tới tất cả, thường đi với 都/也.', ex: `任何人都可以参加这个讲座。|Bất kỳ ai cũng có thể tham gia buổi tọa đàm này.
我没有任何意见。|Tôi không có ý kiến gì cả.` },
    { p: '要是 … ，就 …', vi: 'Câu giả thiết: "nếu … thì …". 要是 thân mật hơn 如果, dùng nhiều trong khẩu ngữ.', ex: `要是明天下雨，我们就不去了。|Nếu mai mưa thì chúng ta không đi nữa.
要是你不明白，就问老师。|Nếu bạn không hiểu thì hỏi thầy.` },
    { p: '随着 + danh từ/cụm, …', vi: '"Cùng với / theo đà …": nêu một thay đổi kéo theo thay đổi khác. Thường đứng đầu câu.', ex: `随着经济的发展，人们的生活越来越好。|Cùng với sự phát triển kinh tế, đời sống ngày càng tốt hơn.
随着年龄的增长，他变得更冷静了。|Theo tuổi tác, anh ấy trở nên điềm tĩnh hơn.` },
    { p: '一方面 … ，另一方面 …', vi: 'Nêu hai mặt, hai lý do song song: "một mặt …, mặt khác …".', ex: `一方面我想学汉语，另一方面也想了解中国文化。|Một mặt tôi muốn học tiếng Trung, mặt khác cũng muốn hiểu văn hóa Trung Quốc.` },
  ] },
{ id: 'd2', lv: 4, t: 'Bài 2. Thuê được nhà ưng ý', tz: '第二课 租房子',
  goal: 'Hỏi vị trí, tiện nghi, hợp đồng thuê nhà. X就是了, …却…, 并, 由于.',
  w: '中介 合同 位置 距离 阳台 暖气 装修 维修 设施 舒适 居住 楼梯 免费 确认 由于',
  ph: `这套房子位置很好，离地铁站不远。|Căn nhà này vị trí rất tốt, cách ga tàu điện không xa.
你放心，有问题打电话给我就是了。|Bạn yên tâm, có vấn đề cứ gọi cho tôi là được.
房子不大，却很舒适。|Nhà không lớn nhưng rất thoải mái.
由于价格太高，我没租那套。|Do giá quá cao nên tôi không thuê căn đó.
签合同以前，请再确认一下。|Trước khi ký hợp đồng, hãy xác nhận lại một lần.`,
  g: [
    { p: '… 就是了', vi: 'Cuối câu, giọng trấn an hoặc khẳng định: "cứ … là được", "… thôi mà".', ex: `你别担心，明天我来就是了。|Bạn đừng lo, mai tôi đến là được.
不会就问，问清楚就是了。|Không biết thì hỏi, hỏi rõ là xong.` },
    { p: '… ，却 …', vi: 'Chuyển ý: "nhưng, lại …". 却 là phó từ, đứng sau chủ ngữ, trước động từ/tính từ.', cmp: 'Khác 但是 (liên từ đứng đầu vế), 却 phải đứng sau chủ ngữ.', ex: `他很年轻，却很有经验。|Anh ấy còn trẻ nhưng rất có kinh nghiệm.
我等了他半天，他却没来。|Tôi đợi anh ấy cả buổi mà anh ấy lại không đến.` },
    { p: '并 (liên từ / phó từ)', vi: 'Liên từ: "và, đồng thời" nối hai động từ. Phó từ: 并 + 不/没 nhấn mạnh phủ định "hoàn toàn không (như bạn nghĩ)".', ex: `我们讨论并通过了这个计划。|Chúng tôi đã thảo luận và thông qua kế hoạch này.
这件事并不难。|Việc này hoàn toàn không khó.` },
    { p: '由于 …，(所以/因此) …', vi: 'Nêu nguyên nhân, trang trọng hơn 因为; vế sau hay dùng 所以/因此.', ex: `由于天气不好，航班推迟了。|Do thời tiết xấu, chuyến bay bị hoãn.` },
  ] },
{ id: 'd3', lv: 4, t: 'Bài 3. Quét mã bằng điện thoại', tz: '第三课 扫码',
  goal: 'Nói về thanh toán, mua sắm trên mạng. X是X，就是…, 不仅…还…, 甚至, …于是….',
  w: '微信 网络 智能 下载 登录 密码 红包 购物 快递 汇率 二手 充电 充电器 甚至 于是 不仅',
  ph: `用手机扫一下就能付钱。|Quét điện thoại một cái là trả được tiền.
这个手机好是好，就是太贵了。|Điện thoại này tốt thì tốt thật, chỉ có điều đắt quá.
网上购物不仅方便，而且便宜。|Mua sắm trên mạng không chỉ tiện mà còn rẻ.
他忙得甚至忘了吃饭。|Anh ấy bận đến mức thậm chí quên cả ăn cơm.
手机没电了，于是我去买了个充电器。|Điện thoại hết pin, thế là tôi đi mua một cái sạc.`,
  g: [
    { p: 'X 是 X，就是 / 不过 …', vi: 'Công nhận một mặt rồi nêu điểm chưa được: "X thì X thật, chỉ là …".', ex: `这件衣服漂亮是漂亮，就是有点儿贵。|Áo này đẹp thì đẹp, chỉ hơi đắt.
他聪明是聪明，不过不太努力。|Cậu ấy thông minh thì thông minh, nhưng không chăm lắm.` },
    { p: '不仅 / 不光 … ，还 / 而且 …', vi: 'Câu tăng tiến: "không chỉ … mà còn …".', ex: `她不仅会说汉语，还会说日语。|Cô ấy không chỉ nói được tiếng Trung mà còn nói được tiếng Nhật.` },
    { p: '甚至', vi: '"Thậm chí": đưa ra trường hợp nổi bật nhất để nhấn mạnh.', ex: `现在很多老人甚至用手机买菜。|Bây giờ nhiều người già thậm chí dùng điện thoại mua rau.` },
    { p: '… ，于是 …', vi: 'Việc sau nối tiếp do việc trước gây ra: "thế là …".', ex: `外面下雨了，于是我们决定在家看电影。|Bên ngoài mưa, thế là chúng tôi quyết định ở nhà xem phim.` },
  ] },
{ id: 'd4', lv: 4, t: 'Bài 4. Rất vui vì giúp được bạn', tz: '第四课 帮忙',
  goal: 'Nhờ và giúp đỡ, nói kịp/không kịp. V得了/V不了, 再说, 既…又…, 来得及/来不及.',
  w: '热心 招呼 转告 提醒 尽力 尽快 抓紧 临时 布置 摆 擦 再说 来得及 来不及',
  ph: `这么多东西，你一个人拿得了吗？|Nhiều đồ thế này, một mình bạn mang nổi không?
别着急，还来得及。|Đừng vội, vẫn còn kịp.
我会尽力帮你的。|Tôi sẽ cố hết sức giúp bạn.
麻烦你转告他，明天的会改时间了。|Phiền bạn nhắn với anh ấy, cuộc họp mai đổi giờ rồi.
她既热心又细心，大家都喜欢她。|Cô ấy vừa nhiệt tình vừa chu đáo, ai cũng quý.`,
  g: [
    { p: 'Động từ + 得了 / 不了', vi: 'Bổ ngữ khả năng: "(không) … nổi / (không) … được" — nói về sức, thời gian, điều kiện.', ex: `这么多菜，我们吃不了。|Nhiều món thế này chúng ta ăn không hết.
明天的会你去得了吗？|Cuộc họp mai bạn đi được không?` },
    { p: '再说', vi: 'Liên từ: "hơn nữa" (thêm lý do). Động từ: "để sau hãy tính".', ex: `今天太晚了，再说外面还下着雨，明天再去吧。|Hôm nay muộn quá, hơn nữa ngoài trời còn mưa, mai hãy đi.
这件事以后再说吧。|Việc này để sau hãy tính.` },
    { p: '既 … ，又 / 也 …', vi: 'Hai đặc điểm cùng có: "vừa … vừa …", trang trọng hơn 又…又….', ex: `这个办法既简单又省钱。|Cách này vừa đơn giản vừa tiết kiệm.` },
    { p: '来得及 / 来不及', vi: '"Còn kịp / không kịp" (về thời gian). Có thể + động từ phía sau.', ex: `电影七点开始，现在走还来得及。|Phim bảy giờ bắt đầu, bây giờ đi vẫn kịp.
我来不及吃早饭就出门了。|Tôi không kịp ăn sáng đã ra khỏi nhà.` },
  ] },
{ id: 'd5', lv: 4, t: 'Bài 5. "Không sợ cay" và "sợ không cay"', tz: '第五课 吃辣',
  goal: 'Nói về khẩu vị, món ăn các vùng. 至少, 够, 各X各的, 等.',
  w: '辣 酸 咸 淡 浓 讲究 小吃 海鲜 豆腐 盐 套餐 特价 零食 至少 够 各',
  ph: `四川菜很辣，湖南人却说"怕不辣"。|Món Tứ Xuyên rất cay, người Hồ Nam lại nói "sợ không cay".
这家店至少要排半个小时的队。|Quán này ít nhất phải xếp hàng nửa tiếng.
两个菜够不够？|Hai món có đủ không?
我们各点各的吧。|Mỗi người gọi món của mình nhé.
等菜上来了，我们再拍照。|Đợi món lên rồi chúng ta hãy chụp ảnh.`,
  g: [
    { p: '至少', vi: '"Ít nhất": đặt trước số lượng hoặc trước động từ.', ex: `学一门外语至少要两三年。|Học một ngoại ngữ ít nhất mất hai ba năm.
你至少应该告诉我一声。|Ít nhất bạn cũng nên báo tôi một tiếng.` },
    { p: '够', vi: 'Động từ: "đủ" (够 + danh từ / … 够了). Phó từ: 够 + tính từ "khá là, đủ …".', ex: `钱够了，不用再取了。|Tiền đủ rồi, không cần rút thêm.
今天够冷的。|Hôm nay lạnh ghê.` },
    { p: '各 + V + 各的', vi: 'Mỗi người làm phần của mình, không liên quan nhau.', ex: `下了班，大家各回各的家。|Tan làm, ai về nhà nấy.
我们各付各的。|Chúng ta ai trả phần nấy.` },
    { p: '等 + việc A + (以后)，再 / 就 + việc B', vi: '"Đợi … rồi …": việc B xảy ra sau khi việc A hoàn thành.', ex: `等我做完作业，就跟你去逛街。|Đợi tôi làm xong bài tập rồi đi dạo phố với bạn.` },
  ] },
{ id: 'd6', lv: 4, t: 'Bài 6. Tôi đi khám bệnh cùng bạn', tz: '第六课 看病',
  goal: 'Mô tả triệu chứng, đi bệnh viện. 厉害, (没)有什么(好)X的, 偶尔, …好….',
  w: '肚子 恶心 打针 手术 护士 内科 体检 治疗 呼吸 药物 缓解 难免 厉害 偶尔',
  ph: `我肚子疼得厉害，还有点儿恶心。|Tôi đau bụng dữ lắm, còn hơi buồn nôn.
这点儿小病，没什么好担心的。|Bệnh vặt thế này có gì đáng lo đâu.
我偶尔也会失眠。|Thỉnh thoảng tôi cũng mất ngủ.
你把电话号码留下，好让医生联系你。|Bạn để lại số điện thoại để bác sĩ liên lạc với bạn.
每年都应该做一次体检。|Năm nào cũng nên khám sức khỏe một lần.`,
  g: [
    { p: '厉害', vi: 'Tính từ: "giỏi, lợi hại" (khen); làm bổ ngữ "… dữ lắm" (mức độ cao): V/Adj + 得 + 厉害.', ex: `她的汉语真厉害！|Tiếng Trung của cô ấy giỏi thật!
我头疼得厉害。|Tôi đau đầu dữ lắm.` },
    { p: '(没) 有什么 (好) + V + 的', vi: '"Có gì (đáng) … đâu": coi nhẹ, không đáng để làm.', ex: `这有什么好哭的？|Chuyện này có gì đáng khóc đâu?
没什么好说的，就这么办吧。|Chẳng có gì phải bàn, cứ thế mà làm.` },
    { p: '偶尔', vi: '"Thỉnh thoảng": tần suất thấp, ngược với 经常.', ex: `我平时不喝酒，偶尔喝一点儿。|Bình thường tôi không uống rượu, thỉnh thoảng uống chút.` },
    { p: '… ，好 + V …', vi: 'Câu mục đích: vế sau nêu mục đích của vế trước, "để …".', ex: `你早点儿睡，好有精神上课。|Bạn ngủ sớm để có tinh thần đi học.` },
  ] },
{ id: 'd7', lv: 4, t: 'Bài 7. Học trong công việc', tz: '第七课 在工作中学习',
  goal: 'Phỏng vấn, đào tạo, kỹ năng nghề. 在…方面, 既然…就…, 拿…来说, 使.',
  w: '企业 培训 面试 简历 效率 承担 待遇 奖金 加班 发挥 积累 技巧 熟练 善于 既然',
  ph: `在语言方面，他进步得很快。|Về mặt ngôn ngữ, anh ấy tiến bộ rất nhanh.
既然你决定了，就好好儿干吧。|Đã quyết định rồi thì làm cho tốt nhé.
拿我来说，刚工作的时候什么都不会。|Lấy tôi làm ví dụ, lúc mới đi làm cái gì cũng không biết.
这次培训使我学到了很多技巧。|Đợt đào tạo này giúp tôi học được nhiều kỹ năng.
面试前要把简历准备好。|Trước khi phỏng vấn phải chuẩn bị xong sơ yếu lý lịch.`,
  g: [
    { p: '在 … 方面', vi: '"Về mặt …, trong lĩnh vực …": giới hạn phạm vi nói tới.', ex: `在工作方面，他很有经验。|Về công việc, anh ấy rất có kinh nghiệm.` },
    { p: '既然 … ，就 …', vi: 'Suy ra từ sự thật đã có: "đã … thì …".', cmp: 'Khác 如果 (giả thiết chưa xảy ra): 既然 nói về điều đã là sự thật.', ex: `既然你不舒服，就早点儿回家吧。|Bạn đã không khỏe thì về nhà sớm đi.` },
    { p: '拿 … 来说', vi: 'Đưa ví dụ: "lấy … mà nói / ví dụ như …".', ex: `很多人喜欢中国菜，拿我的朋友来说，他每周都吃饺子。|Nhiều người thích món Trung, ví dụ bạn tôi tuần nào cũng ăn sủi cảo.` },
    { p: 'Chủ ngữ + 使 + tân ngữ + động từ / tính từ', vi: 'Câu kiêm ngữ với 使: "khiến/làm cho ai …". Trang trọng hơn 让.', ex: `这件事使我很感动。|Chuyện này khiến tôi rất cảm động.
运动使人快乐。|Vận động làm con người vui vẻ.` },
  ] },
{ id: 'd8', lv: 4, t: 'Bài 8. Lúc cần nghỉ thì nghỉ', tz: '第八课 该放松时就放松',
  goal: 'Cân bằng làm việc và nghỉ ngơi. 不管…都…, 否则, 跟…相比, 有A有B.',
  w: '放松 健身 无聊 业余 乐趣 痛快 登山 逛 聚会 睡着 闹钟 精力 否则 不管',
  ph: `不管工作多忙，都要按时吃饭。|Dù công việc bận đến đâu cũng phải ăn đúng giờ.
你得早点儿睡，否则明天起不来。|Bạn phải ngủ sớm, nếu không mai không dậy nổi.
跟去年相比，我现在轻松多了。|So với năm ngoái, bây giờ tôi nhẹ nhõm hơn nhiều.
周末我们去登山，有说有笑，玩儿得很痛快。|Cuối tuần chúng tôi đi leo núi, vừa nói vừa cười, chơi rất đã.
业余时间你一般做什么？|Thời gian rảnh bạn thường làm gì?`,
  g: [
    { p: '不管 … ，都 / 也 …', vi: 'Câu điều kiện: "bất kể/dù … thì cũng …". Sau 不管 thường là câu hỏi hoặc hai khả năng.', ex: `不管刮风还是下雨，他都去健身。|Dù gió hay mưa anh ấy cũng đi tập.
不管你说什么，我也不去。|Bạn nói gì thì tôi cũng không đi.` },
    { p: '… ，否则 …', vi: '"Nếu không thì …": vế sau là hậu quả khi không làm điều ở vế trước.', ex: `快走吧，否则要迟到了。|Đi nhanh lên, nếu không sẽ muộn đấy.` },
    { p: '跟 … 相比', vi: 'So sánh: "so với …". Thường đứng đầu câu.', ex: `跟城市相比，农村的空气更好。|So với thành phố, không khí nông thôn tốt hơn.` },
    { p: '有 A 有 B', vi: 'Có cả A và B (A, B là từ đơn trái nghĩa hoặc cùng loại).', ex: `生活有苦有甜。|Cuộc sống có đắng có ngọt.
他们一路上有说有笑。|Họ vừa đi vừa nói cười.` },
  ] },
{ id: 'd9', lv: 4, t: 'Bài 9. Gặp được anh, thật vừa vặn', tz: '第九课 遇见',
  goal: 'Kể chuyện tình cảm, đám cưới, kỷ niệm. 不…也…, 尽管…但是…, 此, 从来.',
  w: '遇见 约会 梦想 想念 微笑 善良 勇气 婚礼 新郎 新娘 夫妻 默默 青春 怀念 祝福 尽管 此 从来',
  ph: `我从来没想过会在这儿遇见你。|Tôi chưa bao giờ nghĩ sẽ gặp bạn ở đây.
尽管很累，但是他每天都给我打电话。|Mặc dù rất mệt nhưng ngày nào anh ấy cũng gọi cho tôi.
你不说我也知道。|Bạn không nói tôi cũng biết.
从此以后，他们成了好朋友。|Từ đó về sau họ trở thành bạn tốt.
祝福你们！祝新郎新娘幸福！|Chúc phúc cho hai bạn! Chúc cô dâu chú rể hạnh phúc!`,
  g: [
    { p: '不 … 也 …', vi: 'Câu phức rút gọn: "không … cũng …" — kết quả không đổi dù điều kiện ra sao.', ex: `你不去我也去。|Bạn không đi thì tôi cũng đi.
这道题不看答案也会做。|Bài này không xem đáp án cũng làm được.` },
    { p: '尽管 … ，但是 / 可是 …', vi: 'Nhượng bộ: "mặc dù … nhưng …", nhấn mạnh hơn 虽然.', ex: `尽管下着大雨，可是大家都来了。|Mặc dù mưa to nhưng mọi người đều đến.` },
    { p: '此 (đại từ chỉ thị, văn viết)', vi: '"Này, đây": 此时, 此外, 从此, 因此, 在此.', ex: `从此，他再也没迟到过。|Từ đó, anh ấy không đến muộn lần nào nữa.
此外，我们还准备了一些小礼物。|Ngoài ra, chúng tôi còn chuẩn bị một ít quà nhỏ.` },
    { p: '从来 + 不 / 没 …', vi: '"Xưa nay chưa từng / không bao giờ": thường dùng với phủ định.', ex: `他从来不抽烟。|Anh ấy xưa nay không hút thuốc.
我从来没去过北方。|Tôi chưa từng đến miền Bắc.` },
  ] },
{ id: 'd10', lv: 4, t: 'Bài 10. Người phương Nam chưa hiểu cái lạnh phương Bắc', tz: '第十课 南方和北方',
  goal: 'So sánh khí hậu, phong tục hai miền. 说什么也得X, 有的是, 而, 再次.',
  w: '寒冷 季节 冬季 降温 冰雪 围巾 手套 外套 毛衣 帽子 风俗 传统 而 再次 有的是',
  ph: `北方的冬季又干又冷，而南方又湿又冷。|Mùa đông miền Bắc vừa khô vừa lạnh, còn miền Nam vừa ẩm vừa lạnh.
今年冬天我说什么也得去看一次冰雪节。|Mùa đông năm nay dù thế nào tôi cũng phải đi xem lễ hội băng tuyết một lần.
别担心，衣服我有的是。|Đừng lo, áo quần tôi có thiếu gì.
明天又要降温了，出门记得戴帽子和手套。|Mai lại giảm nhiệt độ, ra ngoài nhớ đội mũ đeo găng.
欢迎你们再次来哈尔滨！|Chào mừng các bạn lần nữa đến Cáp Nhĩ Tân!`,
  g: [
    { p: '说什么 / 怎么 (着) 也得 + V', vi: '"Dù thế nào cũng phải …": thể hiện quyết tâm.', ex: `这次机会难得，说什么也得试试。|Cơ hội lần này hiếm có, dù sao cũng phải thử.
怎么着也得吃了饭再走。|Thế nào cũng phải ăn cơm rồi hãy đi.` },
    { p: '有的是 + danh từ', vi: '"Có rất nhiều, thiếu gì": nhấn mạnh số lượng nhiều, không lo thiếu.', ex: `别着急，时间有的是。|Đừng vội, thời gian còn nhiều.
这儿好吃的东西有的是。|Ở đây đồ ngon thiếu gì.` },
    { p: '而 (liên từ)', vi: 'Nối hai vế đối lập ("còn, mà") hoặc tiếp nối; dùng nhiều trong văn viết.', ex: `南方人喜欢吃米饭，而北方人喜欢吃面食。|Người miền Nam thích ăn cơm, còn người miền Bắc thích đồ làm từ bột.` },
    { p: '再次', vi: '"Lại một lần nữa", trang trọng; thường đứng trước động từ.', ex: `我再次感谢大家的帮助。|Tôi một lần nữa cảm ơn sự giúp đỡ của mọi người.` },
  ] },
]);
