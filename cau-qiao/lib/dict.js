import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

/* Từ điển Trung → Việt lấy từ chính dữ liệu của web: 1000 từ HSK 3.0 (hsk3.js) và bộ từ sơ cấp (data.js). */
let dict = null;
export function zhVi() {
  if (dict) return dict;
  dict = new Map();
  const pub = path.join(process.cwd(), 'public');
  const win = {};
  for (const f of ['data.js', 'hsk3.js']) {
    try { vm.runInNewContext(fs.readFileSync(path.join(pub, f), 'utf8'), { window: win }); } catch {}
  }
  for (const lv of Object.values(win.HSK3_RAW || {})) {
    for (const l of lv.trim().split('\n')) { const [zh, , , vi] = l.split('|'); if (zh && vi && !dict.has(zh)) dict.set(zh, vi); }
  }
  for (const l of (win.VOCAB_RAW || '').trim().split('\n')) { const [zh, , vi] = l.split('|'); if (zh && vi && !dict.has(zh)) dict.set(zh, vi); }
  return dict;
}
