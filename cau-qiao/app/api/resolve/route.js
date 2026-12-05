import { json, limited, getJSON } from '../../../lib/util.js';
import { youtubeId, searchVideos } from '../../../lib/youtube.js';
import { searchLyrics, cleanTitle, splitArtist, titleCandidates } from '../../../lib/lyrics.js';
import { neteaseSearch } from '../../../lib/netease.js';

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
  const tc = source.title ? titleCandidates(source.title, source.author || '') : { titles: [], artists: [] };
  const neQ = tc.titles[0] ? [tc.titles[0], tc.artists[0] || ''].join(' ').trim() : query.slice(0, 60);
  const [videos, lyrics, netease] = await Promise.all([
    searchVideos(query + (source.kind === 'text' || source.videoId ? ' 歌词' : '')).catch(() => []),
    findLyrics(query, source).catch(() => []),
    neteaseSearch(neQ).then(l => l.length ? l : neteaseSearch(query.slice(0, 60))).catch(() => []),
  ]);
  if (source.videoId) { for (let i = videos.length - 1; i >= 0; i--) if (videos[i].videoId === source.videoId) videos.splice(i, 1); videos.unshift({ videoId: source.videoId, title: source.title, channel: source.author }); }
  return json({ source, query, videos, lyrics, netease: netease.sort((a, b) => (a.vip ? 1 : 0) - (b.vip ? 1 : 0)) });
}

async function findLyrics(query, source) {
  const tries = [];
  if (source.title) {
    const { titles, artists } = titleCandidates(source.title, source.author || '');
    for (const ti of titles.slice(0, 4)) {
      tries.push(searchLyrics({ q: ti }));
      for (const a of artists.slice(0, 2)) tries.push(searchLyrics({ title: ti, artist: a }));
      tries.push(searchLyrics({ q: [ti, artists[0] || ''].join(' ').trim() }));
    }
  }
  for (const g of splitArtist(query)) tries.push(searchLyrics(g));
  tries.push(searchLyrics({ q: query }));
  if (source.author) tries.push(searchLyrics({ q: `${query} ${source.author}` }));
  const all = (await Promise.allSettled(tries)).flatMap(r => r.status === 'fulfilled' ? r.value : []);
  const seen = new Set();
    const src = (source.title || query || '').toLowerCase();
  const core = s => String(s || '').replace(/[(（\[].*$/, '').trim().toLowerCase();
  const score = x => (x.synced ? 2 : 0) + (core(x.title) && src.includes(core(x.title)) ? 3 : 0)
    + ((x.artist || '').split(/[\/&,、]|\s+/).some(a => a.length > 1 && src.includes(a.toLowerCase())) ? 2 : 0)
    - (/伴奏|instrumental|无rap|dj|remix|live|翻唱|cover|制作人/i.test(x.title + ' ' + x.artist) && !/伴奏|dj|remix|live|翻唱|cover/i.test(src) ? 4 : 0);
  return all.filter(x => !seen.has(x.id) && seen.add(x.id)).sort((a, b) => score(b) - score(a)).slice(0, 8);
}
