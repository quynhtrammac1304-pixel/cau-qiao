import { getJSON } from './util.js';

/* LRCLIB: kho lời bài hát mở, có lời kèm mốc thời gian (synced). https://lrclib.net */
export async function searchLyrics({ q, title, artist }) {
  const p = new URLSearchParams();
  if (title) { p.set('track_name', title); if (artist) p.set('artist_name', artist); } else p.set('q', q || '');
  const list = await getJSON('https://lrclib.net/api/search?' + p);
  return list
    .filter(x => x.syncedLyrics || x.plainLyrics)
    .slice(0, 8)
    .map(x => ({ id: x.id, title: x.trackName, artist: x.artistName, duration: x.duration, synced: x.syncedLyrics || null, plain: x.plainLyrics || null }));
}

/* Bỏ phần thừa trong tên video để tìm lời: [MV], (Official), 动态歌词, 歌词版… */
export function cleanTitle(t = '') {
  return t
    .replace(/[\[【(（][^\]】)）]*(mv|official|lyric|歌词|动态|完整版|官方|live|高音质|4k|hd|cover|抖音)[^\]】)）]*[\]】)）]/gi, '')
    .replace(/(official (music )?video|lyrics?|動態歌詞|动态歌词|歌词版|完整版|抖音|#\S+)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/* "Ca sĩ - Tên bài" hoặc "Tên bài - Ca sĩ" → thử cả hai */
export function splitArtist(t) {
  const m = t.split(/\s[-–—|]\s|《|》/).map(s => s.trim()).filter(Boolean);
  return m.length >= 2 ? [{ artist: m[0], title: m[1] }, { artist: m[1], title: m[0] }] : [];
}
