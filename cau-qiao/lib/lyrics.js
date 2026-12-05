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

/* Tên bài thường nằm trong ngoặc: 周杰倫 Jay Chou【晴天 Sunny Day】Official MV → "晴天" + ca sĩ "周杰倫" */
const NOISE = /(official|music|video|mv|lyrics?|歌词|歌詞|动态|動態|完整版|官方|高音质|高音質|4k|hd|live|cover|抖音|版)/gi;
export function titleCandidates(t = '', author = '') {
  const out = new Set();
  const cjk = s => (s.match(/[\u3400-\u9fff][\u3400-\u9fff·\s]*/g) || []).map(x => x.trim()).sort((a, b) => b.length - a.length)[0] || '';
  for (const m of t.matchAll(/[【《「『\[(（]([^】》」』\])）]+)[】》」』\])）]/g)) {
    const inner = m[1].replace(NOISE, ' ').trim();
    if (inner) { out.add(cjk(inner) || inner.replace(/\s{2,}/g, ' ')); }
  }
  /* Tiêu đề kiểu "Tên tiếng Việt ♪ 伯虎说 • 伯爵 Johnny ft.唐伯虎 Annie": tách theo dấu phân cách, giữ các cụm chữ Hán */
  for (const part of t.split(/[•·|♪~～\/\-–—【】《》「」『』\[\]()（）]|\bft\.?|\bfeat\.?/i)) {
    const h = cjk(part.replace(NOISE, ' '));
    if (h && h.length >= 2) out.add(h);
  }
  const c = cleanTitle(t);
  if (c && /[\u3400-\u9fff]/.test(c) && c.length <= 30) out.add(c);
  const artists = new Set();
  const pre = t.split(/[【《「『\[(（\-–—|]/)[0].trim();
  if (pre && /[【《「『\[]/.test(t)) { artists.add(cjk(pre) || pre); }
  if (author) { const a = author.replace(/official|channel|官方|頻道|频道|vevo|music/gi, '').trim(); if (a) artists.add(cjk(a) || a); }
  return { titles: [...out].filter(x => x && !artists.has(x)), artists: [...artists] };
}
