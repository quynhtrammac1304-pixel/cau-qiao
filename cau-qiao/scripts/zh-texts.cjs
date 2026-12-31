/* Gom mọi chữ/câu tiếng Trung mà web đọc lên, để tạo sẵn âm thanh (scripts/gen-zh-audio.py).
   Chạy: node scripts/zh-texts.cjs > /tmp/zh-texts.json */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const pub = path.join(__dirname, '..', 'public'), w = {};
for (const f of ['data.js', 'content.js', 'passages-more.js', 'lessons.js', 'lessons-hsk4.js', 'lessons-hsk4b.js', 'stories.js', 'hsk3.js', 'hsk30.js', 'lessons-vi.js', 'adv-zh.js', 'adv-vi-zh.js', 'trans-data.js', 'texts-zh.js']) { const p = path.join(pub, f); if (fs.existsSync(p)) try { vm.runInNewContext(fs.readFileSync(p, 'utf8'), { window: w, console }); } catch (e) { console.error(f, e.message); } }
const norm = s => String(s || '').normalize('NFC').replace(/\s+/g, '').replace(/^[，。！？、：；,.!?:;"“”'（）()…\-–—]+|[，。！？、：；,.!?:;"“”'（）()…\-–—]+$/g, '');
const key = s => crypto.createHash('sha1').update(norm(s)).digest('hex').slice(0, 10);
const texts = new Map(), add = s => { s = String(s || '').trim(); if (!s || !/[㐀-鿿]/.test(s)) return; const k = key(s); if (!texts.has(k)) texts.set(k, s); };
const walk = (o, d = 0) => { if (d > 8 || o == null) return; if (o === w.ADV_VI_ZT) { Object.values(o).forEach(add); return; } if (o === w.TEXTS_ZH) { Object.values(o).forEach(T => { add(T.tt.map(x => x[0]).join('')); T.s.forEach(x => add(x[1].map(y => y[0]).join('').replace(/\u200b/g, ''))); }); return; } if (typeof o === 'string') { if (/[㐀-鿿]/.test(o) && !/[a-zà-ỹ]{2}/i.test(o) && o.length <= 120) add(o); return; } if (Array.isArray(o)) o.forEach(x => walk(x, d + 1)); else if (typeof o === 'object') Object.values(o).forEach(x => walk(x, d + 1)); };
for (const l of (w.VOCAB_RAW || '').trim().split('\n')) add(l.split('|')[0]);
for (const R of [w.HSK3_RAW, w.HSK30_ADD]) for (const txt of Object.values(R || {})) for (const l of txt.trim().split('\n')) l.split('|')[0].split('/').forEach(x => add(x.replace(/[（(].*?[)）]/g, '')));
for (const k of Object.keys(w)) if (!['VOCAB_RAW', 'HSK30_OFFICIAL', 'HSK3_RAW', 'HSK30_ADD'].includes(k)) walk(w[k]);
process.stdout.write(JSON.stringify([...texts].map(([k, s]) => ({ k, s }))));
