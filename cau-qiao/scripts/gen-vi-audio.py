"""Tạo file âm thanh tiếng Việt cho web (giọng piper vi_VN-vais1000-medium, dữ liệu VAIS-1000, CC BY 4.0).
Dùng: node scripts/vi-texts.cjs > /tmp/vi-texts.json
      python3 scripts/gen-vi-audio.py /tmp/vi-texts.json <thư mục chứa model .onnx>
Kết quả: public/tts/vi/<khóa>.mp3 và public/tts/vi/index.json"""
import json, os, subprocess, sys, wave, io, time
from piper import PiperVoice, SynthesisConfig
items = json.load(open(sys.argv[1], encoding='utf-8'))
model = os.path.join(sys.argv[2], 'vi_VN-vais1000-medium.onnx')
out = os.path.join(os.path.dirname(__file__), '..', 'public', 'tts', 'vi'); os.makedirs(out, exist_ok=True)
voice = PiperVoice.load(model, config_path=model + '.json')
# đọc chậm, rõ hơn một chút cho người học; giảm độ ngẫu nhiên để âm ổn định
cfg = SynthesisConfig(length_scale=1.18, noise_scale=0.5, noise_w_scale=0.6, sentence_silence=0.15)
limit = float(sys.argv[3]) if len(sys.argv) > 3 else 1e9
t0 = time.time(); made = 0
for it in items:
    dst = os.path.join(out, it['k'] + '.mp3')
    if os.path.exists(dst): continue
    if time.time() - t0 > limit: break
    text = it['s'].strip()
    if not text.endswith(('.', '!', '?', '…')) and ' ' in text: text += '.'
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as w: voice.synthesize_wav(text, w, syn_config=cfg)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'wav', '-i', '-', '-ac', '1', '-ar', '22050', '-b:a', '40k', dst], input=buf.getvalue(), check=True)
    made += 1
keys = sorted(f[:-4] for f in os.listdir(out) if f.endswith('.mp3'))
json.dump(keys, open(os.path.join(out, 'index.json'), 'w'))
print('made', made, 'total', len(keys), 'of', len(items))
