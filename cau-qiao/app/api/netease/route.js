import { json, limited } from '../../../lib/util.js';
import { neteaseSearch, neteaseLyric } from '../../../lib/netease.js';
export const dynamic = 'force-dynamic';
/* GET /api/netease?q=tên bài → danh sách bài · GET /api/netease?id=123 → lời LRC */
export async function GET(req) {
  if (limited(req, 60)) return json({ error: 'rate_limited' }, 429);
  const u = new URL(req.url), id = u.searchParams.get('id'), q = u.searchParams.get('q');
  try {
    if (id) return json(await neteaseLyric(id));
    return json({ songs: await neteaseSearch(q || '') });
  } catch (e) { return json({ error: String(e.message || e) }, 502); }
}
