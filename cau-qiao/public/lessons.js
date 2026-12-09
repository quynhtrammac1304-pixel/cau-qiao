/* Giáo trình tiếng Trung cho người Việt — theo HSK 3.0 cấp 1–3 (300 / 500 / 1000 từ).
   Nguồn: tài liệu trong Notebook "dạy ngoại ngữ": danh sách từ HSK 3.0 (Flexi Classes), hai báo cáo về lộ trình
   (ngữ âm trước, rồi ngữ pháp theo cấp), so sánh ngữ pháp Trung–Việt, quy luật âm Hán-Việt, từ "bạn giả",
   và bài "8 lỗi phát âm thường gặp của người Việt".
   Mỗi bài: w = từ (cách nhau bằng dấu cách) · ph = câu mẫu "chữ Hán|tiếng Việt" mỗi dòng một câu
   · g = ngữ pháp { p: cấu trúc, vi: giải thích, cmp: so với tiếng Việt, ex: "câu|nghĩa" mỗi dòng }
   · note = lưu ý riêng cho người Việt [tiêu đề, nội dung] · talk = hội thoại · read = bài đọc shadowing · go = trang liên quan */
(() => {
const L = [
/* ================= NGỮ ÂM (học trước tiên) ================= */
{ id: 'p1', lv: 0, t: 'Ngữ âm 1. Bốn thanh điệu và thanh nhẹ', tz: '语音一 声调', go: 'sounds',
  goal: 'Nghe và đọc đúng 4 thanh và thanh nhẹ, không lẫn với dấu tiếng Việt.',
  w: '妈妈 爸爸 茶 水 菜 你 我 好 书 人 买 卖',
  ph: `妈妈|Mẹ (thanh 1 + thanh nhẹ)
茶|Trà (thanh 2)
你好|Xin chào (3 + 3 → 2 + 3)
买|Mua (thanh 3)
卖|Bán (thanh 4)`,
  g: [
    { p: 'Thanh 1 (ā) — cao và bằng', vi: 'Giữ giọng cao, phẳng và đủ dài, như kéo dài chữ "a" ở cao độ cao nhất của bạn.', cmp: 'Gần thanh ngang của tiếng Việt nhưng cao hơn hẳn. Người Việt hay đọc thấp quá nên nghe như thanh nhẹ.', ex: `妈 mā|mẹ
书 shū|sách` },
    { p: 'Thanh 2 (á) — đi lên', vi: 'Bắt đầu ở giữa rồi đi lên thẳng, giống giọng hỏi lại "Hả?".', cmp: 'Đừng đọc thành dấu sắc (ngắn, gắt) hay dấu hỏi (gãy giữa chừng). Thanh 2 lên đều, không gãy.', ex: `茶 chá|trà
人 rén|người` },
    { p: 'Thanh 3 (ǎ) — thấp; thường chỉ đọc nửa', vi: 'Trong câu, thanh 3 gần như chỉ là nửa đầu: hạ thấp rồi giữ thấp. Chỉ khi đứng một mình hoặc cuối câu mới có thêm đoạn lên.', cmp: 'Lỗi phổ biến nhất của người Việt là đọc thanh 3 như dấu hỏi hoặc dấu ngã. Hãy nghĩ là "thấp, trầm", không phải "lượn".', ex: `我 wǒ|tôi
买 mǎi|mua` },
    { p: 'Thanh 4 (à) — đi xuống mạnh', vi: 'Từ cao rơi thẳng xuống thấp, dứt khoát, như ra lệnh.', cmp: 'Gần dấu huyền nhưng bắt đầu cao hơn và rơi nhanh hơn. Đừng đọc thành dấu nặng (ngắn, bị chặn).', ex: `卖 mài|bán
菜 cài|món ăn` },
    { p: 'Thanh nhẹ', vi: 'Âm tiết thứ hai của nhiều từ (妈妈, 爸爸, 谢谢) đọc ngắn và nhẹ, không có dấu.', ex: `谢谢 xièxie|cảm ơn
爸爸 bàba|bố` },
  ],
  note: [['Cách luyện', 'Luyện theo cặp đối lập: mā – má – mǎ – mà. Ghi âm giọng mình rồi so với máy (mục Phát âm có hình miệng và âm mẫu).']] },
{ id: 'p2', lv: 0, t: 'Ngữ âm 2. Biến điệu: thanh 3, 不 và 一', tz: '语音二 变调', go: 'sounds',
  goal: 'Đọc đúng các biến điệu hay gặp ngay từ câu chào đầu tiên.',
  w: '你好 很 是 不客气 不要 个 一下 一起 一些 一点儿',
  ph: `你好！|Xin chào! (ní hǎo)
我很好。|Tôi rất khỏe. (wǒ hén hǎo)
不客气。|Không có gì. (bú kèqi)
等一下。|Đợi một chút. (yíxià)
一起去吧！|Cùng đi nhé! (yìqǐ)`,
  g: [
    { p: '3 + 3 → 2 + 3', vi: 'Hai thanh 3 đứng liền nhau thì âm đầu đọc thành thanh 2. Chữ viết vẫn giữ dấu thanh 3.', ex: `你好 nǐ hǎo → ní hǎo|xin chào
可以 kěyǐ → kéyǐ|có thể` },
    { p: '不 + thanh 4 → bú', vi: '不 bình thường đọc bù, nhưng trước một âm thanh 4 thì đọc thành bú.', ex: `不是 bú shì|không phải
不要 búyào|đừng, không cần` },
    { p: '一: yī / yí / yì', vi: 'Đứng một mình hoặc khi đếm: yī. Trước thanh 4: yí. Trước thanh 1, 2, 3: yì.', ex: `一个 yí ge|một cái
一起 yìqǐ|cùng nhau` },
  ] },
{ id: 'p3', lv: 0, t: 'Ngữ âm 3. Phụ âm khó: zh ch sh r, z c s, j q x, h', tz: '语音三 声母', go: 'sounds',
  goal: 'Phân biệt các cặp phụ âm người Việt hay nhầm; bật hơi đúng p t k q c ch.',
  w: '中国 吃 是 人 字 菜 四 几 去 学生 喝 好 爸爸 怕 大 他 个 课',
  ph: `我是中国人。|Tôi là người Trung Quốc.
你吃饭了吗？|Bạn ăn cơm chưa?
四十四|Bốn mươi bốn (sì shí sì)
去学校|Đi đến trường (qù xuéxiào)`,
  g: [
    { p: 'zh ch sh r — uốn lưỡi', vi: 'Đầu lưỡi cong lên chạm phía sau lợi trên. r gần như "r" nhẹ, không rung, không đọc thành "d" hay "gi".', cmp: 'Khác hẳn z c s (đầu lưỡi thẳng, sát răng). Gợi ý: zh/ch gần "tr" của tiếng Việt miền Bắc đọc chuẩn.', ex: `是 shì|là
四 sì|bốn` },
    { p: 'j q x — mặt lưỡi phẳng', vi: 'Mặt lưỡi áp lên vòm cứng, môi bành ra như cười. x không phải "s" của tiếng Việt, cũng không phải sh.', ex: `学 xué|học
去 qù|đi` },
    { p: 'Âm bật hơi: p t k q c ch', vi: 'Đặt tờ giấy trước miệng: đọc p t k q c ch thì giấy phải bay. b d g j z zh thì không bật hơi.', cmp: 'b d g trong pinyin không đọc như b đ g tiếng Việt (không có hơi "kêu" trong họng): b gần "p", d gần "t" không bật hơi.', ex: `爸 bà – 怕 pà|bố – sợ
大 dà – 他 tā|to – anh ấy` },
    { p: 'h — nhẹ, đừng như "kh"', vi: 'h của tiếng Trung là hơi ma sát ở cuối họng, nhẹ hơn "kh" của tiếng Việt.', ex: `喝 hē|uống
好 hǎo|tốt` },
  ] },
{ id: 'p4', lv: 0, t: 'Ngữ âm 4. Vận mẫu khó, -n/-ng và mẹo Hán-Việt', tz: '语音四 韵母与汉越音', go: 'sounds',
  goal: 'Đọc đúng ü, e, er, -n/-ng; dùng âm Hán-Việt để đoán và nhớ từ; bỏ thói quen âm bồi.',
  w: '去 女 鱼 饿 二 儿子 前 钱 学生 名字 学校 电话 问题 时间 国家',
  ph: `我去学校。|Tôi đến trường.
时间|thời gian (shíjiān)
问题|vấn đề (wèntí)
国家|quốc gia (guójiā)`,
  g: [
    { p: 'ü (ju qu xu yu)', vi: 'Tròn môi như đọc "u" nhưng lưỡi đặt như đọc "i". Sau j q x y, ü viết thành u nhưng vẫn đọc ü.', ex: `女 nǚ|nữ
去 qù|đi` },
    { p: '-n và -ng', vi: '-n: đầu lưỡi chạm lợi trên khi kết thúc. -ng: lưỡi rút về sau, miệng mở. Đừng nuốt mất âm cuối.', cmp: 'Mẹo Hán-Việt: từ Hán-Việt tận cùng -n/-nh thường là -n; tận cùng -ng thường vẫn là -ng (gian → jiān, sinh → shēng).', ex: `前 qián|trước
生 shēng|sinh` },
    { p: 'Âm Hán-Việt gợi ý cách đọc', vi: 'Hơn 60% từ vựng tiếng Việt có gốc Hán, nên âm Hán-Việt là "cầu" để nhớ từ. Các quy luật hay gặp: zh/ch ↔ tr (中 trung, 茶 trà); x ↔ h/t (学 học, 新 tân); g ↔ c/k (国 quốc); h ↔ h (好 hảo); d ↔ đ (大 đại).', ex: `时间 shíjiān|thời gian
问题 wèntí|vấn đề` },
  ],
  note: [['Bỏ âm bồi', 'Đừng ghi cách đọc bằng chữ Việt (kiểu "xin chao" cho 谢谢). Âm bồi làm sai thanh và sai phụ âm ngay từ đầu, rất khó sửa sau này. Luôn học bằng pinyin và nghe âm mẫu.'],
    ['Từ "bạn giả" (giống âm Hán-Việt nhưng khác nghĩa)', '大家 dàjiā = mọi người (không phải "đại gia"); 地方 dìfang = nơi, chỗ (không phải "địa phương"); 点心 diǎnxin = bánh ngọt, điểm tâm; 表情 = nét mặt; 办法 = cách làm.']] },

/* ================= CẤP 1 (HSK 3.0 cấp 1 · 300 từ) ================= */
{ id: 'a1', lv: 1, t: 'Bài 1. Xin chào, bạn tên là gì?', tz: '第一课 你好，你叫什么名字？', talk: 'greet', read: 'me',
  goal: 'Chào hỏi, hỏi tên, giới thiệu bản thân. Câu với 是, câu hỏi với 吗 và 什么.',
  w: '你好 你 我 他 她 它 您 好 叫 名字 什么 是 不 吗 谢谢 不客气 对不起 没关系 再见 请问 请 认识 高兴 人 中国 国 汉语 中文 老师 学生 同学 朋友 先生 女士 谁',
  ph: `你好！我叫阿兰。|Xin chào! Tôi tên là Lan.
您贵姓？我姓王。|Ngài họ gì ạ? Tôi họ Vương.
你叫什么名字？|Bạn tên là gì?
认识你很高兴！|Rất vui được làm quen với bạn!
你是中国人吗？|Bạn là người Trung Quốc à?
我不是中国人，我是越南人。|Tôi không phải người Trung Quốc, tôi là người Việt Nam.`,
  g: [
    { p: 'A 是 B / A 不是 B', vi: '是 nối hai danh từ: "A là B". Phủ định: 不是.', ex: `我是学生。|Tôi là học sinh.
他不是老师。|Anh ấy không phải giáo viên.` },
    { p: 'Câu + 吗？', vi: 'Thêm 吗 vào cuối câu để hỏi có/không.', cmp: 'Giống "…không?", "…à?" trong tiếng Việt: trật tự câu giữ nguyên.', ex: `你是老师吗？|Bạn là giáo viên à?
你好吗？|Bạn khỏe không?` },
    { p: 'Từ để hỏi đứng tại chỗ', vi: '什么, 谁, 哪 đứng đúng vị trí của thông tin cần hỏi, không đưa lên đầu câu.', cmp: 'Giống hệt tiếng Việt: "Bạn tên là gì?" → 你叫什么？', ex: `他是谁？|Anh ấy là ai?
你是哪国人？|Bạn là người nước nào?` },
  ],
  note: [['Xưng hô', '您 là "ngài/ông/bà" (kính trọng). Với bạn bè dùng 你. Tiếng Trung không phân biệt anh/chị/em khi xưng hô như tiếng Việt: 你 dùng cho tất cả.']] },
{ id: 'a2', lv: 1, t: 'Bài 2. Số đếm, tuổi và gia đình', tz: '第二课 我家有四口人', read: 'me',
  goal: 'Đếm số, hỏi tuổi, giới thiệu gia đình. Dùng 有/没有, 几/多少 và lượng từ.',
  w: '一 二 三 四 五 六 七 八 九 十 零 百 千 两 几 多少 岁 家 家人 爸爸 妈妈 哥哥 姐姐 弟弟 妹妹 儿子 女儿 孩子 口 有 没有 个 们 你们 我们 他们 她们 它们 男 女 男朋友 女朋友 大家 小朋友 一半',
  ph: `你家有几口人？|Nhà bạn có mấy người?
我家有四口人：爸爸、妈妈、哥哥和我。|Nhà tôi có bốn người: bố, mẹ, anh trai và tôi.
你今年多大？|Năm nay bạn bao nhiêu tuổi?
我今年二十岁。|Năm nay tôi hai mươi tuổi.
我没有姐姐，有两个妹妹。|Tôi không có chị gái, có hai em gái.`,
  g: [
    { p: 'Số + lượng từ + danh từ', vi: 'Giữa số và danh từ luôn có lượng từ: 个 (chung), 口 (người trong nhà), 本 (quyển)…', cmp: 'Giống "một cái", "hai quyển" của tiếng Việt, nhưng tiếng Trung bắt buộc phải có, kể cả với người: 三个人.', ex: `一个朋友|một người bạn
三个人|ba người` },
    { p: '二 và 两', vi: 'Khi đếm và đọc số dùng 二; trước lượng từ dùng 两.', ex: `两个孩子|hai đứa trẻ
十二|mười hai` },
    { p: '有 / 没有', vi: '有 là "có". Phủ định luôn là 没有, không bao giờ nói 不有.', ex: `我有哥哥。|Tôi có anh trai.
他没有女朋友。|Anh ấy không có bạn gái.` },
    { p: '几 và 多少', vi: '几 hỏi số nhỏ (thường dưới 10, cần lượng từ); 多少 hỏi số bất kỳ, có thể bỏ lượng từ.', ex: `你有几个孩子？|Bạn có mấy đứa con?
你们学校有多少学生？|Trường các bạn có bao nhiêu học sinh?` },
  ],
  note: [['Từ "bạn giả": 大家', '大家 dàjiā nghĩa là "mọi người", không phải "đại gia".']] },
{ id: 'a3', lv: 1, t: 'Bài 3. Bây giờ là mấy giờ?', tz: '第三课 现在几点？',
  goal: 'Nói giờ, ngày, tháng, thứ. Đặt thời gian trước động từ.',
  w: '现在 点 分 分钟 小时 半 时候 时间 今天 明天 昨天 今年 明年 去年 年 月 日 号 星期 星期日 星期天 上午 下午 中午 早上 晚上 白天 早 晚 第',
  ph: `现在几点？|Bây giờ là mấy giờ?
现在八点半。|Bây giờ là tám giờ rưỡi.
今天几月几号？|Hôm nay là ngày mấy tháng mấy?
今天星期几？|Hôm nay thứ mấy?
我明天上午九点上课。|Chín giờ sáng mai tôi có tiết học.`,
  g: [
    { p: 'Thứ tự thời gian: lớn → nhỏ', vi: 'Năm → tháng → ngày → thứ → buổi → giờ.', cmp: 'Ngược với tiếng Việt (giờ → ngày → tháng → năm).', ex: `2026年12月5号|ngày 5 tháng 12 năm 2026
明天上午九点|9 giờ sáng mai` },
    { p: 'Chủ ngữ + thời gian + động từ', vi: 'Thời gian đứng trước động từ (trước hoặc sau chủ ngữ), không đặt cuối câu.', cmp: 'Tiếng Việt hay nói "Tôi học lúc 8 giờ", tiếng Trung phải nói "Tôi 8 giờ học".', ex: `我八点上班。|Tôi đi làm lúc tám giờ.
晚上我们去看电影。|Buổi tối chúng ta đi xem phim.` },
    { p: 'Thứ trong tuần: 星期 + số', vi: '星期一 là thứ Hai, … 星期六 là thứ Bảy, chủ nhật là 星期日 / 星期天.', cmp: 'Chú ý lệch số: 星期一 = thứ Hai (không phải thứ Nhất).', ex: `星期一|thứ Hai
星期天|chủ nhật` },
  ] },
{ id: 'a4', lv: 1, t: 'Bài 4. Một ngày của tôi', tz: '第四课 我的一天', read: 'day',
  goal: 'Kể việc hằng ngày. Dùng 的, 在 + nơi chốn và 了 hoàn thành.',
  w: '起床 睡 睡觉 上班 下班 上课 下课 上学 工作 学习 学 休息 做 做饭 吃 饭 早饭 午饭 晚饭 回 家 看 电视 读 读书 写 字 汉字 课 的 了',
  ph: `我每天七点起床。|Tôi dậy lúc bảy giờ mỗi ngày.
我在家吃早饭。|Tôi ăn sáng ở nhà.
下午我在公司工作。|Buổi chiều tôi làm việc ở công ty.
晚上我回家做饭。|Buổi tối tôi về nhà nấu cơm.
我吃饭了。|Tôi ăn cơm rồi.`,
  g: [
    { p: 'Chủ ngữ + 在 + nơi chốn + động từ', vi: 'Nơi xảy ra hành động đứng trước động từ.', cmp: 'Tiếng Việt: "Tôi ăn cơm ở nhà". Tiếng Trung: 我在家吃饭 (Tôi ở nhà ăn cơm).', ex: `我在家吃饭。|Tôi ăn cơm ở nhà.
他在学校学习。|Anh ấy học ở trường.` },
    { p: 'Định ngữ + 的 + danh từ', vi: 'Từ bổ nghĩa đứng trước danh từ, nối bằng 的.', cmp: 'Ngược tiếng Việt: "sách của tôi" → 我的书; "người tốt" → 好人.', ex: `我的老师|giáo viên của tôi
妈妈做的饭|cơm mẹ nấu` },
    { p: 'Động từ + 了 (đã xong)', vi: '了 sau động từ cho biết hành động đã hoàn thành.', cmp: '了 không hoàn toàn bằng "rồi": nói về thói quen thì không dùng 了 (我每天七点起床, không thêm 了).', ex: `我买了一本书。|Tôi đã mua một quyển sách.
他回家了。|Anh ấy về nhà rồi.` },
  ] },
{ id: 'a5', lv: 1, t: 'Bài 5. Ăn uống', tz: '第五课 你想吃什么？', talk: 'food',
  goal: 'Gọi món, nói điều mình muốn. Dùng 想/要, câu tính từ với 很.',
  w: '菜 茶 水 米饭 面条儿 包子 饺子 面包 鸡蛋 牛奶 苹果 水果 杯子 好吃 饭店 想 要 喝 一点儿 一些 些 东西 很 太 非常 有点儿',
  ph: `你想吃什么？|Bạn muốn ăn gì?
我想吃饺子。|Tôi muốn ăn sủi cảo.
请给我一杯茶。|Cho tôi một cốc trà.
这个菜很好吃！|Món này rất ngon!
太好吃了！|Ngon quá!`,
  g: [
    { p: 'Chủ ngữ + 很 + tính từ', vi: 'Câu miêu tả dùng tính từ làm vị ngữ, không dùng 是. Thường thêm 很 (nhiều khi không còn nghĩa "rất").', cmp: 'Người Việt hay nói 这个菜是好吃 — sai. Phải nói 这个菜很好吃.', ex: `今天很冷。|Hôm nay lạnh.
我很好。|Tôi khỏe.` },
    { p: '想 / 要 + động từ', vi: '想: muốn, mong (nhẹ nhàng). 要: muốn, cần (dứt khoát, khi gọi món, mua hàng).', ex: `我想喝茶。|Tôi muốn uống trà.
我要两个包子。|Tôi lấy hai cái bánh bao.` },
    { p: '太 … 了', vi: '太 + tính từ + 了: "…quá!" (cảm thán).', ex: `太好了！|Tốt quá!
太贵了！|Đắt quá!` },
  ] },
{ id: 'a6', lv: 1, t: 'Bài 6. Mua sắm', tz: '第六课 这个多少钱？', talk: 'shop', read: 'market',
  goal: 'Hỏi giá, mặc cả, mua đồ. Đại từ chỉ định và lượng từ cho đồ vật.',
  w: '买 卖 钱 块 元 多少 贵 便宜 多 少 衣服 件 穿 商店 超市 店 书店 书 本 漂亮 新 大 小 给 怎么样 这 那 这个 那个 哪个 这些 那些 哪些',
  ph: `这个多少钱？|Cái này bao nhiêu tiền?
三十块。|Ba mươi tệ.
太贵了，便宜一点儿吧！|Đắt quá, rẻ một chút đi!
这件衣服怎么样？|Bộ quần áo này thế nào?
我要这个，不要那个。|Tôi lấy cái này, không lấy cái kia.`,
  g: [
    { p: '这 / 那 + lượng từ + danh từ', vi: '这 (này), 那 (kia/đó) đứng trước lượng từ.', cmp: 'Ngược tiếng Việt: "quyển sách này" → 这本书.', ex: `这本书|quyển sách này
那件衣服|bộ quần áo kia` },
    { p: 'Cách nói tiền', vi: 'Văn nói dùng 块 (= 元). 2 tệ nói 两块.', ex: `两块钱|hai tệ
一百块|một trăm tệ` },
    { p: 'Tính từ + 一点儿', vi: 'Sau tính từ, 一点儿 nghĩa là "hơn một chút" (khi so sánh, mặc cả).', ex: `便宜一点儿|rẻ hơn một chút
大一点儿的|cái to hơn một chút` },
  ] },
{ id: 'a7', lv: 1, t: 'Bài 7. Ở đâu?', tz: '第七课 你住在哪儿？', talk: 'way',
  goal: 'Hỏi và nói vị trí, nơi ở. 在 làm động từ, từ chỉ phương hướng.',
  w: '在 哪 哪儿 哪里 这儿 那儿 这里 那里 这边 那边 前 后 上 下 里 外 外边 边 学校 大学 大学生 小学 小学生 中学 中学生 医院 电影院 房间 桌子 椅子 住 有的 有些',
  ph: `你住在哪儿？|Bạn sống ở đâu?
我住在河内。|Tôi sống ở Hà Nội.
书在桌子上。|Sách ở trên bàn.
医院在学校后边。|Bệnh viện ở phía sau trường.
请问，书店在哪里？|Xin hỏi, hiệu sách ở đâu?`,
  g: [
    { p: 'Vật + 在 + nơi chốn', vi: '在 làm động từ: "ở", "nằm ở".', ex: `我妈妈在家。|Mẹ tôi ở nhà.
他不在学校。|Anh ấy không ở trường.` },
    { p: 'Danh từ + 上/下/里/前/后', vi: 'Từ chỉ phương hướng đứng sau danh từ.', cmp: 'Ngược tiếng Việt: "trên bàn" → 桌子上; "trong phòng" → 房间里.', ex: `桌子上|trên bàn
房间里|trong phòng` },
  ] },
{ id: 'a8', lv: 1, t: 'Bài 8. Đi lại', tz: '第八课 你怎么去？', talk: 'taxi',
  goal: 'Nói phương tiện, đi đâu, đến đâu. Dùng 怎么 hỏi cách làm.',
  w: '去 来 到 车 出租车 火车 飞机 开 开车 坐 怎么 找 见 看见 听见 回 一起 再',
  ph: `你怎么去学校？|Bạn đến trường bằng gì?
我坐出租车去。|Tôi đi taxi.
我们一起去吧！|Chúng ta cùng đi nhé!
他明天来北京。|Ngày mai anh ấy đến Bắc Kinh.
我找不到他。|Tôi không tìm thấy anh ấy.`,
  g: [
    { p: 'Chủ ngữ + 坐/开 + phương tiện + 去 + nơi', vi: 'Cách đi đứng trước động từ 去/来.', cmp: 'Tiếng Việt: "Tôi đi Bắc Kinh bằng máy bay". Tiếng Trung: 我坐飞机去北京 (Tôi ngồi máy bay đi Bắc Kinh).', ex: `我坐飞机去北京。|Tôi đi Bắc Kinh bằng máy bay.
他开车上班。|Anh ấy lái xe đi làm.` },
    { p: '怎么 + động từ', vi: 'Hỏi cách làm: "làm thế nào…?".', ex: `这个字怎么写？|Chữ này viết thế nào?
去医院怎么走？|Đi đến bệnh viện thế nào?` },
    { p: '吧 — đề nghị', vi: '吧 cuối câu làm câu nhẹ nhàng: "…nhé", "…đi".', ex: `我们走吧。|Chúng ta đi thôi.
你来吧。|Bạn đến đi.` },
  ] },
{ id: 'a9', lv: 1, t: 'Bài 9. Sở thích', tz: '第九课 你喜欢做什么？', talk: 'friend',
  goal: 'Nói điều mình thích, khả năng. Phân biệt 会, 能, 可以.',
  w: '喜欢 爱 唱 歌 电影 玩 好玩儿 好看 好听 听 说 说话 会 能 可以 打电话 电话 手机 电脑 狗 猫',
  ph: `你喜欢做什么？|Bạn thích làm gì?
我喜欢唱歌，也喜欢看电影。|Tôi thích hát, cũng thích xem phim.
你会说汉语吗？|Bạn biết nói tiếng Trung không?
我会说一点儿汉语。|Tôi biết nói một chút tiếng Trung.
这里可以打电话吗？|Ở đây có được gọi điện thoại không?`,
  g: [
    { p: '会 / 能 / 可以', vi: '会: biết làm (do học mà có). 能: có khả năng, điều kiện cho phép. 可以: được phép.', cmp: 'Tiếng Việt đều có thể nói "được/biết", nên hay dùng lẫn. "Tôi biết bơi" → 我会游泳; "Hôm nay tôi không đi được" → 今天我不能去.', ex: `我会开车。|Tôi biết lái xe.
今天我不能去。|Hôm nay tôi không đi được.` },
    { p: '也 và 都 đứng trước động từ', vi: '也 (cũng), 都 (đều) luôn đứng sau chủ ngữ, trước động từ.', cmp: 'Không nói 也我喜欢. Phải nói 我也喜欢.', ex: `我也喜欢猫。|Tôi cũng thích mèo.
我们都是学生。|Chúng tôi đều là học sinh.` },
  ] },
{ id: 'a10', lv: 1, t: 'Bài 10. Thời tiết và sức khỏe', tz: '第十课 今天天气怎么样？', talk: 'weather',
  goal: 'Nói về thời tiết, khi bị ốm. Dùng 有点儿, 正在 … 呢.',
  w: '天气 天 冷 热 下雨 雨 雪 病 生病 看病 医生 没事 忙 有点儿 正在 呢 一下 还 真',
  ph: `今天天气怎么样？|Hôm nay thời tiết thế nào?
今天有点儿冷。|Hôm nay hơi lạnh.
外边正在下雨呢。|Bên ngoài đang mưa.
你生病了吗？|Bạn bị ốm à?
我没事，谢谢！|Tôi không sao, cảm ơn!`,
  g: [
    { p: '有点儿 + tính từ', vi: '"Hơi…" — thường mang ý không hài lòng.', cmp: 'Khác 一点儿: 有点儿贵 (hơi đắt) đứng trước tính từ; 便宜一点儿 (rẻ hơn một chút) đứng sau.', ex: `有点儿冷|hơi lạnh
有点儿忙|hơi bận` },
    { p: '正在 + động từ + 呢', vi: 'Hành động đang diễn ra.', ex: `我正在吃饭呢。|Tôi đang ăn cơm.
他正在睡觉。|Anh ấy đang ngủ.` },
    { p: '呢 hỏi lại', vi: 'Danh từ/đại từ + 呢？ = "…thì sao?"', ex: `我很好，你呢？|Tôi khỏe, còn bạn?
我的手机呢？|Điện thoại của tôi đâu rồi?` },
  ] },
{ id: 'a11', lv: 1, t: 'Bài 11. Ở trường, ở công ty', tz: '第十一课 你在哪儿工作？', read: 'me',
  goal: 'Hỏi đáp về việc học, công việc; hỏi ý kiến. 不 và 没 khác nhau thế nào.',
  w: '问 问题 知道 觉得 事 公司 工作 对 和 都 也 要 不要 给 喂 吧 只 号 外 后',
  ph: `你在哪儿工作？|Bạn làm việc ở đâu?
我在一家公司工作。|Tôi làm việc ở một công ty.
老师，我有一个问题。|Thưa thầy, em có một câu hỏi.
你觉得怎么样？|Bạn thấy thế nào?
我不知道。|Tôi không biết.`,
  g: [
    { p: '不 và 没', vi: '不: phủ định ý muốn, thói quen, hiện tại/tương lai. 没(有): phủ định việc đã xảy ra, và phủ định 有.', cmp: 'Tiếng Việt đều là "không", nên dễ nhầm. "Hôm qua tôi không đi" → 昨天我没去 (không dùng 不去).', ex: `我明天不去。|Ngày mai tôi không đi.
我昨天没去。|Hôm qua tôi không đi.` },
    { p: 'A 和 B', vi: '和 nối hai danh từ, không nối hai câu hay hai động từ.', cmp: 'Không dùng 和 như "và" để nối hai câu như tiếng Việt.', ex: `我和他是朋友。|Tôi và anh ấy là bạn.
老师和学生|giáo viên và học sinh` },
  ] },
{ id: 'a12', lv: 1, t: 'Bài 12. Ôn tập cấp 1', tz: '第十二课 复习',
  goal: 'Ôn toàn bộ cấu trúc cấp 1 qua tình huống tổng hợp. Có thể tự giới thiệu và nói về một ngày của mình.',
  w: '爱 喜欢 想 要 会 能 可以 有 在 是 去 来 吃 喝 看 听 说 读 写 买 做',
  ph: `我叫阿兰，是越南人，今年二十岁。|Tôi tên là Lan, người Việt Nam, năm nay hai mươi tuổi.
我是大学生，在河内学习汉语。|Tôi là sinh viên, học tiếng Trung ở Hà Nội.
我家有五口人。|Nhà tôi có năm người.
我喜欢听中国歌。|Tôi thích nghe nhạc Trung Quốc.
我想去中国学习。|Tôi muốn sang Trung Quốc học.`,
  g: [
    { p: 'Trật tự câu cơ bản', vi: 'Chủ ngữ + thời gian + nơi chốn + cách thức + động từ + tân ngữ.', cmp: 'Điểm khác lớn nhất với tiếng Việt: thời gian, nơi chốn, cách thức đều đứng TRƯỚC động từ.', ex: `我明天在家看书。|Ngày mai tôi đọc sách ở nhà.
他每天坐车去学校。|Ngày nào anh ấy cũng đi xe đến trường.` },
  ] },

/* ================= CẤP 2 (HSK 3.0 cấp 2 · +200 từ) ================= */
{ id: 'b1', lv: 2, t: 'Bài 1. Giới thiệu chi tiết hơn', tz: '第一课 自我介绍', read: 'me',
  goal: 'Giới thiệu họ tên, ngày sinh, sở thích. 是…的 nhấn mạnh; 从小.',
  w: '姓 姓名 名 介绍 生日 爱好 自己 从小 外国 高中 个子 高 长 眼睛 头 手 位 丈夫 妻子 爷爷 奶奶 男孩儿 女孩儿 小孩儿 小时候',
  ph: `我来介绍一下，这位是王老师。|Để tôi giới thiệu, đây là thầy Vương.
你的生日是几月几号？|Sinh nhật bạn là ngày mấy tháng mấy?
我从小就喜欢画画儿。|Từ nhỏ tôi đã thích vẽ.
我的爱好是跑步。|Sở thích của tôi là chạy bộ.
他个子很高。|Anh ấy cao.`,
  g: [
    { p: 'Động từ + 一下', vi: 'Làm thử, làm một chút; khiến câu nhẹ nhàng, lịch sự.', ex: `我介绍一下。|Tôi xin giới thiệu một chút.
你看一下。|Bạn xem thử.` },
    { p: 'Chủ ngữ + 个子 / 眼睛 … + tính từ', vi: 'Miêu tả người: bộ phận + tính từ.', ex: `她眼睛很大。|Mắt cô ấy to.
他个子不高。|Anh ấy không cao.` },
    { p: '是 … 的 (nhấn mạnh thời gian, nơi chốn, cách thức)', vi: 'Việc đã xảy ra rồi, muốn nói rõ xảy ra KHI NÀO, Ở ĐÂU, BẰNG CÁCH NÀO thì kẹp phần đó giữa 是 và 的. 是 có thể lược.', cmp: 'Tiếng Việt chỉ cần "đấy/thế"; tiếng Trung bắt buộc khung 是…的 khi hỏi chi tiết việc đã xong.', hsk3: 1, ex: `你是什么时候来的？|Bạn đến lúc nào thế?
我是坐飞机来的。|Tôi đến bằng máy bay.
他是在北京出生的。|Anh ấy sinh ra ở Bắc Kinh.` },
    { p: '请 / 让 / 叫 + người + động từ (câu kiêm ngữ)', vi: 'Người ở giữa vừa là tân ngữ của 请/让/叫, vừa là chủ ngữ của động từ sau: mời/bảo ai làm gì.', hsk3: 1, ex: `她请我们吃饭。|Cô ấy mời chúng tôi ăn cơm.
老师让我们读课文。|Thầy bảo chúng tôi đọc bài khóa.
妈妈叫我早点儿回家。|Mẹ bảo tôi về nhà sớm.` },
  ] },
{ id: 'b2', lv: 2, t: 'Bài 2. So sánh', tz: '第二课 他比我高',
  goal: 'So sánh hơn với 比, so sánh nhất với 最. Màu sắc.',
  w: '比 最 颜色 白色 黑色 红色 绿色 快 慢 远 近 长 便宜 不错 那么 这么 那样 这样',
  ph: `他比我高。|Anh ấy cao hơn tôi.
今天比昨天冷一点儿。|Hôm nay lạnh hơn hôm qua một chút.
这件比那件贵多了。|Cái này đắt hơn cái kia nhiều.
你最喜欢什么颜色？|Bạn thích màu gì nhất?
这个颜色不错。|Màu này đẹp đấy.`,
  g: [
    { p: 'A 比 B + tính từ (+ mức độ)', vi: 'So sánh hơn. Mức độ chênh lệch đặt SAU tính từ: 一点儿, 多了, 得多.', cmp: 'Không thêm 很/非常 trước tính từ: KHÔNG nói 他比我很高. Trật tự khác tiếng Việt: "cao hơn tôi" → 比我高.', ex: `他比我大三岁。|Anh ấy hơn tôi ba tuổi.
飞机比火车快多了。|Máy bay nhanh hơn tàu hỏa nhiều.` },
    { p: '最 + tính từ / động từ tâm lý', vi: '"nhất".', cmp: 'Đứng trước tính từ, ngược tiếng Việt: "đẹp nhất" → 最漂亮.', ex: `她最漂亮。|Cô ấy đẹp nhất.
我最喜欢夏天。|Tôi thích mùa hè nhất.` },
    { p: 'A 比 B + 更 / 还 + tính từ', vi: 'Nhấn mạnh "còn … hơn". Dùng 更/还, không dùng 很/非常.', hsk3: 1, ex: `今天比昨天还冷。|Hôm nay còn lạnh hơn hôm qua.
这本书比那本更有意思。|Quyển này còn hay hơn quyển kia.` },
    { p: 'A 比 B + tính từ + số lượng', vi: 'Chênh lệch cụ thể đứng sau tính từ.', cmp: 'Ngược tiếng Việt: "lớn hơn hai tuổi" → 大两岁, không nói 两岁大.', hsk3: 1, ex: `我比他大两岁。|Tôi lớn hơn anh ấy hai tuổi.
这件比那件贵五十块。|Cái này đắt hơn cái kia năm mươi tệ.` },
    { p: 'A 没有 B (这么/那么) + tính từ', vi: 'So sánh kém: "A không … bằng B".', hsk3: 1, ex: `我没有他高。|Tôi không cao bằng anh ấy.
北京没有哈尔滨那么冷。|Bắc Kinh không lạnh bằng Cáp Nhĩ Tân.` },
  ] },
{ id: 'b3', lv: 2, t: 'Bài 3. Hỏi đường', tz: '第三课 去车站怎么走？', talk: 'way',
  goal: 'Hỏi và chỉ đường. Dùng 离, 从…到, 往.',
  w: '离 从 往 走 走路 路 路上 车站 地铁 公交车 打车 打 机场 旁边 前面 后面 左 左边 右 右边 里面 外面 上面 下面 门 门口 楼 站',
  ph: `请问，去地铁站怎么走？|Xin hỏi, đến ga tàu điện ngầm đi thế nào?
一直往前走，然后往右走。|Cứ đi thẳng, sau đó rẽ phải.
这儿离机场远吗？|Ở đây cách sân bay có xa không?
从我家到学校要走二十分钟。|Từ nhà tôi đến trường mất hai mươi phút đi bộ.
银行就在超市旁边。|Ngân hàng ở ngay cạnh siêu thị.`,
  g: [
    { p: 'A 离 B + 远/近', vi: 'Khoảng cách giữa hai nơi.', ex: `我家离学校很近。|Nhà tôi gần trường.
这儿离机场不远。|Ở đây cách sân bay không xa.` },
    { p: '从 A 到 B', vi: 'Từ A đến B (nơi chốn hoặc thời gian).', ex: `从八点到十二点|từ 8 giờ đến 12 giờ
从北京到上海|từ Bắc Kinh đến Thượng Hải` },
    { p: '往 + phương hướng + động từ', vi: 'Đi về hướng nào.', ex: `往左走|rẽ trái
往前开|lái thẳng về phía trước` },
    { p: 'Động từ / cụm chủ-vị + 的 + danh từ (định ngữ dài)', vi: 'Cụm làm định ngữ đặt TRƯỚC danh từ, nối bằng 的.', cmp: 'Tiếng Việt định ngữ đứng sau ("sách tôi mua"), tiếng Trung đứng trước: 我买的书.', hsk3: 1, ex: `我买的书在桌子上。|Sách tôi mua ở trên bàn.
去北大的车在这儿。|Xe đi Bắc Đại ở đây.` },
    { p: 'Số + 多 (số ước lượng)', vi: '"Hơn …": 多 đứng sau số tròn chục hoặc sau lượng từ.', hsk3: 1, ex: `二十多个人|hơn hai mươi người
一个多小时|hơn một tiếng` },
  ] },
{ id: 'b4', lv: 2, t: 'Bài 4. Bạn đã từng đi Trung Quốc chưa?', tz: '第四课 你去过中国吗？', read: 'letter',
  goal: 'Kể trải nghiệm với 过, đếm số lần với 次, du lịch.',
  w: '过 次 旅游 出国 外国 票 机票 门票 酒店 一起 已经 还 没有 意思 有意思 没意思',
  ph: `你去过中国吗？|Bạn đã từng đi Trung Quốc chưa?
我去过两次。|Tôi đã đi hai lần.
我还没去过上海。|Tôi chưa đi Thượng Hải bao giờ.
这个地方很有意思。|Nơi này rất thú vị.
机票已经买了。|Vé máy bay đã mua rồi.`,
  g: [
    { p: 'Động từ + 过 (kinh nghiệm)', vi: 'Đã từng làm gì. Phủ định: 没(有) + động từ + 过.', cmp: 'Khác 了: 了 nói một lần cụ thể đã xong; 过 nói "đã có trải nghiệm".', ex: `我吃过饺子。|Tôi đã từng ăn sủi cảo.
他没来过这儿。|Anh ấy chưa từng đến đây.` },
    { p: 'Động từ + số + 次', vi: 'Đếm số lần làm.', cmp: 'Số lần đứng sau động từ, ngược tiếng Việt "hai lần đi" thì không dùng.', ex: `我看过三次。|Tôi đã xem ba lần.
请再说一次。|Xin nói lại một lần nữa.` },
  ] },
{ id: 'b5', lv: 2, t: 'Bài 5. Làm việc giỏi không?', tz: '第五课 你说得很好',
  goal: 'Đánh giá cách làm việc bằng bổ ngữ trạng thái 得.',
  w: '得 地 快 慢 好 错 懂 教 考 考试 题 词 笔 本子 书包 教室 班 开学 开始 完 记得 忘',
  ph: `你汉语说得很好！|Bạn nói tiếng Trung rất giỏi!
哪里哪里，我说得不太好。|Đâu có, tôi nói chưa giỏi lắm.
他跑得很快。|Anh ấy chạy rất nhanh.
你听懂了吗？|Bạn nghe hiểu chưa?
考试几点开始？|Mấy giờ bắt đầu thi?`,
  g: [
    { p: 'Động từ + 得 + tính từ', vi: 'Đánh giá hành động: làm thế nào, giỏi hay không.', cmp: 'Giống "nói giỏi", "chạy nhanh" của tiếng Việt, nhưng phải có 得 ở giữa.', ex: `她唱得很好听。|Cô ấy hát rất hay.
你来得太晚了。|Bạn đến muộn quá.` },
    { p: 'Có tân ngữ: (động từ) + tân ngữ + động từ lặp + 得', vi: 'Khi có tân ngữ, lặp lại động từ (hoặc bỏ động từ đầu).', ex: `他说汉语说得很好。|Anh ấy nói tiếng Trung rất giỏi.
他汉语说得很好。|Anh ấy nói tiếng Trung rất giỏi.` },
    { p: 'Kết quả: 懂 / 完 / 错', vi: 'Động từ + kết quả: 听懂 (nghe hiểu), 做完 (làm xong), 写错 (viết sai).', ex: `我听懂了。|Tôi nghe hiểu rồi.
作业做完了吗？|Bài tập làm xong chưa?` },
    { p: 'Lặp động từ: AA, A一A, ABAB', vi: 'Làm thử, làm một chút, giọng nhẹ nhàng. Âm lặp lại đọc thanh nhẹ.', hsk3: 1, ex: `你尝尝。|Bạn nếm thử xem.
我想一想。|Để tôi nghĩ một chút.
我们休息休息吧。|Chúng ta nghỉ một lát đi.` },
  ] },
{ id: 'b6', lv: 2, t: 'Bài 6. Vì sao?', tz: '第六课 为什么？',
  goal: 'Nói nguyên nhân – kết quả, nhượng bộ: 因为…所以, 虽然…但是.',
  w: '为什么 因为 所以 虽然 但是 但 可能 希望 让 告诉 别 一定 舒服 疼 累 身体 药 药店',
  ph: `你为什么没来？|Sao bạn không đến?
因为我生病了，所以没来。|Vì tôi bị ốm nên không đến.
虽然很累，但是我很高兴。|Tuy rất mệt nhưng tôi rất vui.
我头疼，有点儿不舒服。|Tôi đau đầu, hơi khó chịu.
别担心，吃点儿药就好了。|Đừng lo, uống ít thuốc là khỏi.`,
  g: [
    { p: '因为 … 所以 …', vi: 'Vì … nên …', cmp: 'Giống tiếng Việt, có thể dùng đủ cả hai vế.', ex: `因为下雨，所以我不去了。|Vì trời mưa nên tôi không đi nữa.` },
    { p: '虽然 … 但是 …', vi: 'Tuy … nhưng …', ex: `虽然他很忙，但是每天都运动。|Tuy anh ấy bận nhưng ngày nào cũng tập thể dục.` },
    { p: '让 + người + động từ', vi: 'Bảo/để ai làm gì.', ex: `妈妈让我早点儿睡觉。|Mẹ bảo tôi ngủ sớm.
让我想一想。|Để tôi nghĩ đã.` },
  ] },
{ id: 'b7', lv: 2, t: 'Bài 7. Thể thao và hoạt động', tz: '第七课 我们去踢足球吧',
  goal: 'Rủ rê, hẹn hò hoạt động; nói đang làm với 着; dùng 一边…一边.',
  w: '运动 跑 跑步 游 游泳 踢 足球 篮球 球 跳舞 打 一会儿 有时 经常 周 每 准备 等 起来 着 笑',
  ph: `周末我们去踢足球吧！|Cuối tuần chúng ta đi đá bóng nhé!
我经常去游泳。|Tôi thường đi bơi.
等一会儿，我马上来。|Đợi một lát, tôi đến ngay.
你每天运动多长时间？|Mỗi ngày bạn tập thể dục bao lâu?
他笑着说：“没问题！”|Anh ấy cười nói: "Không vấn đề gì!"`,
  g: [
    { p: 'Động từ + 着', vi: 'Trạng thái đang kéo dài, hoặc cách làm một việc khác.', ex: `门开着。|Cửa đang mở.
他笑着说。|Anh ấy vừa cười vừa nói.` },
    { p: 'Thời lượng sau động từ', vi: 'Làm bao lâu: động từ + thời lượng.', cmp: 'Giống tiếng Việt "chạy một tiếng".', ex: `我每天跑一个小时。|Mỗi ngày tôi chạy một tiếng.
我们等了半个小时。|Chúng tôi đã đợi nửa tiếng.` },
    { p: '一 … 就 …', vi: 'Hai việc nối tiếp ngay: "vừa … là …".', hsk3: 1, ex: `我一到家就给你打电话。|Tôi về đến nhà là gọi cho bạn ngay.
他一听就懂了。|Anh ấy nghe một lần là hiểu.` },
  ] },
{ id: 'b8', lv: 2, t: 'Bài 8. Đi ra, đi vào', tz: '第八课 你进来吧',
  goal: 'Bổ ngữ xu hướng 来/去: đi vào, đi ra, đi lên, đi xuống, trở về.',
  w: '进 出 上来 上去 下来 下去 进来 进去 出来 出去 回来 回去 过来 过去 出门 拿 送 帮 帮忙 洗 洗手间 床 门',
  ph: `请进来！|Mời vào!
他出去了，一会儿回来。|Anh ấy ra ngoài rồi, lát nữa về.
你下来吧，我在楼下等你。|Bạn xuống đi, tôi đợi bạn ở dưới nhà.
你能帮我一下吗？|Bạn có thể giúp tôi một chút không?
请问，洗手间在哪儿？|Xin hỏi, nhà vệ sinh ở đâu?`,
  g: [
    { p: 'Động từ + 来 / 去', vi: '来: về phía người nói. 去: rời xa người nói.', cmp: 'Tiếng Việt chỉ nói "vào", "ra"; tiếng Trung phải chọn 来 hay 去 theo vị trí người nói.', ex: `进来|đi vào (về phía tôi)
出去|đi ra (rời chỗ tôi)` },
    { p: 'Nơi chốn đặt giữa động từ và 来/去', vi: 'Có nơi chốn thì đặt trước 来/去.', ex: `他回家去了。|Anh ấy về nhà rồi.
你进教室来吧。|Bạn vào lớp đi.` },
    { p: 'Bổ ngữ xu hướng kép: 上来/下去/进来/出去/回来/起来…', vi: 'Động từ + 上/下/进/出/回/过/起 + 来/去: chỉ hướng chi tiết. Tân ngữ nơi chốn đặt trước 来/去.', hsk3: 1, ex: `他走进教室来了。|Anh ấy đi vào lớp.
请把书拿出来。|Hãy lấy sách ra.
大家都站起来了。|Mọi người đều đứng dậy.` },
    { p: '都 … 了', vi: '"Đã … rồi" — nhấn mạnh muộn, nhiều hơn mong đợi.', hsk3: 1, ex: `都十二点了，快睡吧。|Đã mười hai giờ rồi, ngủ đi.
你都二十岁了。|Bạn đã hai mươi tuổi rồi.` },
  ] },
{ id: 'b9', lv: 2, t: 'Bài 9. Mua sắm và ăn uống ngoài hàng', tz: '第九课 在商场', talk: 'food',
  goal: 'Mua quần áo, chọn đồ uống; lựa chọn với 还是 / 或者.',
  w: '商场 饭馆 咖啡 奶茶 红茶 绿茶 肉 鱼 裤子 手表 包 花 万 条 间 还是 或者 试 便宜 坏',
  ph: `你喝咖啡还是喝茶？|Bạn uống cà phê hay trà?
我要一杯奶茶。|Tôi lấy một cốc trà sữa.
这条裤子可以试一下吗？|Cái quần này có thể thử không?
这块手表太贵了。|Chiếc đồng hồ này đắt quá.
我们去饭馆吃饭吧。|Chúng ta đi ăn nhà hàng đi.`,
  g: [
    { p: '还是 trong câu hỏi', vi: 'Hỏi chọn một trong hai: A 还是 B？', cmp: 'Trong câu hỏi lựa chọn dùng 还是, không dùng 或者.', ex: `你去还是我去？|Bạn đi hay tôi đi?` },
    { p: '或者 trong câu kể', vi: 'Câu khẳng định: "hoặc".', ex: `周末我看书或者看电影。|Cuối tuần tôi đọc sách hoặc xem phim.` },
    { p: 'Lượng từ hay gặp', vi: '条 (vật dài: quần, cá, đường), 件 (áo, việc), 块 (đồng hồ, miếng), 间 (phòng).', ex: `一条鱼|một con cá
一间房间|một căn phòng` },
    { p: 'Lặp tính từ: AA, AABB', vi: 'Tăng mức độ, miêu tả sinh động; thường thêm 的.', hsk3: 1, ex: `她的眼睛大大的。|Mắt cô ấy to tròn.
房间干干净净的。|Căn phòng sạch sẽ tinh tươm.` },
    { p: '…什么的', vi: '"… vân vân": đặt cuối danh sách.', hsk3: 1, ex: `我买了苹果、香蕉什么的。|Tôi mua táo, chuối các thứ.` },
    { p: 'Tính từ / cụm + 地 + động từ', vi: '地 nối trạng ngữ cách thức với động từ.', cmp: 'Phân biệt: 的 + danh từ, 地 + động từ, 得 + bổ ngữ — cả ba đều đọc de.', hsk3: 1, ex: `他高兴地说："太好了！"|Anh ấy vui vẻ nói: "Tuyệt quá!"
我们慢慢地走吧。|Chúng ta đi từ từ thôi.` },
  ] },
{ id: 'b10', lv: 2, t: 'Bài 10. Sắp, đang, rồi', tz: '第十课 快要下雨了', talk: 'weather',
  goal: 'Nói việc sắp xảy ra: 快要…了, 要…了; ôn 已经…了; 就 và các từ thời tiết.',
  w: '快要 快 要 已经 就 晴 阴 过年 快乐 送 鸟 飞 起来 正 时 事情 希望 忘 完 手 上网 网上',
  ph: `快要下雨了，带伞吧。|Sắp mưa rồi, mang ô đi.
火车要开了！|Tàu sắp chạy rồi!
他已经回家了。|Anh ấy đã về nhà rồi.
新年快乐！|Chúc mừng năm mới!
我下了课就去找你。|Tan học là tôi đi tìm bạn ngay.`,
  g: [
    { p: '快要 / 要 / 快 … 了', vi: 'Sắp xảy ra.', cmp: 'Có thời gian cụ thể thì chỉ dùng 要…了 (明天就要考试了), không dùng 快要.', ex: `快要到了。|Sắp đến rồi.
明天就要考试了。|Ngày mai là thi rồi.` },
    { p: 'A 了 就 B', vi: 'Làm xong A là làm B ngay.', ex: `我吃了饭就走。|Ăn cơm xong là tôi đi.` },
    { p: 'Câu vị ngữ chủ-vị', vi: 'Vị ngữ là một cụm chủ-vị nhỏ: "A thì B …".', hsk3: 1, ex: `他身体很好。|Anh ấy sức khỏe rất tốt.
这个地方东西很便宜。|Chỗ này đồ rất rẻ.` },
  ] },
{ id: 'b11', lv: 2, t: 'Bài 11. Ôn tập cấp 2', tz: '第十一课 复习', read: 'day',
  goal: 'Kể lại một chuyến đi, một ngày đáng nhớ: dùng 过, 了, 得, 比, 因为…所以.',
  w: '啊 别 不好意思 出来 高 动 画 跟 记得 近 进 楼 面 名 那么 跑 妻子 球 身体 题 外国 位 希望 姓名 颜色 一起 有意思 正 自己 走 最',
  ph: `去年我去过一次北京。|Năm ngoái tôi đã đi Bắc Kinh một lần.
北京比河内冷多了。|Bắc Kinh lạnh hơn Hà Nội nhiều.
我玩得很开心。|Tôi chơi rất vui.
因为东西太好吃了，所以我胖了。|Vì đồ ăn ngon quá nên tôi béo lên.
不好意思，我来晚了。|Xin lỗi, tôi đến muộn.`,
  g: [
    { p: 'Phân biệt 了 / 过 / 着', vi: '了: đã xong (một lần cụ thể). 过: đã từng trải qua. 着: trạng thái đang kéo dài.', ex: `我看了那个电影。|Tôi đã xem bộ phim đó.
我看过那个电影。|Tôi đã từng xem bộ phim đó.` },
    { p: 'Câu hai tân ngữ: 给/送/教/问 + người + vật', vi: 'Người đứng trước, vật đứng sau.', hsk3: 1, ex: `朋友送我一本书。|Bạn tặng tôi một quyển sách.
王老师教我们汉语。|Thầy Vương dạy chúng tôi tiếng Hán.` },
    { p: 'Câu tồn hiện: nơi chốn + 有 / động từ + 着 + vật', vi: 'Ở đâu có cái gì.', cmp: 'Nơi chốn đứng đầu câu, không cần giới từ 在.', hsk3: 1, ex: `桌子上放着一杯茶。|Trên bàn đặt một cốc trà.
门口站着一个人。|Ở cửa có một người đứng.` },
    { p: '多 (么) + tính từ + 啊', vi: 'Cảm thán "… biết bao!".', hsk3: 1, ex: `今天天气多好啊！|Hôm nay trời đẹp biết bao!
一个人过年多没意思啊。|Ăn Tết một mình chán biết bao.` },
  ] },

/* ================= CẤP 3 (HSK 3.0 cấp 3 · +500 từ) ================= */
{ id: 'c1', lv: 3, t: 'Bài 1. Nhà cửa, chuyển nhà', tz: '第一课 我们搬家了', talk: 'rent',
  goal: 'Nói về nhà ở, đồ đạc. Câu chữ 把: làm gì với vật đã xác định.',
  w: '把 搬 搬家 房子 屋子 沙发 冰箱 空调 洗衣机 灯 电梯 楼梯 层 小区 邻居 干净 脏 打扫 放 箱子 收 关 开 换 安静 环境 方便 中间 面前 身边 卫生间 洗澡 刷 扫 用 养 室',
  ph: `我们上个月搬家了。|Tháng trước chúng tôi chuyển nhà.
请把箱子放在这儿。|Hãy đặt cái thùng ở đây.
我把房间打扫干净了。|Tôi đã dọn phòng sạch sẽ rồi.
别忘了把空调关了。|Đừng quên tắt điều hòa.
这个小区很安静，环境也不错。|Khu này rất yên tĩnh, môi trường cũng tốt.`,
  g: [
    { p: 'Chủ ngữ + 把 + tân ngữ + động từ + phần khác', vi: 'Nhấn mạnh việc xử lý một vật đã xác định: đặt ở đâu, làm thành thế nào. Sau động từ phải có thêm thành phần (了, kết quả, nơi chốn…).', cmp: 'Tiếng Việt không có cấu trúc tương ứng; gần với "đem/lấy … để/đặt …". Không nói 我把书看 (thiếu phần sau động từ).', ex: `我把书放在桌子上了。|Tôi đặt sách lên bàn rồi.
请把门关上。|Hãy đóng cửa lại.` },
    { p: 'Bổ ngữ kết quả: 干净 / 好 / 上 / 在', vi: 'Động từ + kết quả của hành động.', ex: `洗干净|giặt sạch
写好了|viết xong rồi` },
    { p: '把 + tân ngữ + động từ + 趋向/状态补语', vi: 'Câu 把 có bổ ngữ xu hướng hoặc trạng thái: tác động làm vật thay đổi vị trí hay trạng thái.', hsk3: 1, ex: `请把椅子搬出去。|Hãy khiêng ghế ra ngoài.
他把房间打扫得干干净净。|Anh ấy quét dọn căn phòng sạch bong.` },
  ] },
{ id: 'c2', lv: 3, t: 'Bài 2. Ăn ở nhà hàng, mời khách', tz: '第二课 今天我请客', talk: 'invite',
  goal: 'Gọi món, mời khách, nhận xét đồ ăn. 又…又, 一边…一边.',
  w: '请客 客人 做客 菜单 尝 甜 饱 饿 渴 碗 盘子 筷子 勺子 瓶子 啤酒 酒 饮料 矿泉水 蛋糕 冰激凌 糖 西瓜 香蕉 鸡 牛 羊 方便面 外卖 新鲜 服务 又 一边 阿姨 叔叔 咱们 聊 聊天儿 一块儿 别的 别人 好久 见面 接',
  ph: `今天我请客，大家别客气！|Hôm nay tôi mời, mọi người đừng khách sáo!
服务员，请给我们菜单。|Phục vụ ơi, cho chúng tôi xem thực đơn.
你尝尝这个菜，又香又甜。|Bạn nếm thử món này, vừa thơm vừa ngọt.
我吃饱了，谢谢！|Tôi ăn no rồi, cảm ơn!
我们一边吃一边聊天儿吧。|Chúng ta vừa ăn vừa trò chuyện nhé.`,
  g: [
    { p: '又 A 又 B', vi: 'Vừa A vừa B (hai đặc điểm cùng có).', ex: `又便宜又好吃|vừa rẻ vừa ngon
又高又帅|vừa cao vừa đẹp trai` },
    { p: '一边 V1 一边 V2', vi: 'Vừa làm việc này vừa làm việc kia (cùng lúc).', ex: `他一边听音乐一边写作业。|Anh ấy vừa nghe nhạc vừa làm bài tập.` },
    { p: 'Lặp động từ: 尝尝, 看看, 想一想', vi: 'Làm thử, làm một chút cho nhẹ nhàng.', ex: `你尝尝。|Bạn nếm thử xem.
让我想一想。|Để tôi nghĩ một chút.` },
    { p: 'Đại từ nghi vấn chỉ "bất kỳ": 谁 / 什么 / 哪儿 + 都 / 也', vi: '谁, 什么, 哪儿, 怎么 không dùng để hỏi mà chỉ "ai cũng, gì cũng, đâu cũng"; thường đi với 都/也.', hsk3: 1, ex: `这家饭馆的菜什么都好吃。|Món gì ở quán này cũng ngon.
他谁也不认识。|Anh ấy không quen ai cả.` },
    { p: 'Hai đại từ nghi vấn hô ứng: 哪儿 … 哪儿 / 什么 … 什么', vi: 'Đại từ ở hai vế chỉ cùng một người, vật, nơi chốn: "… đâu thì … đó, … gì thì … nấy".', hsk3: 1, ex: `你想吃什么就点什么。|Bạn muốn ăn gì thì gọi nấy.
你去哪儿，我就去哪儿。|Bạn đi đâu thì tôi đi đó.` },
  ] },
{ id: 'c3', lv: 3, t: 'Bài 3. Đi khám bệnh', tz: '第三课 我感冒了', talk: 'doctor',
  goal: 'Mô tả triệu chứng, nghe lời khuyên. 应该, 得 (děi), 最好.',
  w: '感冒 发烧 病人 住院 出院 检查 健康 锻炼 注意 小心 担心 放心 害怕 怕 牙 牙刷 嘴 脸 耳朵 脚 腿 头发 应该 得 最好 必须 需要 休假 请假 帮助 照顾 哭 急 受 受到',
  ph: `医生，我发烧了，头也疼。|Bác sĩ, tôi bị sốt, đầu cũng đau.
你应该多喝水，多休息。|Bạn nên uống nhiều nước, nghỉ ngơi nhiều.
你得住院检查一下。|Bạn phải nằm viện kiểm tra.
最好每天锻炼身体。|Tốt nhất là ngày nào cũng tập thể dục.
别担心，你很快就会好的。|Đừng lo, bạn sẽ khỏi nhanh thôi.`,
  g: [
    { p: '应该 / 得 děi / 必须', vi: '应该: nên. 得 (děi): phải (văn nói). 必须: bắt buộc phải.', cmp: '得 có 3 cách đọc: de (bổ ngữ), dé (đạt được), děi (phải).', ex: `你应该早点儿睡。|Bạn nên ngủ sớm một chút.
我得走了。|Tôi phải đi rồi.` },
    { p: '会 … 的 (dự đoán)', vi: '会 còn nghĩa là "sẽ" (khả năng xảy ra), cuối câu thường có 的.', ex: `明天会下雨的。|Ngày mai sẽ mưa đấy.
他会来的。|Anh ấy sẽ đến mà.` },
    { p: '该 … 了', vi: '"Đến lúc phải … rồi".', hsk3: 1, ex: `十一点了，该睡觉了。|Mười một giờ rồi, đến giờ đi ngủ.
该吃药了。|Đến giờ uống thuốc rồi.` },
  ] },
{ id: 'c4', lv: 3, t: 'Bài 4. Tàu xe, sân bay', tz: '第四课 我的飞机晚点了', talk: 'airport',
  goal: 'Đi tàu, máy bay, gặp sự cố. Câu bị động 被; 刚/刚才.',
  w: '被 高铁 汽车 自行车 船 司机 护照 行李 检票 起飞 晚点 出发 到处 丢 骑 辆 地图 地点 方向 路口 路边 马路 红绿灯 街 附近 经过 刚 刚才 刚刚 马上 迟到 带 宾馆 游客 假期 放假 向 公园 地方 怎么办 怎样 后天 前天 后年 前年 半天 久',
  ph: `我的飞机晚点了两个小时。|Máy bay của tôi trễ hai tiếng.
我的护照被我丢了！|Tôi làm mất hộ chiếu rồi!
你的自行车被人骑走了。|Xe đạp của bạn bị người ta đạp đi mất rồi.
我刚到机场。|Tôi vừa đến sân bay.
飞机马上就要起飞了。|Máy bay sắp cất cánh ngay.`,
  g: [
    { p: 'A + 被 + (B) + động từ + phần khác', vi: 'Bị động, thường cho việc không mong muốn.', cmp: 'Giống "bị" của tiếng Việt, nhưng sau động từ phải có phần khác (了, kết quả…). Việc tốt thường không dùng 被.', ex: `我的手机被偷了。|Điện thoại của tôi bị lấy cắp.
蛋糕被弟弟吃了。|Bánh bị em trai ăn mất rồi.` },
    { p: '刚 và 刚才', vi: '刚 (phó từ) đứng trước động từ: vừa mới. 刚才 (danh từ) = lúc nãy, có thể đứng đầu câu.', ex: `我刚来。|Tôi vừa đến.
刚才你去哪儿了？|Lúc nãy bạn đi đâu?` },
    { p: '把 + tân ngữ + động từ + 到 / 在 / 给 …', vi: 'Câu 把 chỉ sự chuyển dời: đưa vật tới đâu, đặt ở đâu, giao cho ai.', hsk3: 1, ex: `司机把我们送到了机场。|Tài xế đưa chúng tôi đến sân bay.
我把护照放在包里了。|Tôi để hộ chiếu trong túi rồi.
请把票交给我。|Hãy đưa vé cho tôi.` },
  ] },
{ id: 'c5', lv: 3, t: 'Bài 5. Bốn mùa và thời tiết', tz: '第五课 四季', talk: 'weather', read: 'crow',
  goal: 'Nói về mùa, khí hậu, so sánh ngang bằng và kém: 跟…一样, 没有, 越来越.',
  w: '四季 季节 季 春天 夏天 秋天 冬天 风 刮 太阳 月亮 凉快 一样 越 草 草地 树 花园 开花 山 海 河 北方 南方 东 西 南 北 东北 东南 西北 西南 东方 西方 冰 黄色 蓝 声 声音 马 爬',
  ph: `你最喜欢哪个季节？|Bạn thích mùa nào nhất?
北京的冬天没有哈尔滨冷。|Mùa đông Bắc Kinh không lạnh bằng Cáp Nhĩ Tân.
河内的秋天跟北京一样凉快。|Mùa thu Hà Nội mát mẻ giống Bắc Kinh.
天气越来越热了。|Thời tiết ngày càng nóng.
外边刮风了，多穿点儿衣服。|Bên ngoài có gió rồi, mặc thêm áo đi.`,
  g: [
    { p: 'A 跟 B 一样 (+ tính từ)', vi: 'A giống B, A … bằng B.', ex: `我跟你一样高。|Tôi cao bằng bạn.` },
    { p: 'A 没有 B (那么) + tính từ', vi: 'A không … bằng B (so sánh kém).', cmp: 'Đừng nói 比 … 不 … để chỉ "không bằng"; dùng 没有.', ex: `今天没有昨天冷。|Hôm nay không lạnh bằng hôm qua.` },
    { p: '越来越 + tính từ / 越 A 越 B', vi: 'Ngày càng…; càng A càng B.', ex: `他的汉语越来越好。|Tiếng Trung của anh ấy ngày càng giỏi.
雨越下越大。|Mưa càng lúc càng to.` },
    { p: 'Hai số liền nhau chỉ số ước lượng', vi: '两三个, 七八天, 十五六岁: "khoảng …".', hsk3: 1, ex: `我们等了两三个小时。|Chúng tôi đợi khoảng hai ba tiếng.
这几天有七八度。|Mấy hôm nay khoảng bảy tám độ.` },
  ] },
{ id: 'c6', lv: 3, t: 'Bài 6. Công việc, văn phòng', tz: '第六课 在办公室', talk: 'office',
  goal: 'Nói chuyện công việc, họp hành, dự định. 打算, 决定, 不但…而且.',
  w: '办公室 经理 同事 会议 开会 工作日 办 解决 问题 完成 结束 打算 决定 选择 选 要求 重要 主要 不但 而且 发 邮件 邮箱 网站 关机 开机 号码 名单 节目 表演 参加 机会 安全 方法 办法 封 信 讲 回答 对话 关注 来自 了解 查 记 加 电 干 该 行 可 可是 分开',
  ph: `经理，会议几点开始？|Thưa giám đốc, mấy giờ cuộc họp bắt đầu?
这个问题我来解决。|Vấn đề này để tôi giải quyết.
我打算明年换工作。|Tôi dự định sang năm đổi việc.
他不但工作认真，而且很热情。|Anh ấy không những làm việc chăm chỉ mà còn rất nhiệt tình.
请把邮件发给我。|Hãy gửi email cho tôi.`,
  g: [
    { p: '不但 … 而且 …', vi: 'Không những … mà còn …', cmp: 'Giống tiếng Việt; nếu hai vế cùng chủ ngữ, chủ ngữ đứng trước 不但.', ex: `她不但会说汉语，而且会说英语。|Cô ấy không những biết tiếng Trung mà còn biết tiếng Anh.` },
    { p: 'Động từ + 给 + người', vi: 'Gửi/đưa cho ai.', ex: `发给我|gửi cho tôi
送给妈妈|tặng mẹ` },
    { p: '向 + người / phương hướng + động từ', vi: '"Về phía, với (ai)": 向老师请假, 向前走.', hsk3: 1, ex: `有问题可以向王经理请教。|Có vấn đề có thể hỏi giám đốc Vương.
一直向前走就到了。|Cứ đi thẳng về phía trước là tới.` },
  ],
  note: [['Từ "bạn giả": 办法', '办法 bànfǎ = cách, cách giải quyết (không phải "biện pháp" mang tính chính thức). 没办法 = hết cách.']] },
{ id: 'c7', lv: 3, t: 'Bài 7. Học tập, thi cử', tz: '第七课 我要准备考试',
  goal: 'Nói về việc học, kết quả thi. Bổ ngữ khả năng V得/不 + kết quả; 只要…就, 如果…就.',
  w: '复习 练习 练 作业 课本 课文 句子 句 段 页 遍 字典 词典 笔记 笔记本 铅笔 纸 黑板 成绩 水平 提高 努力 认真 坚持 简单 难 容易 明白 清楚 懂得 学期 年级 班级 校园 校长 留学 留学生 图书馆 初中 数学 历史 外语 语言 文化 如果 只要 放学 体育 体育馆 运动会 运动员 比赛 网球 羽毛球 球场 得分 男生 女生',
  ph: `这个句子我看不懂。|Câu này tôi đọc không hiểu.
老师说得太快，我听不清楚。|Thầy nói nhanh quá, tôi nghe không rõ.
只要努力，你就能提高水平。|Chỉ cần cố gắng, bạn sẽ nâng cao được trình độ.
如果明天不下雨，我们就去图书馆。|Nếu mai không mưa, chúng ta sẽ đi thư viện.
我把课文读了三遍。|Tôi đã đọc bài khóa ba lần.`,
  g: [
    { p: 'Động từ + 得/不 + kết quả (bổ ngữ khả năng)', vi: 'Có làm được / không làm được.', cmp: 'Tiếng Việt: "nghe không hiểu", "nhìn không thấy" — rất giống, chỉ cần chèn 得/不 vào giữa.', ex: `听得懂|nghe hiểu được
看不见|nhìn không thấy` },
    { p: '如果 … 就 … / 只要 … 就 …', vi: 'Nếu … thì …; Chỉ cần … là …', ex: `如果你有时间，就来吧。|Nếu bạn có thời gian thì đến nhé.
只要你来，我就高兴。|Chỉ cần bạn đến là tôi vui.` },
    { p: 'Động từ + số + 遍', vi: '遍: một lượt từ đầu đến cuối (khác 次: một lần).', ex: `再说一遍|nói lại một lượt` },
    { p: '只有 … 才 …', vi: 'Điều kiện duy nhất: "chỉ có … mới …". So sánh 只要 … 就 … (chỉ cần … là …).', hsk3: 1, ex: `只有多练习，才能说好汉语。|Chỉ có luyện nhiều mới nói tốt tiếng Hán.
只要你来，我就高兴。|Chỉ cần bạn đến là tôi vui.` },
    { p: '在 … 上 / 中 / 下', vi: 'Chỉ phạm vi, quá trình, điều kiện: 在学习上 (về mặt học tập), 在生活中 (trong cuộc sống), 在老师的帮助下 (với sự giúp đỡ của thầy).', hsk3: 1, ex: `在学习上，他给了我很多帮助。|Về mặt học tập, anh ấy giúp tôi rất nhiều.
在大家的帮助下，我很快适应了。|Với sự giúp đỡ của mọi người, tôi thích nghi rất nhanh.` },
  ] },
{ id: 'c8', lv: 3, t: 'Bài 8. Ngân hàng, mua bán, dịch vụ', tz: '第八课 在银行', talk: 'bank',
  goal: 'Đổi tiền, thanh toán, đổi trả hàng. 除了…以外, 一共.',
  w: '银行 银行卡 信用卡 卡 一共 角 毛 公斤 斤 米 双 张 种 鞋 衬衫 裙子 短裤 上衣 大衣 伞 雨衣 相机 耳机 电子书 合适 大小 短 借 还 收到 换 除了 以外 以上 以下',
  ph: `我想换人民币。|Tôi muốn đổi nhân dân tệ.
一共多少钱？|Tổng cộng bao nhiêu tiền?
这双鞋有点儿小，可以换大一点儿的吗？|Đôi giày này hơi nhỏ, đổi đôi to hơn được không?
除了现金以外，还可以刷卡。|Ngoài tiền mặt ra còn có thể quẹt thẻ.
这件衬衫大小很合适。|Chiếc áo sơ mi này vừa cỡ.`,
  g: [
    { p: '除了 … (以外)，还/也 …', vi: 'Ngoài … ra, còn …; 除了 … 以外，都 …: ngoài … ra thì đều …', ex: `除了汉语，我还学英语。|Ngoài tiếng Trung, tôi còn học tiếng Anh.
除了他以外，我们都去了。|Ngoài anh ấy ra, chúng tôi đều đi.` },
    { p: 'Lượng từ: 双, 张, 种', vi: '双: đôi; 张: tờ, tấm, cái (vật phẳng: giấy, vé, bàn); 种: loại.', ex: `一双鞋|một đôi giày
两张票|hai tấm vé` },
    { p: '一 + lượng từ + danh từ + 也/都 + 不/没 …', vi: 'Phủ định hoàn toàn: "một … cũng không".', hsk3: 1, ex: `我一分钱也没有。|Tôi một xu cũng không có.
她一件衣服都不想买。|Cô ấy một cái áo cũng không muốn mua.` },
  ] },
{ id: 'c9', lv: 3, t: 'Bài 9. Cảm xúc và tính cách', tz: '第九课 他是一个热情的人', read: 'rabbit',
  goal: 'Miêu tả tính cách, cảm xúc. 以为 và 认为; 好像; 是…的.',
  w: '热情 聪明 可爱 年轻 老 胖 瘦 矮 生气 难过 开心 满意 着急 奇怪 突然 感到 关心 相信 同意 愿意 以为 认为 好像 其实 当然 特别 挺 极 心里 喜爱 感兴趣 兴趣 爱人 夫妻 姐妹 大人 老人 男人 女人 名人 有名 画家 身高 像 看来 好多 更 难看 难听 难题 认得 听说 的话',
  ph: `他是一个很热情的人。|Anh ấy là người rất nhiệt tình.
我以为你不来了！|Tôi cứ tưởng bạn không đến nữa!
我认为这个办法很好。|Tôi cho rằng cách này rất hay.
她好像有点儿不高兴。|Cô ấy hình như hơi không vui.
我对中国文化很感兴趣。|Tôi rất có hứng thú với văn hóa Trung Quốc.`,
  g: [
    { p: '以为 và 认为', vi: '以为: tưởng (nhầm) — sự thật khác. 认为: cho rằng (ý kiến).', ex: `我以为他是老师，其实他是学生。|Tôi tưởng anh ấy là giáo viên, thật ra là học sinh.` },
    { p: '对 … 感兴趣', vi: 'Có hứng thú với …', cmp: 'Trật tự khác tiếng Việt: "hứng thú với X" → 对X感兴趣.', ex: `我对音乐感兴趣。|Tôi có hứng thú với âm nhạc.` },
    { p: '是 … 的 (nhấn mạnh)', vi: 'Nhấn mạnh thời gian, nơi chốn, cách thức của việc đã xảy ra.', ex: `我是坐飞机来的。|Tôi đến bằng máy bay.
你是什么时候来的？|Bạn đến lúc nào vậy?` },
    { p: '不是 … 吗？ (câu hỏi tu từ)', vi: 'Dạng phủ định nhưng ý khẳng định; thể hiện ngạc nhiên, trách nhẹ hoặc nhắc lại.', hsk3: 1, ex: `你不是说今天不来吗？|Chẳng phải bạn nói hôm nay không đến sao?
这不是你的书吗？|Đây chẳng phải sách của bạn sao?` },
    { p: 'Động từ / tính từ + 什么 (啊)', vi: 'Gạt đi lo lắng của người khác: "… gì mà …".', hsk3: 1, ex: `怕什么啊，我们一起去。|Sợ gì chứ, chúng ta cùng đi.
谢什么，这是我应该做的。|Cảm ơn gì chứ, đây là việc tôi nên làm.` },
    { p: '… 的话，(就) …', vi: 'Giả thiết trong khẩu ngữ: "nếu … thì …". Có thể dùng cùng 如果/要是.', hsk3: 1, ex: `你累的话，就休息一下吧。|Nếu bạn mệt thì nghỉ một lát đi.
明天下雨的话，我们就不去了。|Nếu mai mưa thì chúng ta không đi nữa.` },
  ] },
{ id: 'c10', lv: 3, t: 'Bài 10. Lễ tết, thói quen và cuộc sống', tz: '第十课 过节', read: 'pod1',
  goal: 'Kể về lễ tết, thói quen. 先…然后, 一…就, 为了.',
  w: '节日 过节 新年 节 结婚 礼物 照片 照相 拍照 照 晚会 欢迎 习惯 生活 平时 一般 总是 总 常常 常 一直 终于 后来 以前 以后 先 然后 为了 为 世界 国家 城市 外地 新闻 报纸 故事 音乐 游戏 动物 动物园 大熊猫 出生 周末 跳 遇到 遇见 刻 有用 得到 起 其他 旧 常见 常用 园 员 市 中 子 不见',
  ph: `春节是中国最重要的节日。|Tết là ngày lễ quan trọng nhất của Trung Quốc.
我们先吃饭，然后去看晚会。|Chúng ta ăn cơm trước, sau đó đi xem buổi liên hoan.
我一到家就给你打电话。|Tôi vừa về đến nhà là gọi cho bạn ngay.
为了学好汉语，我每天都练习。|Để học giỏi tiếng Trung, ngày nào tôi cũng luyện tập.
我已经习惯这里的生活了。|Tôi đã quen với cuộc sống ở đây rồi.`,
  g: [
    { p: '先 … 然后 …', vi: 'Trước tiên … sau đó …', ex: `先洗手，然后吃饭。|Rửa tay trước, sau đó ăn cơm.` },
    { p: '一 … 就 …', vi: 'Vừa … là … ngay.', ex: `他一下课就回家。|Anh ấy tan học là về nhà ngay.` },
    { p: '为了 + mục đích', vi: 'Để …, vì … (mục đích) — thường đứng đầu câu.', cmp: 'Khác 因为 (nguyên nhân).', ex: `为了健康，他每天跑步。|Vì sức khỏe, ngày nào anh ấy cũng chạy bộ.` },
    { p: '… ，更 …', vi: 'Vế sau tăng thêm một mức: "… hơn nữa là …".', hsk3: 1, ex: `我喜欢中国菜，更喜欢越南菜。|Tôi thích món Trung, càng thích món Việt hơn.` },
    { p: '从 … 起', vi: '"Bắt đầu từ …", thường chỉ thời gian, đứng đầu câu.', hsk3: 1, ex: `从明天起，我每天早上跑步。|Từ ngày mai, sáng nào tôi cũng chạy bộ.
从那时起，我就喜欢上了中文。|Từ lúc đó tôi đã thích tiếng Trung.` },
  ] },
{ id: 'c11', lv: 3, t: 'Bài 11. Ôn tập cấp 3', tz: '第十一课 复习', read: 'pod2',
  goal: 'Tổng hợp: 把, 被, các kiểu so sánh, bổ ngữ khả năng, câu phức. Kể một câu chuyện ngắn.',
  w: '或 离开 忘记 发生 发现 发展 变 变成 变化 影响 关系 关于 有关 根据 比如 比较 差 差不多 不同 不久 不行 不用 才 大概 几乎 一定 一样 只 只是 只能 只有 直到 终于 主要 重要 最后 最近',
  ph: `最近发生了一件奇怪的事。|Gần đây xảy ra một chuyện lạ.
我发现他的汉语水平提高了很多。|Tôi phát hiện trình độ tiếng Trung của anh ấy đã tăng lên nhiều.
这里的变化太大了！|Nơi này thay đổi nhiều quá!
我等了两个小时，他才来。|Tôi đợi hai tiếng, anh ấy mới đến.
差不多了，我们走吧。|Gần xong rồi, chúng ta đi thôi.`,
  g: [
    { p: '才 và 就', vi: '才: muộn, khó, ít hơn mong đợi ("mới"). 就: sớm, dễ, nhanh ("đã", "là").', ex: `他十点才起床。|Mười giờ anh ấy mới dậy.
他六点就起床了。|Sáu giờ anh ấy đã dậy rồi.` },
    { p: 'Ôn so sánh', vi: 'A 比 B + tính từ; A 没有 B + tính từ; A 跟 B 一样; 越来越.', ex: `今天比昨天热。|Hôm nay nóng hơn hôm qua.
今天没有昨天热。|Hôm nay không nóng bằng hôm qua.` },
  ] },
];
/* Các cấp của khóa học. Muốn thêm cấp cao hơn (HSK 4–9): thêm một dòng ở đây và thêm bài có lv tương ứng
   (có thể đặt ở file riêng, ví dụ lessons-hsk4.js, gọi window.addLessons('zh', [...])). Cấp chưa có bài sẽ hiện "Sắp có". */
window.COURSE_LEVELS = {
  zh: [{ id: '0', name: 'Ngữ âm' }, { id: '1', name: 'HSK 1' }, { id: '2', name: 'HSK 2' }, { id: '3', name: 'HSK 3' }, { id: '4', name: 'HSK 4' }, { id: '5', name: 'HSK 5' }, { id: '6', name: 'HSK 6' }, { id: '7-9', name: 'HSK 7–9' }],
  vi: [{ id: '1', name: 'Sơ cấp 1' }, { id: '2', name: 'Sơ cấp 2' }, { id: '3', name: 'Sơ cấp 3' }, { id: '4', name: 'Trung cấp' }, { id: '5', name: 'Cao cấp' }],
};
/* chuẩn hóa sang dạng app.js đang dùng */
const lines = s => (s || '').trim().split('\n').map(x => x.split('|').map(y => y.trim()));
window.LESSONS_ZH = L.map(x => ({
  ...x,
  words: [...new Set(x.w.trim().split(/\s+/))],
  phrases: lines(x.ph),
  grammar: x.g.map(g => ({ ...g, ex: lines(g.ex) })),
}));
window.addLessons = (course, list) => { const key = course === 'vi' ? 'LESSONS_VI' : 'LESSONS_ZH'; window[key] = (window[key] || []).concat(list.map(x => ({ ...x, words: Array.isArray(x.words) ? x.words : [...new Set((x.w || '').trim().split(/\s+/).filter(Boolean))], phrases: x.phrases || lines(x.ph), grammar: x.grammar || (x.g || []).map(g => ({ ...g, ex: lines(g.ex) })) }))); };
})();
