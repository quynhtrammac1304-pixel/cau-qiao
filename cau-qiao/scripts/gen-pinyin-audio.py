"""Audio bảng âm tiết pinyin: mỗi ô (âm tiết + thanh) đọc bằng một chữ Hán thông dụng có đúng cách đọc đó trong từ điển phát âm của mô hình.
Chạy: python3 -I scripts/gen-pinyin-audio.py <syl.json> <thư mục model Matcha> <vocos.onnx>
Ra: public/tts/py/<âm tiết><thanh>.mp3 và public/pinyin-table.json"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, sherpa_onnx
from tts_post import tidy, to_mp3
syl = json.load(open(sys.argv[1], encoding='utf-8')); d = sys.argv[2].rstrip('/') + '/'
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public'); out = os.path.join(root, 'tts', 'py'); os.makedirs(out, exist_ok=True)
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(matcha=sherpa_onnx.OfflineTtsMatchaModelConfig(
    acoustic_model=d + 'model-steps-3.onnx', vocoder=sys.argv[3], lexicon=d + 'lexicon.txt', tokens=d + 'tokens.txt', dict_dir=d + 'dict'), num_threads=2)))
n = 0
for s, tones in syl.items():
    for t, c in tones.items():
        dst = os.path.join(out, f'{s}{t}.mp3')
        if os.path.exists(dst): continue
        a = tts.generate(c + '。', sid=0, speed=0.8)
        to_mp3(tidy(np.array(a.samples, np.float32), a.sample_rate), a.sample_rate, dst, kbps=64); n += 1
json.dump(syl, open(os.path.join(root, 'pinyin-table.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('made', n)
