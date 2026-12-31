/* Đồng bộ tiến độ khi đã đăng nhập (tài khoản ở mục Lớp học): gộp dữ liệu trên máy với dữ liệu đã lưu, rồi tự lưu lên khi có thay đổi.
   Cần bảng public.progress (supabase/progress.sql). Chưa đăng nhập thì không tải gì thêm, tiến độ vẫn lưu trên máy như cũ. */
(() => {
  const cfg = window.CQ_CONFIG || {}; if (!cfg.url || !cfg.key) return;
  const hasSession = () => { try { return Object.keys(localStorage).some(k => k.startsWith('sb-') && k.endsWith('-auth-token')); } catch { return false; } };
  const KEYS = ['xp', 'streak', 'last', 'log', 'srs', 'seen', 'songs'];
  const pick = S => Object.fromEntries(KEYS.map(k => [k, S[k]]));
  const merge = (a, b) => { // a: trên máy, b: trên máy chủ
    const o = { ...a };
    o.xp = Math.max(a.xp || 0, b.xp || 0);
    if ((b.last || 0) > (a.last || 0)) { o.last = b.last; o.streak = b.streak; } else if (b.last === a.last) o.streak = Math.max(a.streak || 0, b.streak || 0);
    o.log = { ...(b.log || {}) }; for (const [d, v] of Object.entries(a.log || {})) o.log[d] = Math.max(v, o.log[d] || 0);
    o.srs = { ...(b.srs || {}) }; for (const [k, v] of Object.entries(a.srs || {})) { const w = o.srs[k]; if (!w || (v.b || 0) > (w.b || 0) || ((v.b || 0) === (w.b || 0) && (v.d || 0) > (w.d || 0))) o.srs[k] = v; }
    o.seen = { ...(b.seen || {}), ...(a.seen || {}) };
    const sa = (a.seen || {}).story || {}, sb = (b.seen || {}).story || {}; o.seen.story = { ...sb }; for (const [k, v] of Object.entries(sa)) o.seen.story[k] = { ...(sb[k] || {}), ...v };
    o.songs = [...new Map([...(b.songs || []), ...(a.songs || [])].map(x => [x.id || JSON.stringify(x), x])).values()];
    return o;
  };
  let client = null, uid = null, last = '';
  const push = async () => {
    if (!client || !uid) return; const C = window.CQ; if (!C) return;
    const data = pick(C.S); const j = JSON.stringify(data); if (j === last) return;
    const { error } = await client.from('progress').upsert({ user_id: uid, data, updated_at: new Date().toISOString() });
    if (!error) last = j;
  };
  const start = async () => {
    if (!hasSession()) return;
    try {
      const m = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
      client = m.createClient(cfg.url, cfg.key, { auth: { persistSession: true, autoRefreshToken: true } });
      const { data: { session } } = await client.auth.getSession(); if (!session) return; uid = session.user.id;
      const { data, error } = await client.from('progress').select('data').eq('user_id', uid).maybeSingle();
      if (error) return; // chưa tạo bảng hoặc mạng lỗi: giữ nguyên dữ liệu trên máy
      const C = window.CQ; const merged = merge(pick(C.S), data?.data || {});
      Object.assign(C.S, merged); C.save(); C.render?.();
      await push();
      setInterval(push, 30000);
      addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') push(); });
    } catch {}
  };
  addEventListener('load', () => setTimeout(start, 800));
})();
