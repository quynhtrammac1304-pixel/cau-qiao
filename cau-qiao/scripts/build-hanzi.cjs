/* Tạo lại public/hanzi-data.js và public/radicals.js cho mọi chữ Hán xuất hiện trong nội dung.
   Chạy: npm i -D hanzi-writer-data && node scripts/build-hanzi.cjs path/to/makemeahanzi/dictionary.txt */
const fs = require('fs'), path = require('path');
const pub = path.join(__dirname, '..', 'public');
global.window = {};
for (const f of ['data.js', 'content.js', 'lessons.js']) require(path.join(pub, f));
const W = window;
const text = JSON.stringify([W.VOCAB_RAW, W.SENTENCES, W.DIALOGUES, W.DIALOGUES_MORE, W.PASSAGES, W.PHRASES, W.LESSONS_ZH, W.SAMPLE_SONG, W.ERRORS, W.FALSE_FRIENDS, W.SLANG]);
const chars = [...new Set([...text].filter(c => /[一-鿿]/.test(c)))];
const dataDir = path.dirname(require.resolve('hanzi-writer-data/package.json'));
const strokes = {};
for (const c of chars) { const p = path.join(dataDir, c + '.json'); if (fs.existsSync(p)) strokes[c] = JSON.parse(fs.readFileSync(p, 'utf8')); }
fs.writeFileSync(path.join(pub, 'hanzi-data.js'), 'window.HANZI_DATA=' + JSON.stringify(strokes) + ';');
const dict = {};
for (const l of fs.readFileSync(process.argv[2], 'utf8').split('\n')) { if (l) { const o = JSON.parse(l); dict[o.character] = o; } }
const names = JSON.parse(fs.readFileSync(path.join(__dirname, 'radical-names.json'), 'utf8'));
const info = {}; const missing = new Set();
for (const c of chars) { const o = dict[c]; if (!o) continue; info[c] = [o.radical, o.decomposition, o.etymology?.hint || '', o.definition || '']; if (!names[o.radical]) missing.add(o.radical); }
fs.writeFileSync(path.join(pub, 'radicals.js'), '/* Bộ thủ: dữ liệu ký tự từ Make Me a Hanzi (Arphic Public License); tên bộ tiếng Việt do Cầu · 桥 biên soạn */\nwindow.RADICAL_NAMES=' + JSON.stringify(names) + ';\nwindow.CHAR_INFO=' + JSON.stringify(info) + ';\n');
console.log(chars.length, 'chars;', Object.keys(strokes).length, 'with strokes; radicals without a Vietnamese name:', [...missing].join(' ') || 'none');
