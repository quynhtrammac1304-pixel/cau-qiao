"""Hậu kỳ chung cho giọng đọc tạo sẵn (cả tiếng Trung và tiếng Việt).
Nguyên tắc theo chuẩn đọc phát thanh: đầu chữ gọn (không cắt mất phụ âm đầu), bụng chữ đầy (âm lượng đều),
đuôi chữ không bị nuốt (giữ phần ngân cuối, fade ra từ từ), giọng ấm và rõ (EQ nhẹ), âm lượng đồng đều giữa các file."""
import subprocess
import numpy as np

# lọc ù thấp, ấm nhẹ ở 200 Hz, tăng độ rõ ở 3 kHz, nén nhẹ cho đều tiếng, chặn đỉnh
# Bản trước có EQ + nén; thử bằng máy nhận dạng giọng nói (60 từ ngắn) thấy làm từ đơn kém rõ hơn (30/60 so với 34/60),
# nên chỉ giữ lọc ù tần thấp và chặn đỉnh.
FX = 'highpass=f=60,alimiter=limit=0.95'


def tidy(y, sr, lead=0.06, tail=0.22):
    """Cắt khoảng lặng hai đầu nhưng chừa đệm để không mất phụ âm đầu / âm cuối, rồi chuẩn hóa RMS."""
    y = np.asarray(y, dtype=np.float32)
    if not len(y):
        return y
    env = np.convolve(np.abs(y), np.ones(256) / 256, mode='same')
    thr = max(0.004, env.max() * 0.03)
    nz = np.where(env > thr)[0]
    if len(nz):
        a = max(0, nz[0] - int(lead * sr))
        b = min(len(y), nz[-1] + int(tail * sr))
        y = y[a:b]
    fi, fo = int(0.012 * sr), int(0.06 * sr)
    if len(y) > fi + fo:
        y[:fi] *= np.linspace(0, 1, fi)
        y[-fo:] *= np.linspace(1, 0, fo)
    rms = np.sqrt(np.mean(y ** 2)) or 1e-6
    y = y * (10 ** (-16 / 20) / rms)
    peak = np.abs(y).max()
    if peak > 0.95:
        y = y * (0.95 / peak)
    pad = np.zeros(int(0.05 * sr), np.float32)
    return np.concatenate([pad, y, pad])


def to_mp3(y, sr, dst, kbps=64, tempo=1.0):
    """tempo < 1: kéo dài bằng rubberband (giữ nguyên cao độ và âm sắc) — dùng cho từ đơn mà mô hình đọc quá nhanh."""
    pcm = (np.clip(y, -1, 1) * 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-',
                    '-af', (f'rubberband=tempo={tempo}:transients=smooth:pitchq=quality:formant=preserved:window=long,' if abs(tempo - 1) > 1e-3 else '') + FX, '-ac', '1', '-b:a', f'{kbps}k', dst], input=pcm, check=True)
