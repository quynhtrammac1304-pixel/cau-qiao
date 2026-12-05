/* Gom mọi câu/từ tiếng Việt mà web đọc lên, để tạo sẵn file âm thanh (scripts/gen-vi-audio.py).
   Chạy: node scripts/vi-texts.cjs > /tmp/vi-texts.json */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const pub = path.join(__dirname, '..', 'public'), w = {};
for (const f of ['data.js', 'content.js', 'passages-more.js', 'lessons-vi.js', 'adv-zh.js', 'adv-vi.js']) { const p = path.join(pub, f); if (fs.existsSync(p)) vm.runInNewContext(fs.readFileSync(p, 'utf8'), { window: w }); }
const norm = s => String(s || '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').replace(/^[\s.,!?…;:"“”'()\-–—]+|[\s.,!?…;:"“”'()\-–—]+$/g, '');
const key = s => crypto.createHash('sha1').update(norm(s)).digest('hex').slice(0, 10);
const texts = new Map(), add = s => { s = String(s || '').normalize('NFC').trim(); if (!s || !/[a-zà-ỹđ]/i.test(s) || /[㐀-鿿]/.test(s)) return; const k = key(s); if (!texts.has(k)) texts.set(k, s); };
for (const l of (w.VOCAB_RAW || '').trim().split('\n')) add(l.split('|')[2]);
for (const [, name, ex] of w.VI_ALPHA || []) { add(`${name}. ${ex}`); add(ex); add(name); }
for (const [, ex] of w.VI_CLUSTERS || []) add(ex);
for (const x of w.TONES_VI || []) add(x.ex[0]);
for (const x of w.SENTENCES || []) add(x[2]);
for (const d of w.DIALOGUES || []) for (const l of d.lines) add(l[3]);
for (const d of w.DIALOGUES_MORE || []) for (const l of d.lines) add(l[2]);
for (const p of w.PHRASES || []) add(p[1]);
for (const p of w.PASSAGES || []) for (const s of p.s) add(s[1]);
for (const e of w.ERRORS || []) if (e.t === 'vi') add(e.fix);
for (const L of w.LESSONS_VI || []) { (L.words || []).forEach(add); (L.phrases || []).forEach(p => add(p[0])); (L.grammar || []).forEach(g => (g.ex || []).forEach(e => add(e[0]))); (L.read || []).forEach(add); }
for (const p of w.ADV_ZH || []) { add(p.title); for (const x of p.s) add(x[1]); }
for (const p of w.ADV_VI || []) { add(p.title); for (const x of p.s) add(x); }
/* từng âm tiết, để ghép đọc những câu chưa có file riêng */
const syl = new Set();
for (const s of texts.values()) for (const x of s.toLowerCase().split(/[^a-zà-ỹđ]+/)) if (x) syl.add(x);
for (const x of syl) add(x);
process.stdout.write(JSON.stringify([...texts].map(([k, s]) => ({ k, s }))));
