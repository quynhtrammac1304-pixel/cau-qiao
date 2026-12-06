"""Giọng tiếng Trung tạo sẵn, bản 2 (Kokoro-82M v1.1-zh qua sherpa-onnx, giọng nữ sid 5).
- Từ đơn/từ ngắn đọc chậm hơn để đủ đường nét thanh điệu (thanh 3 hạ đủ sâu, thanh 4 rơi hết).
- Mỗi từ ≤ 4 chữ có thêm bản "chậm" (<khóa>s.mp3) cho nút đọc chậm, thay vì kéo giãn file bình thường.
- Hậu kỳ chung ở tts_post.py.
Chạy: node scripts/zh-texts.cjs > /tmp/zh-texts.json && python3 -I scripts/gen-zh-audio2.py /tmp/zh-texts.json <thư mục model> [giới hạn giây]"""
import json, os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, sherpa_onnx
from tts_post import tidy, to_mp3
items = json.load(open(sys.argv[1], encoding='utf-8')); d = sys.argv[2].rstrip('/') + '/'
limit = float(sys.argv[3]) if len(sys.argv) > 3 else 1e9
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'tts', 'zh2'); os.makedirs(out, exist_ok=True)
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
    model=d + 'model.onnx', voices=d + 'voices.bin', tokens=d + 'tokens.txt', lexicon=d + 'lexicon-us-en.txt,' + d + 'lexicon-zh.txt',
    data_dir=d + 'espeak-ng-data', dict_dir=d + 'dict'), num_threads=2), rule_fsts=d + 'date-zh.fst,' + d + 'phone-zh.fst,' + d + 'number-zh.fst'))
SID = 5
def speed_for(n): return 0.85 if n <= 4 else 0.88   # thử A/B bằng nhận dạng giọng nói: 0.85 rõ nhất cho từ ngắn
def synth(text, speed):
    t = text.strip()
    if t[-1:] not in '。！？…；，': t += '。'
    a = tts.generate(t, sid=SID, speed=speed)
    return tidy(np.array(a.samples, np.float32), a.sample_rate), a.sample_rate
# từ ngắn trước (đang tệ nhất), câu dài sau
items.sort(key=lambda x: len(x['s']))
t0 = time.time(); made = 0
for it in items:
    if time.time() - t0 > limit: break
    n = len(it['s'].strip())
    dst = os.path.join(out, it['k'] + '.mp3')
    if not os.path.exists(dst):
        y, sr = synth(it['s'], speed_for(n)); to_mp3(y, sr, dst); made += 1
    if n <= 4:
        dsl = os.path.join(out, it['k'] + 's.mp3')
        if not os.path.exists(dsl):
            y, sr = synth(it['s'], 0.65); to_mp3(y, sr, dsl); made += 1
keys = sorted(f[:-4] for f in os.listdir(out) if f.endswith('.mp3'))
json.dump(keys, open(os.path.join(out, 'index.json'), 'w'))
print('made', made, 'files', len(keys))
