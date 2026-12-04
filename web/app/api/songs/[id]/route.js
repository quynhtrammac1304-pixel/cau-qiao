import { json, limited } from '../../../../lib/util.js';
import { db } from '../../../../lib/supabase.js';

export const dynamic = 'force-dynamic';

export async function GET(req, { params }) {
  const d = db(); if (!d) return json({ error: 'library_off' }, 503);
  const { id } = await params;
  const { data, error } = await d.from('songs').select('*').eq('id', id).single();
  if (error) return json({ error: error.message }, 404);
  d.rpc('song_played', { song_id: id }).then(() => {}, () => {});
  return json({ song: data });
}

/* Chỉnh mốc thời gian / đoạn bắt đầu cho mọi người cùng dùng */
export async function PATCH(req, { params }) {
  const d = db(); if (!d) return json({ error: 'library_off' }, 503);
  if (limited(req, 20)) return json({ error: 'rate_limited' }, 429);
  const { id } = await params;
  const b = await req.json().catch(() => ({}));
  const patch = {};
  if (Number.isFinite(b.start_sec)) patch.start_sec = Math.max(0, b.start_sec);
  if (Number.isFinite(b.offset_ms)) patch.offset_ms = Math.round(b.offset_ms);
  if (!Object.keys(patch).length) return json({ error: 'bad_request' }, 400);
  const { error } = await d.from('songs').update(patch).eq('id', id);
  if (error) return json({ error: error.message }, 500);
  return json({ ok: true });
}
