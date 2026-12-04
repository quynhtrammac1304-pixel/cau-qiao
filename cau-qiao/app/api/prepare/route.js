import * as OpenCC from 'opencc-js';
import { json, limited } from '../../../lib/util.js';
import { zhVi } from '../../../lib/dict.js';
import { translateMany } from '../../../lib/translate.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const toSimplified = OpenCC.Converter({ from: 'tw', to: 'cn' });

/* Lời bài hát → chữ giản thể, tách cụm từ, nghĩa từng cụm (từ điển HSK trước, máy dịch sau) và dịch cả câu. */
export async function POST(req) {
  if (limited(req, 20)) return json({ error: 'rate_limited' }, 429);
  const { lines = [], to = 'vi' } = await req.json().catch(() => ({}));
  const L = lines.slice(0, 150).map(l => ({ t: typeof l.t === 'number' ? l.t : null, a: toSimplified(String(l.a || '').slice(0, 200)) }));
  const seg = new Intl.Segmenter('zh', { granularity: 'word' });
  const tokens = L.map(l => [...seg.segment(l.a)].filter(s => s.isWordLike).map(s => s.segment));
  const dict = to === 'vi' ? zhVi() : new Map();
  const meaning = {};
  const unknown = [];
  for (const w of new Set(tokens.flat())) {
    if (dict.has(w)) meaning[w] = dict.get(w).split(/[;,]/)[0].trim();
    else if (/[一-鿿]/.test(w)) unknown.push(w);
  }
  const uniqLines = [...new Set(L.map(l => l.a).filter(Boolean))];
  const [lineTr, wordTr] = await Promise.all([translateMany(uniqLines, 'zh-CN', to), translateMany(unknown.slice(0, 80), 'zh-CN', to)]);
  const lineMap = new Map(uniqLines.map((a, i) => [a, lineTr[i]]));
  unknown.slice(0, 80).forEach((w, i) => { if (wordTr[i]) meaning[w] = wordTr[i].replace(/[.。]$/, ''); });
  return json({
    lines: L.map((l, i) => ({ t: l.t, a: tokens[i].map(w => meaning[w] ? `${w}=${meaning[w].replace(/[=/]/g, ' ')}` : w).join(' / '), b: lineMap.get(l.a) || '' })),
  });
}
