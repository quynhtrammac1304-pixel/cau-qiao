"""Giọng tiếng Việt tạo sẵn, bản 3. Không kéo giãn bằng xử lý tín hiệu nữa (bản 2 kéo giãn làm méo tiếng).
- Chỉ dùng piper vi_VN-vais1000-medium (VAIS-1000, CC BY 4.0): hai mô hình tiếng Việt khác của piper (vivos, 25hours)
  không có ký hiệu thanh điệu trong bảng âm vị nên đọc mất dấu — không dùng được.
- Từ 1–3 âm tiết: mô hình tự đọc chậm (length_scale 1.3; bản chậm 1.8), không kéo giãn sau. Câu: tốc độ tự nhiên.
  Nhận dạng giọng nói tiếng Việt (zipformer-vi): câu đúng 64/64 âm tiết; từ đơn bản 2 (kéo giãn) đúng 2/35, bản này 5–6/35.
Chạy: node scripts/vi-texts.cjs > /tmp/vi-texts.json && python3 -I scripts/gen-vi-audio3.py /tmp/vi-texts.json <vais1000.onnx> [giây]"""
import json, os, sys, time, wave, io
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from piper import PiperVoice, SynthesisConfig
from tts_post import tidy, to_mp3
items = json.load(open(sys.argv[1], encoding='utf-8'))
limit = float(sys.argv[3]) if len(sys.argv) > 3 else 1e9
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'tts', 'vi3'); os.makedirs(out, exist_ok=True)
VS = PiperVoice.load(sys.argv[2], config_path=sys.argv[2] + '.json'); VW = VS
def synth(v, text, c):
    t = text.strip()
    if not t.endswith(('.', '!', '?', '…')): t += '.'
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as w: v.synthesize_wav(t, w, syn_config=c)
    buf.seek(0)
    with wave.open(buf) as r: sr = r.getframerate(); y = np.frombuffer(r.readframes(r.getnframes()), '<i2').astype(np.float32) / 32768
    return tidy(y, sr), sr
W = lambda ls: SynthesisConfig(length_scale=ls, noise_scale=0.5, noise_w_scale=0.6)
SC = SynthesisConfig(length_scale=1.05, noise_scale=0.5, noise_w_scale=0.6, sentence_silence=0.15)
t0 = time.time(); made = 0
for it in sorted(items, key=lambda x: len(x['s'])):
    if time.time() - t0 > limit: break
    n = len(it['s'].split()); dst = os.path.join(out, it['k'] + '.mp3')
    if not os.path.exists(dst):
        y, sr = synth(VW, it['s'], W(1.3)) if n <= 3 else synth(VS, it['s'], SC); to_mp3(y, sr, dst, kbps=80); made += 1
    if n <= 3:
        dsl = os.path.join(out, it['k'] + 's.mp3')
        if not os.path.exists(dsl):
            y, sr = synth(VW, it['s'], W(1.8)); to_mp3(y, sr, dsl, kbps=80); made += 1
keys = sorted(f[:-4] for f in os.listdir(out) if f.endswith('.mp3'))
json.dump(keys, open(os.path.join(out, 'index.json'), 'w'))
print('made', made, 'files', len(keys), 'sec', int(time.time() - t0))
