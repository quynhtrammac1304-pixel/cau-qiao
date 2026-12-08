"""Giọng tiếng Trung tạo sẵn, bản 3: Matcha (icefall, dữ liệu Baker 标贝 — chỉ dùng phi thương mại) + vocoder Vocos.
Đo đường thanh điệu 40 từ đôi: chữ đầu đúng 29/40 (Kokoro bản 2: 11/40). Từ điển phát âm được bổ sung từ vựng của Cầu,
có biến điệu thanh 3, 一, 不 và thanh nhẹ (学生, 朋友, 谢谢…) — xem scripts/zh-lexicon-build.py.
Chạy: node scripts/zh-texts.cjs > /tmp/zh-texts.json && python3 -I scripts/gen-zh-audio3.py /tmp/zh-texts.json <thư mục model> <vocos.onnx> [giây]"""
import json, os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, sherpa_onnx
from tts_post import tidy, to_mp3
items = json.load(open(sys.argv[1], encoding='utf-8')); d = sys.argv[2].rstrip('/') + '/'; voc = sys.argv[3]
limit = float(sys.argv[4]) if len(sys.argv) > 4 else 1e9
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'tts', 'zh3'); os.makedirs(out, exist_ok=True)
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(matcha=sherpa_onnx.OfflineTtsMatchaModelConfig(
    acoustic_model=d + 'model-steps-3.onnx', vocoder=voc, lexicon=d + 'lexicon.txt', tokens=d + 'tokens.txt', dict_dir=d + 'dict'), num_threads=2),
    rule_fsts=d + 'phone.fst,' + d + 'date.fst,' + d + 'number.fst'))
def synth(text, speed):
    t = text.strip()
    if t[-1:] not in '。！？…；，': t += '。'
    a = tts.generate(t, sid=0, speed=speed)
    return tidy(np.array(a.samples, np.float32), a.sample_rate), a.sample_rate
items.sort(key=lambda x: len(x['s']))
t0 = time.time(); made = 0
for it in items:
    if time.time() - t0 > limit: break
    n = len(it['s'].strip())
    dst = os.path.join(out, it['k'] + '.mp3')
    if not os.path.exists(dst):
        y, sr = synth(it['s'], 0.9 if n <= 4 else 0.97); to_mp3(y, sr, dst, kbps=80); made += 1
    if n <= 4:
        dsl = os.path.join(out, it['k'] + 's.mp3')
        if not os.path.exists(dsl):
            y, sr = synth(it['s'], 0.7); to_mp3(y, sr, dsl, kbps=80); made += 1
keys = sorted(f[:-4] for f in os.listdir(out) if f.endswith('.mp3'))
json.dump(keys, open(os.path.join(out, 'index.json'), 'w'))
print('made', made, 'files', len(keys), 'sec', int(time.time() - t0))
