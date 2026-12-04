/* Dịch miễn phí qua MyMemory (không cần khóa). Đặt MYMEMORY_EMAIL để được hạn mức cao hơn.
   Nếu có AZURE_TRANSLATOR_KEY thì dùng Azure (chất lượng tốt hơn). */
const cache = new Map();

export async function translateMany(texts, from = 'zh-CN', to = 'vi') {
  const out = new Array(texts.length).fill('');
  const todo = [];
  texts.forEach((t, i) => { const k = `${from}|${to}|${t}`; if (!t) return; if (cache.has(k)) out[i] = cache.get(k); else todo.push(i); });
  if (!todo.length) return out;
  if (process.env.AZURE_TRANSLATOR_KEY) {
    try {
      const r = await fetch(`https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from=${from.startsWith('zh') ? 'zh-Hans' : from}&to=${to}`, {
        method: 'POST', signal: AbortSignal.timeout(15000),
        headers: { 'Ocp-Apim-Subscription-Key': process.env.AZURE_TRANSLATOR_KEY, 'Ocp-Apim-Subscription-Region': process.env.AZURE_TRANSLATOR_REGION || 'southeastasia', 'content-type': 'application/json' },
        body: JSON.stringify(todo.map(i => ({ Text: texts[i] }))),
      });
      if (r.ok) { (await r.json()).forEach((x, j) => { const v = x.translations?.[0]?.text || ''; out[todo[j]] = v; cache.set(`${from}|${to}|${texts[todo[j]]}`, v); }); return out; }
    } catch {}
  }
  /* MyMemory: one request per text, five at a time */
  let k = 0;
  const worker = async () => {
    while (k < todo.length) {
      const i = todo[k++];
      try {
        const p = new URLSearchParams({ q: texts[i].slice(0, 450), langpair: `${from}|${to}` });
        if (process.env.MYMEMORY_EMAIL) p.set('de', process.env.MYMEMORY_EMAIL);
        const r = await fetch('https://api.mymemory.translated.net/get?' + p, { signal: AbortSignal.timeout(8000) });
        const j = await r.json();
        const v = j?.responseStatus == 200 ? String(j.responseData?.translatedText || '') : '';
        if (v && !/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(v)) { out[i] = v; cache.set(`${from}|${to}|${texts[i]}`, v); }
      } catch {}
    }
  };
  await Promise.all(Array.from({ length: 5 }, worker));
  if (cache.size > 20000) cache.clear();
  return out;
}
