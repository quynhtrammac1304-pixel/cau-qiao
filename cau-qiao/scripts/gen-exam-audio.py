"""Âm thanh bài nghe cho đề thi thử: giọng nữ (sid 5), giọng nam (sid 59), người dẫn/câu hỏi (sid 7) — Kokoro v1.1-zh.
Chạy: node scripts/exam-dump.cjs > /tmp/exams.json && python3 -I scripts/gen-exam-audio.py /tmp/exams.json <thư mục model>
Ra: public/tts/exam/<đề>/<phần>-<câu>.mp3 và <phần>-intro.mp3"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, sherpa_onnx
from tts_post import tidy, to_mp3
ex = json.load(open(sys.argv[1], encoding='utf-8')); d = sys.argv[2].rstrip('/') + '/'
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'tts', 'exam')
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
    model=d + 'model.onnx', voices=d + 'voices.bin', tokens=d + 'tokens.txt', lexicon=d + 'lexicon-us-en.txt,' + d + 'lexicon-zh.txt',
    data_dir=d + 'espeak-ng-data', dict_dir=d + 'dict'), num_threads=2), rule_fsts=d + 'date-zh.fst,' + d + 'phone-zh.fst,' + d + 'number-zh.fst'))
VOICE = {'女': 5, '男': 59, '': 7, 'Q': 7}
NUM = '零一二三四五六七八九十'
def cn(n): return NUM[n] if n <= 10 else ('十' + NUM[n - 10] if n < 20 else NUM[n // 10] + '十' + (NUM[n % 10] if n % 10 else ''))
SR = 24000
def say(text, who, speed):
    t = text.strip()
    if t[-1:] not in '。！？…': t += '。'
    a = tts.generate(t, sid=VOICE.get(who, 7), speed=speed)
    return tidy(np.array(a.samples, np.float32), a.sample_rate)
def sil(s): return np.zeros(int(SR * s), np.float32)
LEVEL = {'hsk1': '一', 'hsk2': '二', 'hsk3': '三', 'hsk4': '四', 'hsk5': '五', 'hsk6': '六', 'hsk79': '七至九'}
for eid, E in ex.items():
    out = os.path.join(root, eid); os.makedirs(out, exist_ok=True)
    sp = 0.88 if eid in ('hsk1', 'hsk2') else 0.94
    L = next((s for s in E['sections'] if s['id'] == 'L'), None)
    if not L: continue
    n = sum(len(p['items']) for p in L['parts'])
    num = 1
    for pi, p in enumerate(L['parts']):
        intro = os.path.join(out, f'{pi}-intro.mp3')
        if not os.path.exists(intro):
            first = pi == 0
            txt = (f'大家好！欢迎参加 H S K {LEVEL.get(eid, "")}级考试。听力考试共{cn(n) if n <= 99 else n}题。请大家注意，听力考试现在开始。' if first else '') + \
                  f'{p["title"].split(" ")[0]}，一共{cn(len(p["items"]))}个题，' + ('每题听两次。' if p.get('twice') else '每题听一次。')
            to_mp3(say(txt, '', sp), SR, intro)
        for ii, it in enumerate(p['items']):
            dst = os.path.join(out, f'{pi}-{ii}.mp3')
            if os.path.exists(dst) or 'a' not in it: continue
            seg = []
            for who, line in it['a']:
                seg += [say(line, who, sp), sil(0.45)]
            # các câu hỏi dùng chung đoạn nghe này (câu sau không có trường a)
            qs = [(num + ii, it.get('q'))] if it.get('q') else []
            j = ii + 1
            while j < len(p['items']) and 'a' not in p['items'][j]:
                qs.append((num + j, p['items'][j].get('q'))); j += 1
            for qn, q in qs:
                if not q: continue
                lead = f'第{cn(qn)}题：' if len(qs) > 1 else '问：'
                seg += [sil(0.6), say(lead + q, 'Q', sp), sil(0.3)]
            to_mp3(np.concatenate(seg), SR, dst)
        num += len(p['items'])
    # tài liệu nghe trong phần Nói (HSK 7–9)
    for S in [s for s in E['sections'] if s['id'] == 'S']:
        for pi, p in enumerate(S['parts']):
            for ii, it in enumerate(p['items']):
                dst = os.path.join(out, f"S{pi}-{ii}.mp3")
                if 'a' not in it or os.path.exists(dst): continue
                seg = []
                for who, line in it['a']: seg += [say(line, who, sp), sil(0.45)]
                to_mp3(np.concatenate(seg), SR, dst)
    print(eid, 'ok', flush=True)
