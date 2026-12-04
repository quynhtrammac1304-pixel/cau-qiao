import { json, limited } from '../../../lib/util.js';
import { searchLyrics } from '../../../lib/lyrics.js';

export const dynamic = 'force-dynamic';
export async function GET(req) {
  if (limited(req)) return json({ error: 'rate_limited' }, 429);
  const u = new URL(req.url);
  const q = u.searchParams.get('q'), title = u.searchParams.get('title'), artist = u.searchParams.get('artist');
  if (!q && !title) return json({ error: 'bad_request' }, 400);
  try { return json({ lyrics: await searchLyrics({ q, title, artist }) }); }
  catch (e) { return json({ error: 'lyrics_failed', detail: String(e) }, 502); }
}
