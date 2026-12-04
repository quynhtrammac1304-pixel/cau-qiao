import { getJSON } from './util.js';

export function youtubeId(url) {
  try {
    const u = new URL(url);
    if (u.hostname === 'youtu.be') return u.pathname.slice(1, 12);
    if (/youtube\.com$/.test(u.hostname.replace(/^www\.|^m\.|^music\./, ''))) {
      if (u.searchParams.get('v')) return u.searchParams.get('v');
      const m = u.pathname.match(/\/(shorts|embed|live)\/([\w-]{11})/); if (m) return m[2];
    }
  } catch {}
  return null;
}

export async function searchVideos(q, max = 6) {
  if (!process.env.YOUTUBE_API_KEY) return [];
  const p = new URLSearchParams({ part: 'snippet', type: 'video', videoEmbeddable: 'true', maxResults: String(max), q, key: process.env.YOUTUBE_API_KEY });
  const r = await getJSON('https://www.googleapis.com/youtube/v3/search?' + p);
  return (r.items || []).map(i => ({ videoId: i.id.videoId, title: decode(i.snippet.title), channel: i.snippet.channelTitle, thumb: i.snippet.thumbnails?.medium?.url }));
}

const decode = s => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
