/* In ra JSON các đề thi trong public/exams/*.js (dùng cho gen-exam-audio.py) */
const fs = require('fs'), path = require('path'), vm = require('vm'); const w = {}; const d = path.join(__dirname, '..', 'public', 'exams');
for (const f of fs.readdirSync(d).filter(f => f.endsWith('.js'))) vm.runInNewContext(fs.readFileSync(path.join(d, f), 'utf8'), { window: w });
process.stdout.write(JSON.stringify(w.EXAMS));
