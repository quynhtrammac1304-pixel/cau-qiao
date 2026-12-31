/* Máy chủ TURN cho lớp học video. Khi hai bên ở hai mạng khác nhau (Trung Quốc ⇄ Việt Nam, mạng 4G),
   kết nối trực tiếp thường không đi được, cần TURN chuyển tiếp. Đặt biến môi trường trên Vercel:
   - Cloudflare Realtime TURN (miễn phí 1000 GB/tháng): CF_TURN_KEY_ID, CF_TURN_API_TOKEN
   - hoặc Metered: METERED_DOMAIN (vd. cauqiao.metered.live), METERED_API_KEY
   Không có biến nào thì trả danh sách rỗng, trình duyệt chỉ dùng STUN. */
export const dynamic = 'force-dynamic';
export const preferredRegion = 'sin1'; /* Singapore: gần Việt Nam nhất, để Metered chọn máy chủ chuyển tiếp gần người học */
const H = { 'cache-control': 'no-store' };
export async function GET() {
  let why = 'no-config';
  try {
    const { CF_TURN_KEY_ID: id, CF_TURN_API_TOKEN: tok } = process.env;
    /* chấp nhận cả khoá trơn lẫn nguyên đường link …/credentials?apiKey=… */
    let mk = (process.env.METERED_API_KEY || '').trim(), md = (process.env.METERED_DOMAIN || '').trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    const m = mk.match(/apiKey=([^&\s]+)/); if (m) { if (!md) md = (mk.match(/https?:\/\/([^/]+)/) || [])[1] || ''; mk = m[1]; }
    if (id && tok) {
      const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${id}/credentials/generate-ice-servers`, {
        method: 'POST', headers: { authorization: `Bearer ${tok}`, 'content-type': 'application/json' }, body: JSON.stringify({ ttl: 86400 }) });
      if (r.ok) { const j = await r.json(); return Response.json({ iceServers: j.iceServers ? [].concat(j.iceServers) : [] }, { headers: H }); }
      why = 'cloudflare ' + r.status;
    }
    if (md && mk) {
      const r = await fetch(`https://${md}/api/v1/turn/credentials?apiKey=${encodeURIComponent(mk)}`);
      if (r.ok) { const j = await r.json(); if (Array.isArray(j) && j.length) return Response.json({ iceServers: j }, { headers: H }); why = 'metered empty'; }
      else why = 'metered ' + r.status + ' ' + (await r.text()).slice(0, 120).replace(/[A-Za-z0-9_-]{24,}/g, '…');
    }
  } catch (e) { why = 'error ' + (e?.message || e); }
  return Response.json({ iceServers: [], why }, { headers: H });
}
