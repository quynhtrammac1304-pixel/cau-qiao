# Cầu · 桥: web học Trung ⇄ Việt

Dự án Next.js. Toàn bộ giao diện học nằm trong `public/` (HTML/CSS/JS thuần). Next.js chỉ chạy các API trong `app/api/`:

| API | Việc làm | Cần khóa |
|---|---|---|
| `/api/tts` | Giọng đọc Azure kèm **mốc viseme** (thời điểm từng khẩu hình trong file âm thanh), để hoạt ảnh môi và lưỡi khớp với tiếng | `AZURE_SPEECH_KEY` |
| `/api/resolve` | Nhận link YouTube / TikTok / Spotify / trang nhạc khác, tên bài, hoặc một đoạn lời. Trả về video để phát và các bản lời tìm được | `YOUTUBE_API_KEY` |
| `/api/lyrics` | Tìm lời có mốc thời gian trên LRCLIB (kho lời mở, không cần khóa) | — |
| `/api/prepare` | Tách lời thành cụm từ và dịch câu + từng cụm sang tiếng Việt | `AZURE_TRANSLATOR_KEY` (không bắt buộc) |
| `/api/songs` | Kho bài hát chung: bài ai thêm thì người sau tìm thấy | Supabase |

Thiếu khóa nào thì tính năng đó tự lùi về cách đơn giản: không có Azure thì dùng giọng đọc của trình duyệt (khẩu hình ước lượng), không có Supabase thì bài hát chỉ lưu trên máy người dùng.

## Đăng web từng bước (khoảng 30 phút)

1. **Supabase** (miễn phí): tạo project tại supabase.com → SQL Editor → dán nội dung `supabase/schema.sql` → Run. Vào Project Settings → API, chép `Project URL` và `service_role key`.
2. **Azure** (có gói miễn phí): tại portal.azure.com tạo tài nguyên **Speech** (vùng Southeast Asia), chép Key và Region. Muốn dịch lời bài hát thì tạo thêm tài nguyên **Translator**.
3. **YouTube Data API**: tại console.cloud.google.com tạo project, bật "YouTube Data API v3", tạo API key.
4. **Vercel**: đưa thư mục này lên GitHub, vào vercel.com → New Project → chọn repo. Ở mục Environment Variables, điền các biến theo `.env.example`. Bấm Deploy.

Chạy thử trên máy: `npm install`, chép `.env.example` thành `.env.local`, điền khóa, rồi `npm run dev` và mở http://localhost:3000.

## Thêm video khẩu hình người thật

Đặt file vào `public/media/mouth/`, đặt tên theo âm: `zh-b.mp4`, `zh-zh.mp4`, `zh-ang.mp4`, `zh-ü.mp4`, `vi-a.mp4`, `vi-ng.mp4`… Nếu có file, trang Phát âm sẽ phát video người thật thay cho giọng máy, hình minh họa vẫn chạy bên cạnh. Nên quay cận miệng, chính diện, nền sáng, mỗi âm 2–3 giây, kèm tiếng.

## Thêm nội dung

- Từ vựng, câu mẫu, lỗi sai: `public/data.js`
- Cụm từ luyện nói, tình huống giao tiếp, đoạn shadowing dài: `public/content.js`
- Giáo trình: `public/lessons.js`

Sau khi thêm chữ Hán mới, chạy lại để có nét chữ và bộ thủ:

```
npm i -D hanzi-writer-data
curl -LO https://raw.githubusercontent.com/skishore/makemeahanzi/master/dictionary.txt
node scripts/build-hanzi.cjs dictionary.txt
```

Nếu script báo bộ thủ chưa có tên tiếng Việt, thêm vào `scripts/radical-names.json`.

## Lưu ý

- Lời bài hát lấy từ LRCLIB và lưu vào kho chung. Lời và nhạc thuộc bản quyền của tác giả. Web dùng nội bộ thì rủi ro thấp; nếu mở công khai nên cân nhắc giới hạn người dùng (đăng nhập) hoặc không lưu lời.
- Nhạc phát qua trình phát YouTube chính thức (không tải file về). Link TikTok/Spotify được đổi thành tên bài rồi tìm bản tương ứng trên YouTube; người dùng chọn lại nếu máy đoán sai.
- Nhận diện giọng nói khi luyện nói dùng Web Speech API: chạy tốt trên Chrome và Edge.
- Dữ liệu nét chữ và cấu tạo chữ: Make Me a Hanzi (Arphic Public License). Pinyin: pinyin-pro (MIT). Nét chữ động: Hanzi Writer (MIT).
