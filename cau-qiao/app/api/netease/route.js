import { json, limited } from '../../../lib/util.js';
import { neteaseSearch, neteaseLyric } from '../../../lib/netease.js';
export const dynamic = 'force-dynamic';
/* GET /api/netease?q=tên bài → danh sách bài · GET /api/netease?id=123 → lời LRC */
export async function GET(req) {
  if (limited(req, 60)) return json({ error: 'rate_limited' }, 429);
  const u = new URL(req.url), id = u.searchParams.get('id'), q = u.searchParams.get('q');
  if (u.searchParams.get('debug')) {
    const urls = ['https://music.163.com/api/search/get/web?type=1&limit=3&s=', 'https://music.163.com/api/cloudsearch/pc?type=1&limit=3&s=', 'https://music.163.com/api/search/pc?type=1&limit=3&s=', 'https://interface.music.163.com/api/search/get?type=1&limit=3&s='];
    const out = [];
    for (const x of urls) { try { const r = await fetch(x + encodeURIComponent(q || '晴天'), { headers: { referer: 'https://music.163.com/', 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126', cookie: 'os=pc; appver=2.9.7' }, signal: AbortSignal.timeout(8000) }); out.push([x, r.status, (await r.text()).slice(0, 300)]); } catch (e) { out.push([x, String(e)]); } }
    return json(out);
  }
  try {
    if (id) return json(await neteaseLyric(id));
    return json({ songs: await neteaseSearch(q || '') });
  } catch (e) { return json({ error: String(e.message || e) }, 502); }
}
