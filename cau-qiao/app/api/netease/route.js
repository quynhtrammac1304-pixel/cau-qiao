import { json, limited } from '../../../lib/util.js';
import { neteaseSearch, neteaseLyric } from '../../../lib/netease.js';
export const dynamic = 'force-dynamic';
/* GET /api/netease?q=tên bài → danh sách bài · GET /api/netease?id=123 → lời LRC */
export async function GET(req) {
  if (limited(req, 60)) return json({ error: 'rate_limited' }, 429);
  const u = new URL(req.url), id = u.searchParams.get('id'), q = u.searchParams.get('q');
  if (u.searchParams.get('probe')) {
    const pid = u.searchParams.get('probe'), H = { referer: 'https://music.163.com/', 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126', cookie: 'os=pc' }, out = {};
    try { const r = await fetch(`https://music.163.com/song/media/outer/url?id=${pid}.mp3`, { headers: H, redirect: 'manual' }); out.outer = [r.status, r.headers.get('location')]; } catch (e) { out.outer = String(e); }
    try { const r = await fetch(`https://music.163.com/api/song/enhance/player/url?ids=[${pid}]&br=128000`, { headers: H }); out.api = (await r.text()).slice(0, 400); } catch (e) { out.api = String(e); }
    return json(out);
  }
  try {
    if (id) return json(await neteaseLyric(id));
    return json({ songs: await neteaseSearch(q || '') });
  } catch (e) { return json({ error: String(e.message || e) }, 502); }
}
