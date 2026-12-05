/* NetEase Cloud Music (网易云音乐): tìm bài, lấy lời có mốc thời gian. Nhạc phát thẳng từ trình duyệt người học
   (https://music.163.com/song/media/outer/url?id=…), dùng được ở Trung Quốc khi YouTube bị chặn. */
const H = { referer: 'https://music.163.com/', 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36', cookie: 'os=pc' };
const get = async url => { const r = await fetch(url, { headers: H, signal: AbortSignal.timeout(8000) }); if (!r.ok) throw new Error('netease ' + r.status); return r.json(); };
export async function neteaseSearch(q, limit = 8) {
  if (!q) return [];
  const j = await get('https://music.163.com/api/cloudsearch/pc?type=1&offset=0&limit=' + limit + '&s=' + encodeURIComponent(q));
  return (j.result?.songs || []).map(s => ({ id: s.id, title: s.name, artist: (s.ar || s.artists || []).map(a => a.name).join(' / '), duration: Math.round((s.dt || s.duration || 0) / 1000), vip: s.fee === 1 || s.fee === 4 }));
}
export async function neteaseLyric(id) {
  const j = await get(`https://music.163.com/api/song/lyric?id=${encodeURIComponent(id)}&lv=1&kv=1&tv=-1`);
  return { lrc: j.lrc?.lyric || '', tr: j.tlyric?.lyric || '' };
}
