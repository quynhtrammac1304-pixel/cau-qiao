import { json, limited } from '../../../lib/util.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* Tách lời thành cụm từ (Intl.Segmenter) và dịch câu + cụm sang ngôn ngữ người học (Azure Translator). */
export async function POST(req) {
  if (limited(req, 20)) return json({ error: 'rate_limited' }, 429);
  const { lines = [], from = 'zh-Hans', to = 'vi' } = await req.json().catch(() => ({}));
  const L = lines.slice(0, 120).map(l => ({ t: typeof l.t === 'number' ? l.t : null, a: String(l.a || '').slice(0, 200) }));
  const seg = new Intl.Segmenter(from.startsWith('zh') ? 'zh' : 'vi', { granularity: 'word' });
  const tokens = L.map(l => [...seg.segment(l.a)].filter(s => s.isWordLike).map(s => s.segment));
  const uniq = [...new Set(tokens.flat())];
  let lineTr = [], wordTr = {};
  if (process.env.AZURE_TRANSLATOR_KEY) {
    try {
      lineTr = await translate(L.map(l => l.a), from, to);
      const w = await translate(uniq, from, to);
      uniq.forEach((u, i) => wordTr[u] = w[i]);
    } catch {}
  }
  return json({ lines: L.map((l, i) => ({ t: l.t, a: tokens[i].map(w => wordTr[w] ? `${w}=${wordTr[w]}` : w).join(' / '), b: lineTr[i] || '' })) });
}

async function translate(texts, from, to) {
  const out = [];
  for (let i = 0; i < texts.length; i += 90) {
    const chunk = texts.slice(i, i + 90);
    const r = await fetch(`https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from=${from}&to=${to}`, {
      method: 'POST',
      headers: { 'Ocp-Apim-Subscription-Key': process.env.AZURE_TRANSLATOR_KEY, 'Ocp-Apim-Subscription-Region': process.env.AZURE_TRANSLATOR_REGION || 'southeastasia', 'content-type': 'application/json' },
      body: JSON.stringify(chunk.map(Text => ({ Text }))),
      signal: AbortSignal.timeout(15_000),
    });
    if (!r.ok) throw new Error('translator ' + r.status);
    (await r.json()).forEach(x => out.push(x.translations?.[0]?.text || ''));
  }
  return out;
}
