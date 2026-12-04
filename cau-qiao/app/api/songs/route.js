import { json, limited } from '../../../lib/util.js';
import { db } from '../../../lib/supabase.js';

export const dynamic = 'force-dynamic';

/* Kho bài hát chung: ai thêm bài thì người sau tìm thấy, không cần tải file. */
export async function GET(req) {
  const d = db(); if (!d) return json({ songs: [], off: true });
  const q = new URL(req.url).searchParams.get('q')?.trim().slice(0, 80);
  let query = d.from('songs').select('id,title,artist,platform,video_id,source_url,start_sec,offset_ms,lang,plays,created_at').order('plays', { ascending: false }).limit(40);
  if (q) query = query.or(`title.ilike.%${q.replace(/[%,()]/g, ' ')}%,artist.ilike.%${q.replace(/[%,()]/g, ' ')}%,search_text.ilike.%${q.replace(/[%,()]/g, ' ')}%`);
  const { data, error } = await query;
  if (error) return json({ error: error.message }, 500);
  return json({ songs: data });
}

export async function POST(req) {
  const d = db(); if (!d) return json({ error: 'library_off' }, 503);
  if (limited(req, 10)) return json({ error: 'rate_limited' }, 429);
  const b = await req.json().catch(() => null);
  if (!b || !b.title || !Array.isArray(b.lines) || !b.lines.length) return json({ error: 'bad_request' }, 400);
  const lines = b.lines.slice(0, 200).map(l => ({ t: typeof l.t === 'number' ? Math.round(l.t * 100) / 100 : null, a: String(l.a || '').slice(0, 400), b: String(l.b || '').slice(0, 400) }));
  const row = {
    title: String(b.title).slice(0, 120), artist: String(b.artist || '').slice(0, 120),
    platform: String(b.platform || '').slice(0, 30), video_id: /^[\w-]{11}$/.test(b.video_id || '') ? b.video_id : null,
    source_url: /^https:\/\//.test(b.source_url || '') ? String(b.source_url).slice(0, 500) : null,
    start_sec: Math.max(0, Number(b.start_sec) || 0), offset_ms: Math.round(Number(b.offset_ms) || 0),
    lang: b.lang === 'vi' ? 'vi' : 'zh', lines,
    search_text: lines.map(l => l.a.replace(/=[^/]*/g, '')).join(' ').slice(0, 4000),
  };
  const { data, error } = await d.from('songs').insert(row).select('id').single();
  if (error) return json({ error: error.message }, 500);
  return json({ id: data.id });
}
