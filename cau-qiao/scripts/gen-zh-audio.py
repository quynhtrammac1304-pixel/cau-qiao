"""Tạo sẵn giọng đọc tiếng Trung (Kokoro-82M v1.1-zh, Apache-2.0, chạy qua sherpa-onnx) cho mọi chữ/câu web đọc.
Chạy: node scripts/zh-texts.cjs > /tmp/zh-texts.json && python3 -I scripts/gen-zh-audio.py /tmp/zh-texts.json <thư mục model> [giới hạn giây]"""
import json, os, sys, time, subprocess
import numpy as np, soundfile as sf, sherpa_onnx
items = json.load(open(sys.argv[1], encoding='utf-8')); d = sys.argv[2].rstrip('/') + '/'
limit = float(sys.argv[3]) if len(sys.argv) > 3 else 1e9
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'tts', 'zh'); os.makedirs(out, exist_ok=True)
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
    model=d + 'model.onnx', voices=d + 'voices.bin', tokens=d + 'tokens.txt', lexicon=d + 'lexicon-us-en.txt,' + d + 'lexicon-zh.txt',
    data_dir=d + 'espeak-ng-data', dict_dir=d + 'dict'), num_threads=2), rule_fsts=d + 'date-zh.fst,' + d + 'phone-zh.fst,' + d + 'number-zh.fst'))
SID, SPEED = 5, 0.92   # giọng nữ zf, chọn theo điểm nhận dạng ASR tốt nhất
t0 = time.time(); made = 0
for it in items:
    dst = os.path.join(out, it['k'] + '.mp3')
    if os.path.exists(dst): continue
    if time.time() - t0 > limit: break
    text = it['s'].strip()
    if len(text) <= 2 and not text[-1:] in '。！？': text += '。'
    a = tts.generate(text, sid=SID, speed=SPEED); y = np.array(a.samples, dtype=np.float32)
    nz = np.where(np.abs(y) > 0.01)[0]
    if len(nz): y = y[max(0, nz[0] - 1200): nz[-1] + 2400]
    y = np.concatenate([np.zeros(1200, np.float32), y * (0.9 / max(1e-3, np.abs(y).max())), np.zeros(2400, np.float32)])
    wav = dst[:-4] + '.wav'; sf.write(wav, y, a.sample_rate)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-b:a', '48k', dst], check=True); os.remove(wav); made += 1
keys = sorted(f[:-4] for f in os.listdir(out) if f.endswith('.mp3'))
json.dump(keys, open(os.path.join(out, 'index.json'), 'w'))
print('made', made, 'total', len(keys), 'of', len(items))
