"""Giọng tiếng Việt tạo sẵn, bản 2 (piper vi_VN-vais1000-medium, dữ liệu VAIS-1000, CC BY 4.0).
- Từ 1–3 âm tiết đọc chậm, rõ từng âm tiết, kết thúc bằng ngữ điệu hạ (đọc từ điển); có thêm bản chậm <khóa>s.mp3.
- Câu đọc tốc độ tự nhiên hơn bản 1, giảm độ ngẫu nhiên cho âm ổn định; hậu kỳ chung ở tts_post.py.
Chạy: node scripts/vi-texts.cjs > /tmp/vi-texts.json && python3 -I scripts/gen-vi-audio2.py /tmp/vi-texts.json <thư mục model>"""
import json, os, sys, time, wave, io
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from piper import PiperVoice, SynthesisConfig
from tts_post import tidy, to_mp3
items = json.load(open(sys.argv[1], encoding='utf-8'))
model = os.path.join(sys.argv[2], 'vi_VN-vais1000-medium.onnx')
limit = float(sys.argv[3]) if len(sys.argv) > 3 else 1e9
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'tts', 'vi2'); os.makedirs(out, exist_ok=True)
voice = PiperVoice.load(model, config_path=model + '.json')
# độ dài (length_scale) của piper gần như không kéo dài được từ đơn (~0,25 giây), nên từ ngắn được kéo dài bằng rubberband
def cfg(n, slow=False):
    return SynthesisConfig(length_scale=1.12 if n <= 3 else 1.06, noise_scale=0.42, noise_w_scale=0.5, sentence_silence=0.12)
def tempo(n, slow=False):
    if slow: return 0.5 if n == 1 else 0.6
    return 0.66 if n == 1 else 0.8 if n <= 3 else 1.0
def synth(text, c):
    t = text.strip()
    if not t.endswith(('.', '!', '?', '…')): t += '.'
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as w: voice.synthesize_wav(t, w, syn_config=c)
    buf.seek(0)
    with wave.open(buf) as r: sr = r.getframerate(); y = np.frombuffer(r.readframes(r.getnframes()), '<i2').astype(np.float32) / 32768
    return tidy(y, sr), sr
t0 = time.time(); made = 0
for it in sorted(items, key=lambda x: len(x['s'])):
    if time.time() - t0 > limit: break
    n = len(it['s'].split())
    dst = os.path.join(out, it['k'] + '.mp3')
    if not os.path.exists(dst):
        y, sr = synth(it['s'], cfg(n)); to_mp3(y, sr, dst, tempo=tempo(n)); made += 1
    if n <= 3:
        dsl = os.path.join(out, it['k'] + 's.mp3')
        if not os.path.exists(dsl):
            y, sr = synth(it['s'], cfg(n, True)); to_mp3(y, sr, dsl, tempo=tempo(n, True)); made += 1
keys = sorted(f[:-4] for f in os.listdir(out) if f.endswith('.mp3'))
json.dump(keys, open(os.path.join(out, 'index.json'), 'w'))
print('made', made, 'files', len(keys))
