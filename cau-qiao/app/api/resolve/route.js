import { json, limited, getJSON } from '../../../lib/util.js';
import { youtubeId, searchVideos } from '../../../lib/youtube.js';
import { searchLyrics, cleanTitle, splitArtist, titleCandidates } from '../../../lib/lyrics.js';

export const dynamic = 'force-dynamic';

/* Nhận một link (YouTube, TikTok, Spotify, trang nhạc khác) hoặc một đoạn lời / tên bài.
   Trả về: thông tin nguồn, các video YouTube để phát, và các bản lời tìm được. Người dùng chọn lại nếu máy đoán sai. */
export async function POST(req) {
  if (limited(req, 30)) return json({ error: 'rate_limited' }, 429);
  const { input = '' } = await req.json().catch(() => ({}));
  const raw = String(input).trim().slice(0, 600);
  if (!raw) return json({ error: 'bad_request' }, 400);
  const isUrl = /^https?:\/\//i.test(raw);
  let source = { kind: isUrl ? 'link' : 'text', url: isUrl ? raw : null, platform: null, title: null, author: null, videoId: null };

  try {
    if (isUrl) {
      const host = new URL(raw).hostname.replace(/^www\./, '');
      const yid = youtubeId(raw);
      if (yid) {
        source.platform = 'youtube'; source.videoId = yid;
        const o = await getJSON('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + yid));
        source.title = o.title; source.author = o.author_name;
      } else if (/tiktok\.com$/.test(host)) {
        source.platform = 'tiktok';
        const o = await getJSON('https://www.tiktok.com/oembed?url=' + encodeURIComponent(raw));
        source.title = o.title; source.author = o.author_name;
      } else if (/spotify\.com$/.test(host)) {
        source.platform = 'spotify';
        const o = await getJSON('https://open.spotify.com/oembed?url=' + encodeURIComponent(raw));
        source.title = o.title;
      } else {
        source.platform = host;
        const r = await fetch(raw, { headers: { 'user-agent': 'Mozilla/5.0 CauQiao/1.0' }, signal: AbortSignal.timeout(8000) });
        const html = (await r.text()).slice(0, 200_000);
        source.title = (html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)/i) || html.match(/<title>([^<]+)/i) || [])[1] || null;
      }
    }
  } catch (e) { source.error = String(e); }

  const query = cleanTitle(source.title || raw);
  const [videos, lyrics] = await Promise.all([
    source.videoId ? Promise.resolve([]) : searchVideos(query + (source.kind === 'text' ? ' 歌词' : '')).catch(() => []),
    findLyrics(query, source).catch(() => []),
  ]);
  if (source.videoId) videos.unshift({ videoId: source.videoId, title: source.title, channel: source.author });
  return json({ source, query, videos, lyrics });
}

async function findLyrics(query, source) {
  const tries = [];
  if (source.title) {
    const { titles, artists } = titleCandidates(source.title, source.author || '');
    for (const ti of titles.slice(0, 3)) {
      for (const a of artists.slice(0, 2)) tries.push(searchLyrics({ title: ti, artist: a }));
      tries.push(searchLyrics({ q: [ti, artists[0] || ''].join(' ').trim() }));
    }
  }
  for (const g of splitArtist(query)) tries.push(searchLyrics(g));
  tries.push(searchLyrics({ q: query }));
  if (source.author) tries.push(searchLyrics({ q: `${query} ${source.author}` }));
  const all = (await Promise.allSettled(tries)).flatMap(r => r.status === 'fulfilled' ? r.value : []);
  const seen = new Set();
  return all.filter(x => !seen.has(x.id) && seen.add(x.id)).sort((a, b) => (b.synced ? 1 : 0) - (a.synced ? 1 : 0)).slice(0, 8);
}
