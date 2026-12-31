/* Cầu · 桥 — tài khoản, lịch học, lớp học trực tuyến (Supabase Auth + Postgres + Realtime, gọi video WebRTC). */
(() => {
const C = window.CQ;
const { $, $$, esc, toast, sheet, S } = C;
const T = {
  cls: ['Lớp học', '课堂', 'Classes'],
  login: ['Đăng nhập', '登录', 'Sign in'], signup: ['Đăng ký', '注册', 'Sign up'], logout: ['Đăng xuất', '退出', 'Sign out'],
  name: ['Họ tên', '姓名', 'Full name'], email: ['Email', '邮箱', 'Email'], pass: ['Mật khẩu (ít nhất 6 ký tự)', '密码（至少 6 位）', 'Password (6+ characters)'],
  haveAcc: ['Đã có tài khoản? Đăng nhập', '已有账号？登录', 'Have an account? Sign in'], noAcc: ['Chưa có tài khoản? Đăng ký', '没有账号？注册', 'No account? Sign up'],
  authP: ['Đăng nhập để xem lịch học và vào lớp với giáo viên.', '登录后查看课表，进入课堂。', 'Sign in to see your timetable and join class.'],
  pending: ['Tài khoản đang chờ giáo viên duyệt', '账号正在等待老师审核', 'Waiting for the teacher to approve your account'],
  pendingP: ['Giáo viên duyệt xong là bạn thấy lịch học và vào lớp được. Hãy nhắn giáo viên nếu cần.', '老师审核后即可看到课表并进入课堂。', 'Once approved you will see your timetable here.'],
  blocked: ['Tài khoản đã bị khóa.', '账号已停用。', 'This account is blocked.'],
  netErr: ['Không kết nối được máy chủ lớp học. Kiểm tra mạng rồi tải lại trang.', '无法连接课堂服务器，请检查网络后刷新。', 'Could not reach the class server. Check your connection and reload.'],
  notCfg: ['Phần lớp học chưa được kết nối máy chủ.', '课堂功能尚未连接服务器。', 'Classes are not connected to the server yet.'],
  next: ['Buổi học sắp tới', '下一节课', 'Next class'], none: ['Chưa có buổi học nào trong lịch.', '课表里还没有课。', 'No classes scheduled.'],
  join: ['Vào lớp', '进入课堂', 'Join class'], live: ['Đang diễn ra', '正在上课', 'Live now'], inT: ['còn', '还有', 'in'],
  lastTime: ['Lần trước học tới', '上次学到', 'Last time'], hw: ['Bài tập về nhà', '作业', 'Homework'],
  week: ['Thời khóa biểu', '课表', 'Timetable'], days: [['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], ['周一', '周二', '周三', '周四', '周五', '周六', '周日'], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']],
  self: ['Tự học', '自学', 'Self-study'], addSelf: ['Thêm giờ tự học', '添加自学时间', 'Add self-study'], title: ['Tên', '名称', 'Title'],
  students: ['Học viên', '学员', 'Students'], waiting: ['Chờ duyệt', '待审核', 'Waiting'], approve: ['Duyệt', '通过', 'Approve'], block: ['Khóa', '停用', 'Block'], unblock: ['Mở khóa', '恢复', 'Unblock'],
  classes: ['Các lớp', '班级', 'Classes'], newCls: ['Tạo lớp mới', '新建班级', 'New class'], edit: ['Sửa', '编辑', 'Edit'], del: ['Xóa', '删除', 'Delete'], save: ['Lưu', '保存', 'Save'], cancel: ['Hủy', '取消', 'Cancel'],
  course: ['Khóa', '课程', 'Course'], czh: ['Tiếng Trung', '汉语', 'Chinese'], cvi: ['Tiếng Việt', '越南语', 'Vietnamese'], level: ['Cấp', '级别', 'Level'],
  daysL: ['Các ngày trong tuần', '每周上课日', 'Days'], time: ['Giờ bắt đầu', '开始时间', 'Start time'], dur: ['Thời lượng (phút)', '时长（分钟）', 'Minutes'], tz: ['Múi giờ', '时区', 'Time zone'], from: ['Bắt đầu từ ngày', '开始日期', 'From'],
  members: ['Học viên trong lớp', '班级学员', 'Members'], log: ['Nhật ký buổi học', '上课记录', 'Class log'], noLog: ['Chưa có buổi nào được ghi lại.', '还没有记录。', 'Nothing logged yet.'],
  delQ: ['Bấm lần nữa để xóa', '再点一次删除', 'Tap again to delete'], saved: ['Đã lưu', '已保存', 'Saved'], noStu: ['Chưa có học viên nào được duyệt.', '还没有已审核的学员。', 'No approved students yet.'],
  shareLink: ['Gửi link này cho học viên để đăng ký:', '把这个链接发给学员注册：', 'Send this link to students:'], copy: ['Chép link', '复制链接', 'Copy link'], copied: ['Đã chép', '已复制', 'Copied'],
  teacher: ['Giáo viên', '老师', 'Teacher'], you: ['Bạn', '你', 'You'],
  /* room */
  connecting: ['Đang kết nối…', '正在连接…', 'Connecting…'], reconnecting: ['Mất tín hiệu, đang nối lại…', '信号中断，正在重连…', 'Reconnecting…'], cantConnect: ['Không nối được video. Thử tải lại trang hoặc đổi mạng (Wi-Fi ⇄ 4G).', '视频连接失败。请刷新页面或换个网络（Wi-Fi ⇄ 4G）。', 'Video could not connect. Reload or switch network.'], tapSound: ['Bấm để bật tiếng', '点击开启声音', 'Tap for sound'], noScreen: ['Trình duyệt hoặc điện thoại này không chia sẻ màn hình được. Hãy dùng Chrome / Edge trên máy tính.', '此浏览器或手机不支持共享屏幕，请在电脑上使用 Chrome / Edge。', 'Screen sharing is not supported here. Use Chrome or Edge on a computer.'],
  camIsOff: ['Camera đang tắt', '摄像头已关闭', 'Camera off'],
  muteAll: ['Tắt mic cả lớp', '全员静音', 'Mute all'], camAll: ['Tắt camera cả lớp', '关闭全员摄像头', 'Cameras off'], muteOne: ['Tắt micro của học viên này', '关闭该学员麦克风', 'Mute'], camOffOne: ['Tắt camera của học viên này', '关闭该学员摄像头', 'Camera off'], askOn: ['Mời học viên bật lại', '请学员打开', 'Ask to turn on'],
  mutedOne: ['Đã tắt micro của {n}', '已关闭 {n} 的麦克风', 'Muted {n}'], camOffDone: ['Đã tắt camera của {n}', '已关闭 {n} 的摄像头', 'Camera off for {n}'], askSent: ['Đã gửi lời mời bật cho {n}', '已请 {n} 打开', 'Asked {n}'], mutedAll: ['Đã tắt micro cả lớp', '已全员静音', 'Everyone muted'], camAllDone: ['Đã tắt camera cả lớp', '已关闭全员摄像头', 'All cameras off'],
  tMutedYou: ['Giáo viên đã tắt micro của bạn. Bấm nút Micro để bật lại khi cần nói.', '老师已关闭你的麦克风。需要发言时点“麦克风”打开。', 'The teacher muted you.'], tCamYou: ['Giáo viên đã tắt camera của bạn.', '老师已关闭你的摄像头。', 'The teacher turned off your camera.'],
  askMic: ['Giáo viên mời bạn bật micro', '老师请你打开麦克风', 'The teacher asks you to unmute'], askCam: ['Giáo viên mời bạn bật camera', '老师请你打开摄像头', 'The teacher asks you to turn on your camera'], turnOn: ['Bật', '打开', 'Turn on'], notNow: ['Để sau', '稍后', 'Not now'],
  people: ['Người trong lớp', '课堂成员', 'People'], inRoom: ['người trong lớp', '人在课堂', 'in class'], online: ['Đã kết nối', '已连接', 'Connected'],
  leave: ['Rời lớp', '离开', 'Leave'], cam: ['Camera', '摄像头', 'Camera'], mic: ['Micro', '麦克风', 'Mic'], screen: ['Chia sẻ màn hình', '共享屏幕', 'Share screen'], stopScreen: ['Dừng chia sẻ', '停止共享', 'Stop sharing'],
  pen: ['Bút', '笔', 'Pen'], eraser: ['Tẩy', '橡皮', 'Eraser'], clear: ['Xóa bảng', '清空', 'Clear'], bg: ['Nền', '背景', 'Paper'], blank: ['Trắng', '空白', 'Blank'], grid: ['Ô vuông', '方格', 'Grid'], tian: ['Ô chữ 田', '田字格', 'Tian grid'],
  allowDraw: ['Cho học viên viết', '允许学员写', 'Let students draw'], putText: ['Đưa câu lên bảng', '把句子放到白板', 'Put text on board'], chat: ['Trò chuyện', '聊天', 'Chat'], send: ['Gửi', '发送', 'Send'],
  quiz: ['Bài tập', '练习', 'Exercise'], newQuiz: ['Ra bài tập', '出题', 'New exercise'], choice: ['Trắc nghiệm', '选择题', 'Multiple choice'], write: ['Tự viết đáp án', '填空/书写', 'Write answer'],
  question: ['Câu hỏi', '题目', 'Question'], options: ['Các lựa chọn (mỗi dòng một đáp án, dòng đầu là đáp án đúng)', '选项（每行一个，第一行为正确答案）', 'Options (one per line, first is correct)'], answer: ['Đáp án đúng', '正确答案', 'Correct answer'],
  sendQuiz: ['Gửi cho lớp', '发给全班', 'Send to class'], yourAns: ['Câu trả lời của bạn', '你的答案', 'Your answer'], submit: ['Nộp', '提交', 'Submit'], right: ['Đúng rồi!', '答对了！', 'Correct!'], wrong: ['Chưa đúng', '不对', 'Not quite'],
  results: ['Kết quả', '结果', 'Results'], reveal: ['Hiện đáp án cho cả lớp', '公布答案', 'Reveal answer'], correctIs: ['Đáp án đúng:', '正确答案：', 'Answer:'],
  endCls: ['Kết thúc buổi học', '下课', 'End class'], endT: ['Ghi lại buổi học', '记录本节课', 'Log this class'], lesson: ['Bài đã học', '本节课学的', 'Lesson'], progress: ['Học tới đâu', '学到哪里', 'Where we stopped'], ended: ['Buổi học đã kết thúc.', '本节课已结束。', 'Class has ended.'],
  waitingT: ['Đang chờ mọi người vào lớp…', '等待大家进入…', 'Waiting for others…'], noAccess: ['Bạn không ở trong lớp này.', '你不在这个班。', 'You are not in this class.'],
  camOff: ['Không bật được camera/micro. Bạn vẫn xem bảng và nghe được.', '无法打开摄像头/麦克风。', 'Camera/mic unavailable.'], here: ['Trong lớp', '在线', 'In class'],
  board: ['Bảng', '白板', 'Board'],
};
const tr = k => (T[k] || [k])[C.UI()] ?? T[k]?.[0] ?? k;
const DAYS = () => T.days[C.UI()];
const cfg = window.CQ_CONFIG || {};
let sb = null, me = null;
const client = () => sb ||= import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm').then(m => m.createClient(cfg.url, cfg.key, { auth: { persistSession: true, autoRefreshToken: true } }));
const browserTz = () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Ho_Chi_Minh';

/* ---- time: a wall-clock time in the class time zone → real instant ---- */
const tzOffset = (ms, tz) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(ms)).map(x => [x.type, x.value])); return Date.UTC(+p.year, p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - ms; };
const wallToMs = (y, m, d, hh, mm, tz) => { const g = Date.UTC(y, m - 1, d, hh, mm); let ms = g - tzOffset(g, tz); return g - tzOffset(ms, tz); };
const ymdIn = (ms, tz) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' }).formatToParts(new Date(ms)).map(x => [x.type, x.value])); return { y: +p.year, m: +p.month, d: +p.day, wd: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday) + 1 }; };
function occurrences(c, from, to) {
  const out = []; if (!c.weekdays?.length) return out;
  const [hh, mm] = String(c.start_time).split(':').map(Number);
  for (let t = from - 864e5; t <= to + 864e5; t += 864e5) {
    const { y, m, d, wd } = ymdIn(t, c.tz); if (!c.weekdays.includes(wd)) continue;
    const s = wallToMs(y, m, d, hh, mm, c.tz), e = s + c.duration_min * 6e4;
    const ds = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    if (c.start_date && ds < c.start_date) continue; if (c.end_date && ds > c.end_date) continue;
    if (e >= from && s <= to && !out.some(o => o.s === s)) out.push({ c, s, e });
  }
  return out.sort((a, b) => a.s - b.s);
}
const fmtT = ms => new Date(ms).toLocaleTimeString(C.UI() === 1 ? 'zh-CN' : 'vi-VN', { hour: '2-digit', minute: '2-digit' });
const fmtD = ms => new Date(ms).toLocaleDateString(C.UI() === 1 ? 'zh-CN' : C.UI() === 2 ? 'en-GB' : 'vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' });
const until = ms => { const m = Math.round((ms - Date.now()) / 6e4); return m < 60 ? `${m}′` : m < 1440 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}` : `${Math.floor(m / 1440)} ${C.UI() === 1 ? '天' : C.UI() === 2 ? 'd' : 'ngày'}`; };
const lessonName = (id, course) => { const L = (course === 'vi' ? window.LESSONS_VI : window.LESSONS_ZH) || []; const x = L.find(l => l.id === id); return x ? (C.UI() === 1 ? x.tz : x.t) : id || ''; };
const levelsOf = course => (window.COURSE_LEVELS?.[course] || [{ id: '1', name: '1' }]);

/* ---------- entry ---------- */
async function vClass(main) {
  const room = location.hash.startsWith('#room-') ? location.hash.slice(6) : null;
  if (!cfg.url || !cfg.key) { main.innerHTML = `<div class="page wrap"><div class="page-head"><h1>${tr('cls')}</h1><p>${tr('notCfg')}</p></div></div>`; return; }
  main.innerHTML = `<div class="page wrap"><div class="page-head"><h1>${tr('cls')}</h1><p class="muted">…</p></div></div>`;
  let s; try { s = await client(); } catch { sb = null; main.innerHTML = `<div class="page wrap"><div class="page-head"><h1>${tr('cls')}</h1><p>${tr('netErr')}</p></div><button class="btn" onclick="location.reload()">↻</button></div>`; return; }
  const { data: { session } } = await s.auth.getSession();
  if (!session) return authView(main);
  const { data: prof } = await s.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
  me = { id: session.user.id, email: session.user.email, ...(prof || { role: 'student', status: 'pending', full_name: session.user.email }) };
  if (!alive(main)) return;
  if (me.status !== 'approved') return waitView(main);
  if (room) return roomView(main, room);
  return me.role === 'teacher' ? teacherView(main) : studentView(main);
}
const alive = main => main.isConnected;

function authView(main, mode = 'in') {
  main.innerHTML = `<div class="page wrap"><div class="authbox card">
    <h1 style="font-size:34px">${tr(mode === 'in' ? 'login' : 'signup')}</h1><p class="muted" style="margin:8px 0 20px">${tr('authP')}</p>
    <form id="af" class="form">${mode === 'up' ? `<label>${tr('name')}<input name="n" required autocomplete="name"></label>` : ''}
      <label>${tr('email')}<input name="e" type="email" required autocomplete="email"></label>
      <label>${tr('pass')}<input name="p" type="password" minlength="6" required autocomplete="${mode === 'up' ? 'new-password' : 'current-password'}"></label>
      <button class="btn" type="submit">${tr(mode === 'in' ? 'login' : 'signup')}</button><p class="muted" id="aerr" role="alert"></p></form>
    <button class="linkbtn" id="aswap">${tr(mode === 'in' ? 'noAcc' : 'haveAcc')}</button></div></div>`;
  $('#aswap').onclick = () => authView(main, mode === 'in' ? 'up' : 'in');
  $('#af').onsubmit = async e => {
    e.preventDefault(); const f = new FormData(e.target), s = await client(); const btn = $('#af button'); btn.disabled = true; $('#aerr').textContent = '';
    const r = mode === 'in' ? await s.auth.signInWithPassword({ email: f.get('e'), password: f.get('p') })
      : await s.auth.signUp({ email: f.get('e'), password: f.get('p'), options: { data: { full_name: f.get('n'), course: S.mode === 'vi' ? 'vi' : 'zh' } } });
    btn.disabled = false;
    if (r.error) { $('#aerr').textContent = r.error.message; return; }
    if (mode === 'up' && !r.data.session) { $('#aerr').textContent = C.UI() === 1 ? '请到邮箱确认后再登录。' : 'Hãy mở email để xác nhận tài khoản, rồi đăng nhập.'; return; }
    vClass(main);
  };
}
function waitView(main) {
  main.innerHTML = `<div class="page wrap"><div class="authbox card"><h1 style="font-size:30px">${me.status === 'blocked' ? tr('blocked') : tr('pending')}</h1>
    <p class="muted" style="margin:10px 0 20px">${me.status === 'blocked' ? '' : tr('pendingP')}</p><p>${esc(me.full_name)} · ${esc(me.email)}</p>
    <div class="ctrl" style="margin-top:20px"><button class="btn soft" id="rf">↻</button><button class="btn ghost" id="lo">${tr('logout')}</button></div></div></div>`;
  $('#rf').onclick = () => vClass(main); $('#lo').onclick = async () => { await (await client()).auth.signOut(); vClass(main); };
}

/* ---------- shared pieces ---------- */
async function loadData() {
  const s = await client();
  const [cl, ss, ev] = await Promise.all([s.from('classes').select('*, class_members(student_id)').eq('active', true), s.from('sessions').select('*').order('starts_at', { ascending: false }).limit(200), s.from('events').select('*')]);
  return { classes: cl.data || [], sessions: ss.data || [], events: ev.data || [] };
}
function nextCard(classes, sessions) {
  const now = Date.now(), occ = classes.flatMap(c => occurrences(c, now - 3 * 36e5, now + 21 * 864e5)).filter(o => o.e > now).sort((a, b) => a.s - b.s);
  const o = occ[0];
  if (!o) return `<div class="card nextc"><p class="muted">${tr('none')}</p></div>`;
  const last = sessions.find(x => x.class_id === o.c.id && x.status === 'done');
  const liveNow = o.s - 15 * 6e4 <= now;
  return `<div class="card nextc"><p class="group-t" style="margin:0 0 6px">${tr('next')}</p>
    <h2>${esc(o.c.title)}</h2><p class="nextt">${fmtD(o.s)} · ${fmtT(o.s)}–${fmtT(o.e)} ${liveNow ? `<span class="pill live">${tr('live')}</span>` : `<span class="pill">${tr('inT')} ${until(o.s)}</span>`}</p>
    ${last ? `<div class="lastt"><b>${tr('lastTime')}:</b> ${esc(lessonName(last.lesson_id, o.c.course))}${last.progress ? ' — ' + esc(last.progress) : ''}${last.homework ? `<br><b>${tr('hw')}:</b> ${esc(last.homework)}` : ''}${last.lesson_id ? ` <a href="#lesson-${esc(last.lesson_id)}" class="linkbtn">›</a>` : ''}</div>` : ''}
    <a class="btn" href="#room-${o.c.id}" style="margin-top:14px">${tr('join')}</a></div>`;
}
function weekGrid(classes, events) {
  const now = Date.now(), d0 = new Date(); d0.setHours(0, 0, 0, 0); const mon = d0.getTime() - ((d0.getDay() + 6) % 7) * 864e5;
  const items = classes.flatMap(c => occurrences(c, mon, mon + 7 * 864e5 - 1).map(o => ({ ...o, kind: 'c' })))
    .concat(events.flatMap(ev => occurrences({ ...ev, start_date: null }, mon, mon + 7 * 864e5 - 1).map(o => ({ ...o, kind: 'e' }))));
  return `<div class="week">${DAYS().map((dn, i) => { const ds = mon + i * 864e5, list = items.filter(o => o.s >= ds && o.s < ds + 864e5).sort((a, b) => a.s - b.s); const isToday = now >= ds && now < ds + 864e5;
    return `<div class="wday ${isToday ? 'today' : ''}"><b>${dn} <span class="muted">${new Date(ds).getDate()}</span></b>${list.map(o => o.kind === 'c' ? `<a class="wev" href="#room-${o.c.id}" style="--c:${esc(o.c.color || '#0066cc')}"><span>${fmtT(o.s)}</span>${esc(o.c.title)}</a>` : `<div class="wev self" data-ev="${o.c.id}"><span>${fmtT(o.s)}</span>${esc(o.c.title)}</div>`).join('') || '<i class="muted">—</i>'}</div>`; }).join('')}</div>`;
}
function logList(classes, sessions) {
  if (!sessions.length) return `<p class="muted">${tr('noLog')}</p>`;
  return `<div class="slist">${sessions.slice(0, 30).map(x => { const c = classes.find(k => k.id === x.class_id); return `<div class="sline" style="cursor:default"><span class="t">${esc(c?.title || '')} · ${fmtD(new Date(x.starts_at).getTime())}</span><span class="s">${esc(lessonName(x.lesson_id, c?.course))}${x.progress ? ' — ' + esc(x.progress) : ''}${x.homework ? ` · ${tr('hw')}: ${esc(x.homework)}` : ''}</span></div>`; }).join('')}</div>`;
}
const head = (main, extra = '') => `<div class="page-head clshead"><div><h1>${tr('cls')}</h1><p class="muted">${esc(me.full_name)} · ${me.role === 'teacher' ? tr('teacher') : esc(me.email)}</p></div><div class="ctrl">${extra}<button class="btn soft sm" id="lo">${tr('logout')}</button></div></div>`;
const bindHead = main => { $('#lo', main).onclick = async () => { await (await client()).auth.signOut(); vClass(main); }; };

/* ---------- student ---------- */
async function studentView(main) {
  const { classes, sessions, events } = await loadData(); if (!alive(main)) return;
  main.innerHTML = `<div class="page wrap">${head(main)}
    ${nextCard(classes, sessions)}
    <section class="lsec"><div class="ctrl" style="justify-content:space-between"><h2>${tr('week')}</h2><button class="btn soft sm" id="addE">+ ${tr('addSelf')}</button></div>${weekGrid(classes, events)}</section>
    <section class="lsec"><h2>${tr('log')}</h2>${logList(classes, sessions)}</section></div>`;
  bindHead(main);
  $('#addE').onclick = () => eventForm(null, () => studentView(main));
  $$('[data-ev]', main).forEach(b => b.onclick = () => eventForm(events.find(e => e.id === b.dataset.ev), () => studentView(main)));
}
function dayPicks(sel = []) { return `<div class="daypick">${DAYS().map((d, i) => `<label><input type="checkbox" name="wd" value="${i + 1}" ${sel.includes(i + 1) ? 'checked' : ''}><span>${d}</span></label>`).join('')}</div>`; }
function eventForm(ev, done) {
  const bg = sheet(`<h2 style="font-size:26px;margin-bottom:14px">${tr('addSelf')}</h2><form class="form" id="ef">
    <label>${tr('title')}<input name="title" required value="${esc(ev?.title || (C.UI() === 1 ? '复习生词' : 'Ôn từ vựng'))}"></label>
    <label>${tr('daysL')}</label>${dayPicks(ev?.weekdays || [])}
    <div class="row2"><label>${tr('time')}<input name="time" type="time" required value="${esc((ev?.start_time || '20:30').slice(0, 5))}"></label><label>${tr('dur')}<input name="dur" type="number" min="5" max="300" value="${ev?.duration_min || 30}"></label></div>
    <div class="ctrl"><button class="btn" type="submit">${tr('save')}</button>${ev ? `<button class="btn ghost" type="button" id="edel">${tr('del')}</button>` : ''}</div></form>`);
  $('#ef', bg).onsubmit = async e => {
    e.preventDefault(); const f = new FormData(e.target), s = await client();
    const row = { title: f.get('title'), weekdays: f.getAll('wd').map(Number), start_time: f.get('time'), duration_min: +f.get('dur'), tz: browserTz() };
    const r = ev ? await s.from('events').update(row).eq('id', ev.id) : await s.from('events').insert(row);
    if (r.error) return toast(r.error.message); bg.close(); toast(tr('saved')); done();
  };
  let armed = false; $('#edel', bg)?.addEventListener('click', async () => { if (!armed) { armed = true; toast(tr('delQ')); return; } await (await client()).from('events').delete().eq('id', ev.id); bg.close(); done(); });
}

/* ---------- teacher ---------- */
async function teacherView(main) {
  const s = await client();
  const [{ classes, sessions, events }, pr] = await Promise.all([loadData(), s.from('profiles').select('*').order('created_at')]);
  if (!alive(main)) return;
  const people = (pr.data || []).filter(p => p.id !== me.id), waiting = people.filter(p => p.status === 'pending'), studs = people.filter(p => p.status !== 'pending');
  const link = location.origin + '/#class';
  main.innerHTML = `<div class="page wrap">${head(main)}
    ${nextCard(classes, sessions)}
    <section class="lsec"><h2>${tr('week')}</h2>${weekGrid(classes, events)}</section>
    <section class="lsec"><div class="ctrl" style="justify-content:space-between"><h2>${tr('classes')}</h2><button class="btn sm" id="newC">+ ${tr('newCls')}</button></div>
      <div class="lgrid">${classes.map(c => `<div class="lcard" style="border-top:4px solid ${esc(c.color || '#0066cc')}"><b>${esc(c.title)}</b><span class="muted">${c.weekdays.map(d => DAYS()[d - 1]).join(', ')} · ${esc(String(c.start_time).slice(0, 5))} (${esc(c.tz)}) · ${c.duration_min}′</span><span class="lmeta">${tr(c.course === 'vi' ? 'cvi' : 'czh')} · ${tr('level')} ${esc(c.level || '—')} · ${c.class_members.length} ${tr('students').toLowerCase()}</span><div class="ctrl" style="margin-top:10px"><a class="btn sm" href="#room-${c.id}">${tr('join')}</a><button class="btn soft sm" data-edit="${c.id}">${tr('edit')}</button></div></div>`).join('') || `<p class="muted">${tr('none')}</p>`}</div></section>
    <section class="lsec"><h2>${tr('students')}${waiting.length ? ` <span class="pill live">${waiting.length} ${tr('waiting').toLowerCase()}</span>` : ''}</h2>
      <p class="muted" style="font-size:15px">${tr('shareLink')} <code>${esc(link)}</code> <button class="linkbtn" id="cp">${tr('copy')}</button></p>
      <div class="slist" style="margin-top:12px">${[...waiting, ...studs].map(p => `<div class="sline stu" style="cursor:default"><span class="t">${esc(p.full_name || '')} <span class="muted">${esc(p.email || '')}</span></span><span class="s">${p.status === 'pending' ? `<span class="pill live">${tr('waiting')}</span>` : p.status === 'blocked' ? tr('blocked') : classes.filter(c => c.class_members.some(m => m.student_id === p.id)).map(c => esc(c.title)).join(', ')}</span>
        <span class="ctrl">${p.status !== 'approved' ? `<button class="btn sm" data-ok="${p.id}">${tr(p.status === 'blocked' ? 'unblock' : 'approve')}</button>` : ''}${p.status !== 'blocked' ? `<button class="btn ghost sm" data-no="${p.id}">${tr('block')}</button>` : ''}</span></div>`).join('') || `<p class="muted">${tr('noStu')}</p>`}</div></section>
    <section class="lsec"><h2>${tr('log')}</h2>${logList(classes, sessions)}</section></div>`;
  bindHead(main);
  $('#cp').onclick = () => { navigator.clipboard?.writeText(link); toast(tr('copied')); };
  $$('[data-ok]', main).forEach(b => b.onclick = async () => { await s.from('profiles').update({ status: 'approved' }).eq('id', b.dataset.ok); teacherView(main); });
  $$('[data-no]', main).forEach(b => b.onclick = async () => { await s.from('profiles').update({ status: 'blocked' }).eq('id', b.dataset.no); teacherView(main); });
  const approved = people.filter(p => p.status === 'approved');
  $('#newC').onclick = () => classForm(null, approved, () => teacherView(main));
  $$('[data-edit]', main).forEach(b => b.onclick = () => classForm(classes.find(c => c.id === b.dataset.edit), approved, () => teacherView(main)));
}
function classForm(c, studs, done) {
  const course = c?.course || (S.mode === 'vi' ? 'vi' : 'zh'), mem = new Set((c?.class_members || []).map(m => m.student_id));
  const bg = sheet(`<h2 style="font-size:26px;margin-bottom:14px">${c ? tr('edit') : tr('newCls')}</h2><form class="form" id="cf">
    <label>${tr('title')}<input name="title" required value="${esc(c?.title || '')}" placeholder="${C.UI() === 1 ? '越南语 · 周三晚班' : 'Tiếng Trung sơ cấp · tối thứ 4'}"></label>
    <div class="row2"><label>${tr('course')}<select name="course"><option value="zh" ${course === 'zh' ? 'selected' : ''}>${tr('czh')}</option><option value="vi" ${course === 'vi' ? 'selected' : ''}>${tr('cvi')}</option></select></label>
      <label>${tr('level')}<select name="level">${levelsOf(course).map(l => `<option value="${esc(l.id)}" ${String(c?.level) === String(l.id) ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}</select></label></div>
    <label>${tr('daysL')}</label>${dayPicks(c?.weekdays || [3])}
    <div class="row2"><label>${tr('time')}<input name="time" type="time" required value="${esc((c?.start_time || '19:30').slice(0, 5))}"></label><label>${tr('dur')}<input name="dur" type="number" min="15" max="300" value="${c?.duration_min || 90}"></label></div>
    <div class="row2"><label>${tr('tz')}<input name="tz" value="${esc(c?.tz || browserTz())}"></label><label>${tr('from')}<input name="from" type="date" value="${esc(c?.start_date || new Date().toISOString().slice(0, 10))}"></label></div>
    <label>${tr('members')}</label><div class="mempick">${studs.map(p => `<label><input type="checkbox" name="m" value="${p.id}" ${mem.has(p.id) ? 'checked' : ''}><span>${esc(p.full_name || p.email)}</span></label>`).join('') || `<p class="muted">${tr('noStu')}</p>`}</div>
    <div class="ctrl"><button class="btn" type="submit">${tr('save')}</button>${c ? `<button class="btn ghost" type="button" id="cdel">${tr('del')}</button>` : ''}</div></form>`);
  $('select[name=course]', bg).onchange = e => { $('select[name=level]', bg).innerHTML = levelsOf(e.target.value).map(l => `<option value="${esc(l.id)}">${esc(l.name)}</option>`).join(''); };
  $('#cf', bg).onsubmit = async e => {
    e.preventDefault(); const f = new FormData(e.target), s = await client();
    const row = { title: f.get('title'), course: f.get('course'), level: f.get('level'), weekdays: f.getAll('wd').map(Number), start_time: f.get('time'), duration_min: +f.get('dur'), tz: f.get('tz') || browserTz(), start_date: f.get('from') || null, created_by: me.id };
    try { new Intl.DateTimeFormat('en', { timeZone: row.tz }); } catch { return toast('Time zone?'); }
    const r = c ? await s.from('classes').update(row).eq('id', c.id).select().single() : await s.from('classes').insert(row).select().single();
    if (r.error) return toast(r.error.message);
    const id = r.data.id, want = new Set(f.getAll('m'));
    await s.from('class_members').delete().eq('class_id', id);
    if (want.size) await s.from('class_members').insert([...want].map(sid => ({ class_id: id, student_id: sid })));
    bg.close(); toast(tr('saved')); done();
  };
  let armed = false; $('#cdel', bg)?.addEventListener('click', async () => { if (!armed) { armed = true; toast(tr('delQ')); return; } await (await client()).from('classes').delete().eq('id', c.id); bg.close(); done(); });
}

/* ---------- classroom ---------- */
/* STUN: chọn máy chủ vào được từ cả Trung Quốc lẫn Việt Nam (Google bị chặn ở TQ). TURN lấy từ /api/turn nếu đã cấu hình. */
const STUN = [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.miwifi.com:3478', 'stun:stun.qq.com:3478'] }, { urls: ['stun:stun.l.google.com:19302'] }];
let iceP = null;
const getIce = () => iceP ||= fetch('/api/turn').then(r => r.ok ? r.json() : {}).then(j => ({ iceServers: [...STUN, ...(j.iceServers || [])] })).catch(() => ({ iceServers: STUN }));
const COLORS = ['#1d1d1f', '#d14343', '#0066cc', '#1f9d55', '#d97706'];
async function roomView(main, id) {
  const s = await client();
  const { data: cls } = await s.from('classes').select('*').eq('id', id).maybeSingle();
  if (!alive(main)) return;
  if (!cls) { main.innerHTML = `<div class="page wrap"><div class="page-head"><h1>${tr('cls')}</h1><p>${tr('noAccess')}</p></div><a class="btn" href="#class">‹ ${tr('cls')}</a></div>`; return; }
  const teacher = me.role === 'teacher';
  const lessons = (cls.course === 'vi' ? window.LESSONS_VI : window.LESSONS_ZH) || [];
  main.innerHTML = `<div class="room">
    <div class="rhead"><a class="btn soft sm" href="#class">‹ ${tr('leave')}</a><b>${esc(cls.title)}</b><span class="muted" id="rwho"></span>
      <span class="ctrl rmedia"><button class="btn soft sm" id="bMic" aria-pressed="true">${tr('mic')}</button><button class="btn soft sm" id="bCam" aria-pressed="true">${tr('cam')}</button><button class="btn soft sm" id="bScr">${tr('screen')}</button>${teacher ? `<button class="btn sm" id="bEnd">${tr('endCls')}</button>` : ''}</span></div>
    <div class="rgrid">
      <div class="rboard"><div class="rtools">${teacher ? `<span class="speed" id="tBg">${['blank', 'grid', 'tian'].map((k, i) => `<button data-bg="${k}" aria-pressed="${!i}">${tr(k)}</button>`).join('')}</span><label class="chk"><input type="checkbox" id="tAllow" checked> ${tr('allowDraw')}</label><button class="btn soft sm" id="tText">${tr('putText')}</button>` : ''}
        <span class="speed" id="tCol">${COLORS.map((c, i) => `<button data-c="${c}" aria-pressed="${!i}" style="color:${c}">●</button>`).join('')}<button data-c="erase" aria-pressed="false">${tr('eraser')}</button></span>${teacher ? `<button class="btn ghost sm" id="tClr">${tr('clear')}</button>` : ''}</div>
        <div class="bwrap" id="bwrap"><canvas id="bcv"></canvas><div class="cursors" id="curs"></div><div class="bwait muted" id="bwait">${tr('waitingT')}</div></div></div>
      <aside class="rside">
        <div class="vids" id="vids"><div class="vtile me"><video id="vme" autoplay playsinline muted></video><span>${tr('you')}</span></div></div>
        <div class="rpanel card"><h3>${tr('people')} <span class="muted" id="pcount"></span></h3><ul class="plist" id="plist"></ul>${teacher ? `<div class="ctrl pctl" id="pctl" hidden><button class="btn soft sm" id="pMuteAll">🔇 ${tr('muteAll')}</button><button class="btn soft sm" id="pCamAll">🚫 ${tr('camAll')}</button></div>` : '<div id="pctl" hidden></div>'}</div>
        <div class="rpanel card" id="qbox">${teacher ? `<h3>${tr('quiz')}</h3><button class="btn soft sm" id="qNew">+ ${tr('newQuiz')}</button><div id="qRes"></div>` : `<h3>${tr('quiz')}</h3><div id="qStu"><p class="muted" style="font-size:14px">—</p></div>`}</div>
        <div class="rpanel card"><h3>${tr('chat')}</h3><div class="chatlog" id="chat"></div><form id="cform" class="chatf"><input id="cin" autocomplete="off" placeholder="…"><button class="btn sm">${tr('send')}</button></form></div>
      </aside></div></div>`;
  /* ---- realtime channel ---- */
  const myKey = me.id + '.' + Math.random().toString(36).slice(2, 8); /* mỗi tab một khóa: tải lại trang hay cùng tài khoản ở 2 máy vẫn nối được */
  const ICE = await getIce();
  const ch = s.channel('room-' + id, { config: { broadcast: { self: false, ack: false }, presence: { key: myKey } } });
  const peers = new Map(); let local = null, screen = null, allowDraw = true, bgKind = 'blank', strokes = [], texts = [], quiz = null, answers = new Map(), ended = false;
  const send = (event, payload) => ch.send({ type: 'broadcast', event, payload });
  C.onCleanup(() => { try { local?.getTracks().forEach(x => x.stop()); screen?.getTracks().forEach(x => x.stop()); } catch {} peers.forEach(p => { clearTimeout(p.tm); p.pc.close(); }); peers.clear(); s.removeChannel(ch); });
  /* ---- board ---- */
  const cv = $('#bcv'), wrap = $('#bwrap'), ctx2 = cv.getContext('2d'); let W = 0, H = 0;
  const resize = () => { const r = wrap.getBoundingClientRect(); W = r.width; H = r.height; const d = devicePixelRatio || 1; cv.width = W * d; cv.height = H * d; ctx2.setTransform(d, 0, 0, d, 0, 0); redraw(); };
  const paper = () => { ctx2.fillStyle = '#fff'; ctx2.fillRect(0, 0, W, H); if (bgKind === 'blank') return; ctx2.strokeStyle = bgKind === 'tian' ? 'rgba(209,67,67,.35)' : 'rgba(0,0,0,.08)'; ctx2.lineWidth = 1; const step = bgKind === 'tian' ? H / 3 : 28;
    for (let x = 0; x <= W; x += step) { ctx2.beginPath(); ctx2.moveTo(x, 0); ctx2.lineTo(x, H); ctx2.stroke(); } for (let y = 0; y <= H; y += step) { ctx2.beginPath(); ctx2.moveTo(0, y); ctx2.lineTo(W, y); ctx2.stroke(); }
    if (bgKind === 'tian') { ctx2.setLineDash([6, 6]); for (let x = 0; x < W; x += step) { ctx2.beginPath(); ctx2.moveTo(x, step / 2); ctx2.lineTo(x + step, step / 2); ctx2.stroke(); } for (let y = step / 2; y < H; y += step) { ctx2.beginPath(); ctx2.moveTo(0, y); ctx2.lineTo(W, y); ctx2.stroke(); } for (let x = step / 2; x < W; x += step) { ctx2.beginPath(); ctx2.moveTo(x, 0); ctx2.lineTo(x, H); ctx2.stroke(); } ctx2.setLineDash([]); } };
  const seg = st => { if (st.pts.length < 2) return; ctx2.globalCompositeOperation = 'source-over'; ctx2.strokeStyle = st.c === 'erase' ? '#fff' : st.c; ctx2.lineWidth = (st.c === 'erase' ? 28 : 4) * Math.max(.6, W / 900); ctx2.lineCap = 'round'; ctx2.lineJoin = 'round'; ctx2.beginPath(); st.pts.forEach(([x, y], i) => i ? ctx2.lineTo(x * W, y * H) : ctx2.moveTo(x * W, y * H)); ctx2.stroke(); };
  const drawText = tx => { ctx2.fillStyle = '#1d1d1f'; ctx2.textAlign = 'center'; ctx2.textBaseline = 'middle'; const size = Math.min(W / Math.max(4, [...tx.t].length * .9), H / 5); ctx2.font = `600 ${size}px "PingFang SC","Noto Sans SC",system-ui`; ctx2.fillText(tx.t, tx.x * W, tx.y * H); if (tx.py) { ctx2.font = `${size * .36}px system-ui`; ctx2.fillStyle = '#6e6e73'; ctx2.fillText(tx.py, tx.x * W, tx.y * H - size * .78); } if (tx.m) { ctx2.font = `${size * .32}px system-ui`; ctx2.fillStyle = '#0066cc'; ctx2.fillText(tx.m, tx.x * W, tx.y * H + size * .8); } };
  const redraw = () => { paper(); texts.forEach(drawText); strokes.forEach(seg); };
  const ro = new ResizeObserver(resize); ro.observe(wrap); C.onCleanup(() => ro.disconnect());
  let color = COLORS[0], cur = null, lastSent = 0;
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  cv.onpointerdown = e => { if (!teacher && !allowDraw) return; cv.setPointerCapture(e.pointerId); cur = { id: me.id + Date.now(), c: color, pts: [pos(e)] }; strokes.push(cur); };
  cv.onpointermove = e => {
    const p = pos(e), now = performance.now();
    if (now - lastSent > 50) { lastSent = now; send('cur', { id: me.id, n: me.full_name, x: p[0], y: p[1], t: teacher }); }
    if (!cur) return; cur.pts.push(p); seg({ ...cur, pts: cur.pts.slice(-2) });
    if (cur.pts.length % 6 === 0) send('stroke', { id: cur.id, c: cur.c, pts: cur.pts.slice(-7) });
  };
  cv.onpointerup = cv.onpointercancel = () => { if (!cur) return; send('stroke', { id: cur.id, c: cur.c, pts: cur.pts.slice(-7), done: true }); cur = null; };
  $('#tCol').onclick = e => { const b = e.target.closest('button'); if (!b) return; color = b.dataset.c; $$('#tCol button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  const remoteStroke = p => { let st = strokes.find(x => x.id === p.id); if (!st) { st = { id: p.id, c: p.c, pts: [] }; strokes.push(st); } st.pts.push(...p.pts); seg({ ...p }); };
  /* cursors */
  const curEls = new Map();
  const showCur = p => { let el = curEls.get(p.id); if (!el) { el = document.createElement('div'); el.className = 'rcur' + (p.t ? ' t' : ''); el.innerHTML = `<i></i><span>${esc(p.n || '')}</span>`; $('#curs').append(el); curEls.set(p.id, el); } el.style.transform = `translate(${p.x * W}px, ${p.y * H}px)`; clearTimeout(el._t); el._t = setTimeout(() => el.remove() || curEls.delete(p.id), 6000); };
  /* teacher tools */
  if (teacher) {
    $('#tBg').onclick = e => { const b = e.target.closest('button'); if (!b) return; bgKind = b.dataset.bg; $$('#tBg button').forEach(x => x.setAttribute('aria-pressed', x === b)); redraw(); send('state', state()); };
    $('#tAllow').onchange = e => { allowDraw = e.target.checked; send('state', state()); };
    $('#tClr').onclick = () => { strokes = []; texts = []; redraw(); send('state', state()); };
    $('#tText').onclick = () => textPicker(lessons, cls.course, tx => { texts.push(tx); redraw(); send('state', state()); });
    $('#qNew').onclick = () => quizForm(q => { quiz = q; answers.clear(); send('quiz', q); paintRes(); });
    $('#bEnd').onclick = () => endForm(cls, lessons, async row => { send('end', row); ended = true; location.hash = 'class'; });
  }
  const state = () => ({ bg: bgKind, allow: allowDraw, strokes: strokes.slice(-400), texts, quiz: quiz && { ...quiz, a: quiz.revealed ? quiz.a : undefined } });
  const applyState = st => { bgKind = st.bg; allowDraw = st.allow; strokes = st.strokes || []; texts = st.texts || []; redraw(); if (st.quiz && (!quiz || quiz.id !== st.quiz.id)) showQuiz(st.quiz); cv.style.cursor = allowDraw ? 'crosshair' : 'default'; $('#tCol').style.visibility = allowDraw ? '' : 'hidden'; };
  /* ---- quiz ---- */
  function paintRes() {
    if (!quiz) return; const list = [...answers.values()];
    $('#qRes').innerHTML = `<p style="margin-top:10px"><b>${esc(quiz.q)}</b></p><p class="muted" style="font-size:14px">${tr('correctIs')} ${esc(quiz.a)}</p><div class="qres">${list.map(a => `<div class="${a.ok ? 'ok' : 'bad'}"><b>${esc(a.n)}</b> ${esc(a.v)} ${a.ok ? '✓' : '✗'}</div>`).join('') || `<p class="muted">…</p>`}</div>${quiz.revealed ? '' : `<button class="btn soft sm" id="qRev">${tr('reveal')}</button>`}`;
    $('#qRev')?.addEventListener('click', () => { quiz.revealed = true; send('reveal', { id: quiz.id, a: quiz.a }); paintRes(); });
  }
  const norm = x => String(x || '').toLowerCase().normalize('NFC').replace(/[\s，。,.!?！？、；;:：'"“”]/g, '');
  function showQuiz(q) {
    quiz = q; const box = $('#qStu'); if (!box) return; let done = false;
    box.innerHTML = `<p><b>${C.isZhText?.(q.q) ? C.ruby(q.q) : esc(q.q)}</b></p>${q.type === 'choice' ? `<div class="qopts">${q.o.map((o, i) => `<button class="btn soft" data-i="${i}">${esc(o)}</button>`).join('')}</div>` : `<form class="chatf" id="qf"><input id="qa" placeholder="${tr('yourAns')}" autocomplete="off"><button class="btn sm">${tr('submit')}</button></form>`}<p id="qFb" class="qfb"></p>`;
    const answer = v => { if (done) return; done = true; const ok = q.check === norm(v) || (q.alt || []).includes(norm(v)); $('#qFb').innerHTML = ok ? `<span class="good">${tr('right')}</span>` : `<span class="badt">${tr('wrong')}</span>`; send('ans', { id: q.id, uid: me.id, n: me.full_name, v, ok }); if (ok) C.addXP?.(5); $$('#qStu button').forEach(b => b.disabled = true); };
    $$('.qopts button', box).forEach(b => b.onclick = () => { const v = q.o[+b.dataset.i]; b.classList.add(norm(v) === q.check ? 'ok' : 'bad'); answer(v); });
    $('#qf', box)?.addEventListener('submit', e => { e.preventDefault(); answer($('#qa').value); });
  }
  /* ---- chat ---- */
  const addChat = (n, txt, mine) => { const el = document.createElement('div'); el.className = 'cm' + (mine ? ' mine' : ''); el.innerHTML = `<b>${esc(n)}</b> ${esc(txt)}`; $('#chat').append(el); $('#chat').scrollTop = 1e6; };
  $('#cform').onsubmit = e => { e.preventDefault(); const v = $('#cin').value.trim(); if (!v) return; $('#cin').value = ''; addChat(tr('you'), v, true); send('chat', { n: me.full_name, t: v }); };
  /* ---- media ---- */
  try { local = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: { width: 640, height: 360 } }); }
  catch { try { local = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { local = null; toast(tr('camOff')); } }
  if (!alive(main)) { local?.getTracks().forEach(x => x.stop()); return; }
  $('#vme').srcObject = local;
  let camOff = false; /* camera tắt thì ngừng gửi hình hẳn (đỡ tốn dung lượng chuyển tiếp) */
  const track = k => (k === 'video' ? (screen ? screen.getVideoTracks()[0] : camOff ? null : local?.getVideoTracks()[0]) : local?.getAudioTracks()[0]) || null;
  const tile = (pid, name) => { let el = $(`#v-${CSS.escape(pid)}`); if (!el) { el = document.createElement('div'); el.className = 'vtile wait'; el.id = 'v-' + pid; el.innerHTML = `<video autoplay playsinline></video><span>${esc(name || '')}</span><em class="vst">${tr('connecting')}</em><i class="voff">${tr('camIsOff')}</i><button class="vunmute" hidden>🔊 ${tr('tapSound')}</button>`; $('#vids').append(el); const bt = $('.vunmute', el); bt.onclick = () => { const v = $('video', el); v.muted = false; v.play().catch(() => {}); bt.hidden = true; }; } else if (name) $('span', el).textContent = name; return el; };
  const playV = (el, v) => { const pr = v.play(); if (pr) pr.catch(() => { v.muted = true; v.play().catch(() => {}); $('.vunmute', el).hidden = false; }); };
  const setSt = (pid, txt) => { const el = $(`#v-${CSS.escape(pid)}`); if (!el) return; $('.vst', el).textContent = txt || ''; el.classList.toggle('wait', !!txt); };
  const drop = pid => { const p = peers.get(pid); if (p) { clearTimeout(p.tm); try { p.pc.close(); } catch {} peers.delete(pid); } };
  const makePeer = (pid, name, initiator) => {
    const n0 = peers.get(pid)?.n || 0; drop(pid);
    const pc = new RTCPeerConnection(ICE); const p = { pc, name, q: [], n: n0 };
    peers.set(pid, p); tile(pid, name); setSt(pid, n0 ? tr('reconnecting') : tr('connecting'));
    if (initiator) { pc.addTransceiver('audio', { direction: 'sendrecv' }); pc.addTransceiver('video', { direction: 'sendrecv' }); attach(pc); }
    pc.onicecandidate = e => e.candidate && send('sig', { to: pid, from: myKey, ice: e.candidate.toJSON() });
    pc.ontrack = e => { const el = tile(pid, name), v = $('video', el); let ms = v.srcObject; if (!ms) { ms = new MediaStream(); v.srcObject = ms; } if (!ms.getTracks().includes(e.track)) ms.addTrack(e.track); playV(el, v); };
    pc.onconnectionstatechange = () => {
      const st = pc.connectionState; if (peers.get(pid)?.pc !== pc) return;
      paintPeople();
      if (st === 'connected') { clearTimeout(p.tm); p.n = 0; setSt(pid, ''); }
      else if (st === 'disconnected') { setSt(pid, tr('reconnecting')); clearTimeout(p.tm); p.tm = setTimeout(() => pc.connectionState !== 'connected' && retry(pid), 6000); }
      else if (st === 'failed') retry(pid);
    };
    p.tm = setTimeout(() => pc.connectionState !== 'connected' && retry(pid), 15000);
    return p;
  };
  /* thử lại: bên khởi tạo tạo kết nối mới, bên kia nhờ bên khởi tạo gọi lại */
  const retry = pid => { const p = peers.get(pid); if (!p) return; p.n++; if (p.n > 5) { clearTimeout(p.tm); setSt(pid, tr('cantConnect')); return; } setSt(pid, tr('reconnecting')); if (myKey < pid) connectTo(pid, true); else send('sig', { to: pid, from: myKey, again: 1 }); };
  const attach = pc => pc.getTransceivers().forEach(tc => { const k = tc.receiver.track.kind; tc.direction = 'sendrecv'; tc.sender.replaceTrack(track(k)).catch(() => {}); });
  const flush = async p => { for (const c of p.q.splice(0)) { try { await p.pc.addIceCandidate(c); } catch {} } };
  const onSig = async m => {
    if (m.to !== myKey) return; let p = peers.get(m.from);
    try {
      if (m.again) { if (myKey < m.from) connectTo(m.from, true); return; }
      if (m.sdp?.type === 'offer') { p = makePeer(m.from, presName(m.from), false); await p.pc.setRemoteDescription(m.sdp); attach(p.pc); await p.pc.setLocalDescription(await p.pc.createAnswer()); send('sig', { to: m.from, from: myKey, sdp: p.pc.localDescription.toJSON() }); flush(p); }
      else if (m.sdp?.type === 'answer' && p && p.pc.signalingState === 'have-local-offer') { await p.pc.setRemoteDescription(m.sdp); flush(p); }
      else if (m.ice && p) { if (p.pc.remoteDescription) { try { await p.pc.addIceCandidate(m.ice); } catch {} } else p.q.push(m.ice); }
    } catch (e) { console.warn('rtc', e); }
  };
  const presName = pid => (ch.presenceState()[pid] || [])[0]?.n || '';
  const meta = () => ({ n: me.full_name, t: teacher, u: me.id, mic: !!local?.getAudioTracks()[0]?.enabled, cam: !!(screen || (!camOff && local?.getVideoTracks()[0]?.enabled)), scr: !!screen });
  const retrack = () => ch.track(meta()).catch(() => {});
  const paintPeople = () => {
    const st = ch.presenceState(); const rows = Object.keys(st).map(k => ({ k, ...(st[k][0] || {}) })).sort((a, b) => (b.k === myKey) - (a.k === myKey) || (b.t ? 1 : 0) - (a.t ? 1 : 0) || String(a.n).localeCompare(String(b.n)));
    $('#pcount').textContent = `(${rows.length})`;
    $('#plist').innerHTML = rows.map(r => { const pc = peers.get(r.k)?.pc, cs = r.k === myKey ? 'me' : pc?.connectionState === 'connected' ? 'ok' : 'wait';
      return `<li class="${cs}"><i class="pdot" title="${cs === 'ok' ? tr('online') : cs === 'me' ? tr('you') : tr('connecting')}"></i><b>${esc(r.n || '—')}</b>${r.k === myKey ? ` <span class="muted">(${tr('you')})</span>` : ''}${r.t ? `<em class="prole">${tr('teacher')}</em>` : ''}<span class="pmed">${r.scr ? '🖥️' : ''}${teacher && r.k !== myKey && !r.t
        ? `<button class="pbtn ${r.mic ? '' : 'off'}" data-k="${esc(r.k)}" data-m="mic" title="${tr(r.mic ? 'muteOne' : 'askOn')}">🎙️</button><button class="pbtn ${r.cam ? '' : 'off'}" data-k="${esc(r.k)}" data-m="cam" title="${tr(r.cam ? 'camOffOne' : 'askOn')}">📷</button>`
        : `<span class="${r.mic ? '' : 'off'}" title="${tr('mic')}">🎙️</span><span class="${r.cam ? '' : 'off'}" title="${tr('cam')}">📷</span>`}</span></li>`; }).join('');
    $('#pctl').hidden = !teacher || rows.filter(r => !r.t).length === 0;
    rows.forEach(r => { const el = r.k !== myKey && $(`#v-${CSS.escape(r.k)}`); if (el) el.classList.toggle('camoff', !r.cam); });
    $$('#plist .pbtn').forEach(b => b.onclick = () => { const r = rows.find(x => x.k === b.dataset.k); if (!r) return; const m = b.dataset.m, on = r[m];
      if (on) { send('ctl', { to: r.k, [m]: false }); toast(tr(m === 'mic' ? 'mutedOne' : 'camOffDone').replace('{n}', r.n || '')); } else { send('ctl', { to: r.k, ask: m }); toast(tr('askSent').replace('{n}', r.n || '')); } });
  };
  /* bật/tắt micro, camera (do mình bấm hoặc giáo viên yêu cầu) */
  const setMic = (on, byT) => { const t = local?.getAudioTracks()[0]; if (!t) { if (!byT) toast(tr('camOff')); return; } t.enabled = on; $('#bMic').setAttribute('aria-pressed', on); retrack(); if (byT && !on) toast(tr('tMutedYou')); };
  const setCam = (on, byT) => { const t = local?.getVideoTracks()[0]; if (!t) { if (!byT) toast(tr('camOff')); return; } t.enabled = on; camOff = !on; $('#bCam').setAttribute('aria-pressed', on); if (!screen) peers.forEach(p => p.pc.getTransceivers().forEach(tc => { if (tc.receiver.track.kind === 'video') tc.sender.replaceTrack(track('video')).catch(() => {}); })); retrack(); if (byT && !on) toast(tr('tCamYou')); };
  const askOn = m => { const bg = sheet(`<h2 style="font-size:24px">${tr(m === 'mic' ? 'askMic' : 'askCam')}</h2><div class="ctrl" style="margin-top:16px"><button class="btn" id="askY">${tr('turnOn')}</button><button class="btn soft" id="askN">${tr('notNow')}</button></div>`); $('#askY', bg).onclick = () => { (m === 'mic' ? setMic : setCam)(true); bg.close(); }; $('#askN', bg).onclick = () => bg.close(); };
  const connectTo = async (pid, force) => { if (pid === myKey || (!force && peers.has(pid))) return; const p = makePeer(pid, presName(pid), true); await p.pc.setLocalDescription(await p.pc.createOffer()); send('sig', { to: pid, from: myKey, sdp: p.pc.localDescription.toJSON() }); };
  $('#bMic').onclick = () => setMic(!local?.getAudioTracks()[0]?.enabled);
  $('#bCam').onclick = () => setCam(camOff || !local?.getVideoTracks()[0]?.enabled);
  if (teacher) { $('#pMuteAll').onclick = () => { send('ctl', { to: 'all', mic: false }); toast(tr('mutedAll')); }; $('#pCamAll').onclick = () => { send('ctl', { to: 'all', cam: false }); toast(tr('camAllDone')); }; }
  $('#bScr').onclick = async () => {
    if (screen) { screen.getTracks().forEach(x => x.stop()); screen = null; } else { if (!navigator.mediaDevices?.getDisplayMedia) { toast(tr('noScreen')); return; } try { screen = await navigator.mediaDevices.getDisplayMedia({ video: true }); screen.getVideoTracks()[0].onended = () => { screen = null; swapVideo(); }; } catch (e) { if (e?.name !== 'NotAllowedError' && e?.name !== 'AbortError') toast(tr('noScreen')); return; } }
    swapVideo();
  };
  const swapVideo = () => { retrack(); $('#bScr').textContent = tr(screen ? 'stopScreen' : 'screen'); $('#vme').srcObject = screen || local; peers.forEach(p => p.pc.getTransceivers().forEach(tc => { if (tc.receiver.track.kind === 'video') tc.sender.replaceTrack(track('video')).catch(() => {}); })); };
  /* ---- wire events ---- */
  ch.on('broadcast', { event: 'sig' }, ({ payload }) => onSig(payload))
    .on('broadcast', { event: 'stroke' }, ({ payload }) => remoteStroke(payload))
    .on('broadcast', { event: 'cur' }, ({ payload }) => showCur(payload))
    .on('broadcast', { event: 'state' }, ({ payload }) => !teacher && applyState(payload))
    .on('broadcast', { event: 'need' }, () => teacher && send('state', state()))
    .on('broadcast', { event: 'chat' }, ({ payload }) => addChat(payload.n, payload.t))
    .on('broadcast', { event: 'quiz' }, ({ payload }) => !teacher && showQuiz(payload))
    .on('broadcast', { event: 'ans' }, ({ payload }) => { if (teacher && quiz && payload.id === quiz.id) { answers.set(payload.uid, payload); paintRes(); } })
    .on('broadcast', { event: 'reveal' }, ({ payload }) => { if (!teacher && quiz?.id === payload.id) { const fb = $('#qFb'); if (fb) fb.innerHTML += ` <span class="muted">${tr('correctIs')} ${esc(payload.a)}</span>`; } })
    .on('broadcast', { event: 'ctl' }, ({ payload: c }) => { if (teacher || (c.to !== 'all' && c.to !== myKey)) return; if (c.mic === false) setMic(false, true); if (c.cam === false) setCam(false, true); if (c.ask) askOn(c.ask); })
    .on('broadcast', { event: 'end' }, ({ payload }) => { if (teacher) return; ended = true; sheet(`<h2 style="font-size:26px">${tr('ended')}</h2>${payload.lesson ? `<p style="margin-top:10px"><b>${tr('lesson')}:</b> ${esc(lessonName(payload.lesson, cls.course))}</p>` : ''}${payload.progress ? `<p><b>${tr('progress')}:</b> ${esc(payload.progress)}</p>` : ''}${payload.homework ? `<p><b>${tr('hw')}:</b> ${esc(payload.homework)}</p>` : ''}<a class="btn" href="#class" style="margin-top:16px">${tr('cls')}</a>`); })
    .on('presence', { event: 'sync' }, () => {
      const st = ch.presenceState(), ids = Object.keys(st);
      $('#rwho').textContent = `${ids.length} ${tr('inRoom')}`; paintPeople();
      $('#bwait').hidden = ids.length > 1;
      ids.forEach(pid => { if (pid === myKey) return; if (myKey < pid) connectTo(pid); else if (!peers.has(pid)) { tile(pid, st[pid][0]?.n); } });
      [...peers.keys()].forEach(pid => { if (!ids.includes(pid)) drop(pid); });
      $$('#vids .vtile:not(.me)').forEach(el => { if (!ids.includes(el.id.slice(2))) el.remove(); });
    })
    .subscribe(async status => { if (status === 'SUBSCRIBED') { await retrack(); if (!teacher) send('need', {}); } });
}
function textPicker(lessons, course, done) {
  const opts = lessons.flatMap(L => (L.phrases || []).map(p => ({ L, z: p[0], m: p[1] })));
  const bg = sheet(`<h2 style="font-size:26px;margin-bottom:12px">${tr('putText')}</h2><form class="form" id="tf"><label>${tr('board')}<input name="t" id="tfIn" required placeholder="你好！"></label><label>${C.UI() === 1 ? '意思' : 'Nghĩa'}<input name="m"></label><button class="btn">${tr('save')}</button></form>
    <div class="slist" style="margin-top:14px;max-height:40vh;overflow:auto">${opts.slice(0, 300).map((o, i) => `<button class="sline" data-i="${i}"><span class="t ${course === 'vi' ? '' : 'han'}">${esc(o.z)}</span><span class="s">${esc(o.m)} · ${esc(o.L.t)}</span></button>`).join('')}</div>`);
  const put = (t, m) => { const py = /[㐀-鿿]/.test(t) ? (window.pinyinPro ? pinyinPro.pinyin(t) : '') : ''; done({ t, m, py, x: .5, y: .3 + (Math.random() * .3) }); bg.close(); };
  $('#tf', bg).onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); put(f.get('t'), f.get('m')); };
  $$('[data-i]', bg).forEach(b => b.onclick = () => { const o = opts[+b.dataset.i]; put(o.z, o.m); });
}
function quizForm(done) {
  const bg = sheet(`<h2 style="font-size:26px;margin-bottom:12px">${tr('newQuiz')}</h2><form class="form" id="qf2">
    <div class="speed" id="qType"><button type="button" data-k="choice" aria-pressed="true">${tr('choice')}</button><button type="button" data-k="write" aria-pressed="false">${tr('write')}</button></div>
    <label>${tr('question')}<input name="q" required placeholder="${C.UI() === 1 ? '“谢谢”是什么意思？' : '“谢谢” nghĩa là gì?'}"></label>
    <label id="qOpt">${tr('options')}<textarea name="o" rows="4" placeholder="cảm ơn\nxin lỗi\ntạm biệt"></textarea></label>
    <label id="qAns" hidden>${tr('answer')}<input name="a" placeholder="xièxie / 谢谢"></label>
    <button class="btn">${tr('sendQuiz')}</button></form>`);
  let kind = 'choice';
  $('#qType', bg).onclick = e => { const b = e.target.closest('button'); if (!b) return; kind = b.dataset.k; $$('#qType button', bg).forEach(x => x.setAttribute('aria-pressed', x === b)); $('#qOpt', bg).hidden = kind !== 'choice'; $('#qAns', bg).hidden = kind === 'choice'; };
  const n = x => String(x || '').toLowerCase().normalize('NFC').replace(/[\s，。,.!?！？、；;:：'"“”]/g, '');
  $('#qf2', bg).onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target);
    if (kind === 'choice') { const o = String(f.get('o')).split('\n').map(x => x.trim()).filter(Boolean); if (o.length < 2) return toast(tr('options')); const a = o[0]; done({ id: Date.now().toString(36), type: 'choice', q: f.get('q'), o: o.sort(() => Math.random() - .5), a, check: n(a) }); }
    else { const alts = String(f.get('a')).split('/').map(x => x.trim()).filter(Boolean); if (!alts.length) return; done({ id: Date.now().toString(36), type: 'write', q: f.get('q'), a: alts.join(' / '), check: n(alts[0]), alt: alts.map(n) }); }
    bg.close();
  };
}
function endForm(cls, lessons, done) {
  const now = Date.now(), occ = occurrences(cls, now - 6 * 36e5, now + 36e5).sort((a, b) => Math.abs(a.s - now) - Math.abs(b.s - now))[0];
  const bg = sheet(`<h2 style="font-size:26px;margin-bottom:12px">${tr('endT')}</h2><form class="form" id="enf">
    <label>${tr('lesson')}<select name="l"><option value="">—</option>${lessons.map(L => `<option value="${esc(L.id)}">${esc(C.UI() === 1 ? L.tz : L.t)}</option>`).join('')}</select></label>
    <label>${tr('progress')}<input name="p" placeholder="${C.UI() === 1 ? '学完了语法第2点' : 'Xong ngữ pháp ý 2, còn phần hội thoại'}"></label>
    <label>${tr('hw')}<input name="h"></label><button class="btn">${tr('save')}</button></form>`);
  $('#enf', bg).onsubmit = async e => {
    e.preventDefault(); const f = new FormData(e.target), s = await client();
    const row = { class_id: cls.id, starts_at: new Date(occ ? occ.s : now).toISOString(), lesson_id: f.get('l') || null, progress: f.get('p') || null, homework: f.get('h') || null, status: 'done' };
    const r = await s.from('sessions').upsert(row, { onConflict: 'class_id,starts_at' }); if (r.error) return toast(r.error.message);
    bg.close(); toast(tr('saved')); done({ lesson: row.lesson_id, progress: row.progress, homework: row.homework });
  };
}
window.vClass = vClass;
window.CQ_T = tr;
if (/^#(class|room-)/.test(location.hash)) C.render();
})();
