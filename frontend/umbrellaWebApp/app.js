(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const icons = {
    chat: '<path d="M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-4 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    task: '<path d="M9 11l2 2 4-4M5 4h14a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    play: '<path d="M5 4.5v15l13-7.5-13-7.5Z" fill="currentColor"/>',
    star: '<path d="m12 3 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.3l6-.8L12 3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    book: '<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    rec: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M10 9l5 3-5 3V9Z" fill="currentColor"/>',
    msg: '<path d="M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-4 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    search: '<circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.8"/><path d="m20 20-3.2-3.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    check: '<path d="M5 12l5 5 9-10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
    clock: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    caret: '<path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    left: '<path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    right: '<path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    trash: '<path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    bolt: '<path d="M13 3 4 14h6l-1 7 9-11h-6l1-7Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    close: '<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    send: '<path d="M4 12 20 4l-4 16-4-7-8-1Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    lock: '<rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.8"/><circle cx="8.5" cy="9.5" r="1.5" fill="currentColor"/><path d="m4 17 5-5 4 4 3-3 4 4" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    file: '<path d="M6 3h8l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3v4h4" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    pencil: '<path d="M4 20h4L18 10l-4-4L4 16v4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
    bell: '<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 20a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    download: '<path d="M12 4v10m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  };
  const svg = (name, size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${icons[name] || ''}</svg>`;
  const logoImg = (size, cls = '') => `<img class="logo-img cb-filtered ${cls}" src="assets/logo-umbrella.png" alt="" width="${size}" />`;

  const state = {
    offline: false,
    user: { id: null, name: 'Student', initials: 'ST' },
    courses: [],
    subjects: [],
    enrolledIds: {},
    events: [],
    notifications: [],
    users: [],
    categoryFilter: 'all',
    query: '',
    collapse: {},
    weekOffset: 0,
    selectedDayIndex: todayIndex(),
    tutorChat: null,
    tutorDemo: false,
    sending: false,
    chatStatus: 'disconnected',
    conversations: {},
    peerNames: {},
    activePeer: null,
    activeCourse: null,
    lastTab: 'home',
  };

  function todayIndex() {
    const d = new Date().getDay();
    return d === 0 ? 6 : d - 1;
  }

  const PREF_KEY = 'umbrella_web_prefs';
  const defaultPrefs = { highContrast: false, colorBlind: 'none', fontSize: 'default', focusMode: false, readAloud: false, notifications: true };
  let prefs = loadPrefs();
  function loadPrefs() { try { const r = localStorage.getItem(PREF_KEY); return r ? Object.assign({}, defaultPrefs, JSON.parse(r)) : Object.assign({}, defaultPrefs); } catch (e) { return Object.assign({}, defaultPrefs); } }
  function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) {} }

  const fontScales = { small: 0.9, default: 1, large: 1.2 };
  function applyPrefs() {
    document.documentElement.setAttribute('data-contrast', String(prefs.highContrast));
    document.body.setAttribute('data-colorblind', prefs.colorBlind);
    document.documentElement.style.setProperty('--font-scale', fontScales[prefs.fontSize]);
    $('#readAloudFab').classList.toggle('hidden', !prefs.readAloud);
    $('#notifBtn').classList.toggle('hidden', !prefs.notifications);
  }

  let toastTimer;
  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  const escapeHtml = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const validateEmail = (v) => /\S+@\S+\.\S+/.test(v.trim());
  const initialsOf = (name) => (name || 'User').trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join('').toUpperCase() || 'U';
  const toneFor = (subject) => UmbrellaStatic.subjectTones[subject] || UmbrellaStatic.subjectTones.default;
  const firstName = () => (state.user.name || 'Student').split(/\s+/)[0];

  function shade(hex) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.max(0, r - 34); g = Math.max(0, g - 34); b = Math.max(0, b - 20);
    return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
  }

  function mapCourse(c) {
    return {
      id: String(c.id),
      title: c.name || c.title || 'Untitled course',
      description: c.description || '',
      subject: c.subjectName || c.subject || 'General',
      imageUrl: c.imageUrl || null,
      level: c.difficultyLevel || c.difficulty_level || 1,
      moduleCount: c.moduleAmount != null ? c.moduleAmount : null,
      students: c.studentsCount != null ? c.studentsCount : null,
    };
  }

  async function loadData() {
    const u = UmbrellaApi.getUser();
    if (u) state.user = { id: u.id != null ? Number(u.id) : null, name: u.name, initials: initialsOf(u.name), roles: u.roles };

    try {
      const [courses, subjects] = await Promise.all([UmbrellaApi.listCourses(), UmbrellaApi.listSubjects().catch(() => [])]);
      state.offline = false;
      state.courses = (Array.isArray(courses) ? courses : []).map(mapCourse);
      state.subjects = (Array.isArray(subjects) ? subjects : []).map((s) => ({ id: String(s.id), name: s.name }));
      await Promise.all([
        UmbrellaApi.listEnrolled().then((en) => (Array.isArray(en) ? en : []).forEach((c) => { state.enrolledIds[String(c.id)] = true; })).catch(() => {}),
        UmbrellaApi.listEvents().then((ev) => { state.events = Array.isArray(ev) ? ev : []; }).catch(() => {}),
        UmbrellaApi.listUsers().then((us) => { state.users = (Array.isArray(us) ? us : []).filter((x) => Number(x.id) !== state.user.id).map((x) => ({ id: String(x.id), name: x.name })); state.users.forEach((x) => (state.peerNames[x.id] = x.name)); }).catch(() => {}),
      ]);
    } catch (err) {
      enterOfflineMode();
    }

    if (!state.offline) {
      await UmbrellaApi.listNotifications().then((n) => { state.notifications = (Array.isArray(n) ? n : []).map(mapNotification); }).catch(() => { state.notifications = []; });
    }

    if (!state.offline && UmbrellaApi.getToken()) connectChat();
  }

  function mapNotification(n) {
    const typeIcon = { MESSAGE: 'chat', MATERIAL: 'file', VIDEO: 'play', ACTIVITY: 'task', CLASS: 'play' };
    return {
      id: n.id,
      icon: typeIcon[n.type] || 'bell',
      title: n.title || 'Notification',
      text: n.body || '',
      time: relTime(n.createdAt),
      unread: !n.read,
      type: n.type,
      courseId: n.courseId,
    };
  }

  function relTime(iso) {
    if (!iso) return '';
    const d = new Date(String(iso).replace(/(\.\d{3})\d+/, '$1'));
    if (isNaN(d.getTime())) return '';
    const diff = Math.floor((Date.now() - d.getTime()) / 1000);
    if (diff < 60) return 'now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
    return `${Math.floor(diff / 86400)}d`;
  }

  function enterOfflineMode() {
    state.offline = true;
    state.courses = UmbrellaFallback.courses.map(mapCourse);
    state.subjects = UmbrellaFallback.subjects.map((s) => ({ id: s.id, name: s.name }));
    UmbrellaFallback.enrolled.forEach((id) => { state.enrolledIds[id] = true; });
    state.events = demoEvents();
    state.users = [{ id: 'u1', name: 'Prof. Alan Turing' }, { id: 'u2', name: 'Grace Hopper' }];
    state.users.forEach((x) => (state.peerNames[x.id] = x.name));
    state.notifications = [
      { id: 'd1', icon: 'bolt', title: 'Demo mode', text: 'Showing sample content while the server is unreachable.', time: 'now', unread: true },
    ];
  }

  function demoEvents() {
    const base = new Date();
    const mk = (addDays, h, m, title, type) => { const d = new Date(base); d.setDate(d.getDate() + addDays); d.setHours(h, m, 0, 0); return { id: `d${addDays}${h}`, title, description: type, type, startTime: d.toISOString() }; };
    return [mk(0, 11, 30, 'Accessible Web · Lab session', 'CLASS'), mk(0, 14, 0, 'Mentoring session', 'PERSONAL'), mk(1, 9, 0, 'Inclusive Design · Live studio', 'CLASS')];
  }

  function connectChat() {
    ChatSocket.onStatus((s) => { state.chatStatus = s; const badge = $('#connBadge'); if (badge) { badge.className = 'conn-badge ' + s; badge.querySelector('.lbl').textContent = statusLabel(s); } });
    ChatSocket.connect(UmbrellaApi.getToken());
    ChatSocket.subscribe('/user/queue/messages', (body) => {
      const m = parseMsg(body);
      if (!m || m.senderId == null) return;
      const peer = String(m.senderId);
      pushMessage(peer, m);
      if (state.activePeer === peer) paintDm();
      else bumpUnread(peer);
    });
    UmbrellaApi.personalHistory().then((list) => {
      if (!Array.isArray(list) || state.user.id == null) return;
      list.forEach((m) => { const peer = String(m.senderId === state.user.id ? m.recipientId : m.senderId); pushMessage(peer, m); });
      if ($('#screen-messages').classList.contains('active')) renderMessages();
    }).catch(() => {});
  }

  function statusLabel(s) {
    return { connected: 'Connected', connecting: 'Connecting', reconnecting: 'Reconnecting', failed: 'Offline', disconnected: 'Offline' }[s] || s;
  }

  function parseMsg(body) {
    try { const d = JSON.parse(body); if (d == null || typeof d.content !== 'string') return null; return { id: d.id, senderId: d.senderId ?? null, recipientId: d.recipientId ?? null, content: d.content, dateTime: d.dateTime || nowIso() }; }
    catch (e) { return null; }
  }
  function nowIso() { const d = new Date(); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`; }
  function fmtTime(v) { const d = new Date(String(v).replace(/(\.\d{3})\d+/, '$1')); if (isNaN(d.getTime())) return ''; const p = (n) => String(n).padStart(2, '0'); return `${p(d.getHours())}:${p(d.getMinutes())}`; }

  function pushMessage(peer, m) {
    const list = state.conversations[peer] || (state.conversations[peer] = []);
    if (list.some((x) => String(x.id) === String(m.id))) return;
    list.push(m);
  }
  function bumpUnread(peer) { toast('New message from ' + (state.peerNames[peer] || 'someone')); updateNotifDot(); }

  function showApp() { $('#authView').classList.add('hidden'); $('#appShell').classList.remove('hidden'); applyPrefs(); renderShell(); }
  function showAuth() { $('#appShell').classList.add('hidden'); $('#authView').classList.remove('hidden'); $('#loginForm').classList.remove('hidden'); $('#signupForm').classList.add('hidden'); }

  async function renderShell() {
    $('#screen-home').innerHTML = `<div class="loader-dots"><span></span><span></span><span></span></div>`;
    await loadData();
    renderAll();
    switchTab('home');
  }

  const clearErrors = (ids) => ids.forEach((id) => { const el = $('#' + id); if (el) el.textContent = ''; });

  function initAuth() {
    $$('[data-swap]').forEach((btn) => btn.addEventListener('click', () => {
      const to = btn.getAttribute('data-swap');
      $('#loginForm').classList.toggle('hidden', to !== 'login');
      $('#signupForm').classList.toggle('hidden', to !== 'signup');
    }));
    $('#loginBtn').addEventListener('click', doLogin);
    $('#signupBtn').addEventListener('click', doSignup);
    $$('[data-toast]').forEach((b) => b.addEventListener('click', () => toast(b.getAttribute('data-toast'))));
    [$('#loginEmail'), $('#loginPassword')].forEach((inp) => inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') doLogin(); }));
  }

  async function doLogin() {
    const email = $('#loginEmail').value, pass = $('#loginPassword').value;
    clearErrors(['loginEmailError', 'loginPasswordError', 'loginGeneralError']);
    let ok = true;
    if (!validateEmail(email)) { $('#loginEmailError').textContent = 'Enter a valid email address.'; ok = false; }
    if (!pass) { $('#loginPasswordError').textContent = 'Password is required.'; ok = false; }
    if (!ok) return;
    const btn = $('#loginBtn'); btn.disabled = true; btn.textContent = 'Signing in...';
    try { await UmbrellaApi.login(email.trim(), pass); showApp(); }
    catch (err) {
      if (err.status === 0 || /Failed to fetch|NetworkError/i.test(err.message)) { $('#loginGeneralError').textContent = 'Server unreachable, continuing in demo mode.'; UmbrellaApi.logout(); setTimeout(() => { enterOfflineMode(); showAppOffline(); }, 500); return; }
      $('#loginGeneralError').textContent = err.status === 401 ? 'Incorrect email or password.' : (err.message || 'Could not sign in.');
    } finally { btn.disabled = false; btn.textContent = 'Sign in'; }
  }

  function showAppOffline() { $('#authView').classList.add('hidden'); $('#appShell').classList.remove('hidden'); applyPrefs(); renderAll(); switchTab('home'); }

  async function doSignup() {
    const name = $('#suName').value.trim(), email = $('#suEmail').value, pass = $('#suPassword').value, neuro = $('#suNeuro').value || null;
    clearErrors(['suNameError', 'suEmailError', 'suPasswordError', 'suGeneralError']);
    let ok = true;
    if (name.length < 2) { $('#suNameError').textContent = 'Please enter your name.'; ok = false; }
    if (!validateEmail(email)) { $('#suEmailError').textContent = 'Enter a valid email address.'; ok = false; }
    if (pass.length < 6) { $('#suPasswordError').textContent = 'Use at least 6 characters.'; ok = false; }
    if (!ok) return;
    const btn = $('#signupBtn'); btn.disabled = true; btn.textContent = 'Creating...';
    try { await UmbrellaApi.register(name, email.trim(), pass, neuro); showApp(); }
    catch (err) {
      if (err.status === 409) $('#suEmailError').textContent = 'This email is already registered.';
      else if (err.status === 0 || /Failed to fetch|NetworkError/i.test(err.message)) { state.user = { id: null, name, initials: initialsOf(name) }; $('#suGeneralError').textContent = 'Server unreachable, continuing in demo mode.'; setTimeout(() => { enterOfflineMode(); showAppOffline(); }, 500); return; }
      else $('#suGeneralError').textContent = err.message || 'Could not create account.';
    } finally { btn.disabled = false; btn.textContent = 'Create account'; }
  }

  const offlineBanner = () => state.offline ? `<div class="banner offline">${svg('bolt', 16)} Demo mode — backend offline, showing sample content.</div>` : '';

  function sectionHead(title, opts = {}) {
    const key = opts.key;
    const chevron = opts.collapsible ? `<span class="chevron">${svg('caret', 20)}</span>` : '';
    const action = opts.action ? `<button class="link-btn" data-action="${opts.action}">${opts.actionLabel} ${svg('arrow', 14)}</button>` : '';
    const badge = opts.badge ? `<span class="badge">${opts.badge}</span>` : '';
    return `<div class="section-head" ${key ? `data-collapse="${key}"` : ''}>
      <div class="section-title"><span class="headline">${title}</span>${badge}</div>
      <div class="actions">${action}${chevron}</div></div>`;
  }
  const isCollapsed = (key) => !!state.collapse[key];
  const emptyText = (t) => `<p class="muted" style="text-align:center;padding:12px">${t}</p>`;

  function renderHome() {
    const el = $('#screen-home');
    const unread = state.notifications.filter((n) => n.unread).length;
    const enrolled = state.courses.filter((c) => state.enrolledIds[c.id]);
    const todays = eventsForDay(new Date());

    const notifHtml = state.notifications.length
      ? `<div class="notif-list">${state.notifications.map((n) => `
          <button class="notif ${n.unread ? 'unread' : ''}" data-notif="${n.id}">
            <span class="ic">${svg(n.icon, 18)}</span>
            <span class="body"><span class="t">${escapeHtml(n.title)}</span>${n.text ? `<span class="caption">${escapeHtml(n.text)}</span>` : ''}</span>
            ${n.time ? `<span class="caption">${n.time}</span>` : ''}</button>`).join('')}</div>`
      : emptyText('No notifications for now.');

    el.innerHTML = `
      ${offlineBanner()}
      <div class="hero">
        <div>
          <div class="eyebrow">Welcome back</div>
          <h1 class="display" style="margin-top:8px">Hello, <em>${escapeHtml(firstName())}</em>.</h1>
          <p class="muted" style="margin-top:12px;max-width:46ch">Here is your calm overview for today, one clear step at a time.</p>
        </div>
        <div class="art">${logoImg(140)}</div>
      </div>
      ${prefs.notifications ? `<div class="card ${isCollapsed('notif') ? 'collapsed' : ''}" data-section="notif">
        ${sectionHead('Notifications', { collapsible: true, key: 'notif', badge: unread || '', action: unread ? 'read-all' : '', actionLabel: 'Mark read' })}
        <div class="collapse-body"><div>${notifHtml}</div></div></div>` : ''}
      <div class="${isCollapsed('active') ? 'collapsed' : ''}" data-section="active" style="display:flex;flex-direction:column;gap:16px">
        ${sectionHead(`My courses (${enrolled.length})`, { collapsible: true, key: 'active', action: 'go-courses', actionLabel: 'View catalog' })}
        <div class="collapse-body"><div>${enrolled.length ? `<div class="module-grid">${enrolled.map(moduleCard).join('')}</div>` : emptyText('You are not enrolled in any course yet. Open the catalog to get started.')}</div></div>
      </div>
      ${prefs.focusMode ? '' : `<div class="card ${isCollapsed('today') ? 'collapsed' : ''}" data-section="today">
        ${sectionHead("Today's schedule", { collapsible: true, key: 'today' })}
        <div class="collapse-body"><div>${eventList(todays, 'today')}</div></div></div>`}
    `;
  }

  function moduleCard(c) {
    const meta = c.moduleCount != null ? `${c.moduleCount} module(s)` : escapeHtml(c.subject);
    return `<button class="module-card" data-course="${c.id}">
      <div class="module-top"><span class="module-ic">${svg('book', 22)}</span><span class="status-badge">${escapeHtml(c.subject)}</span></div>
      <div class="headline">${escapeHtml(c.title)}</div>
      ${c.description ? `<p class="caption course-desc">${escapeHtml(c.description)}</p>` : ''}
      <div class="caption" style="display:inline-flex;align-items:center;gap:5px;margin-top:auto">${svg('book', 13)} ${meta}</div></button>`;
  }

  function renderCourses() {
    const el = $('#screen-courses');
    const q = state.query.trim().toLowerCase();
    const filtered = state.courses.filter((c) => {
      let matchCat = true;
      if (state.categoryFilter === 'enrolled') matchCat = !!state.enrolledIds[c.id];
      else if (state.categoryFilter !== 'all') matchCat = c.subject === state.categoryFilter;
      const matchQ = !q || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    const categories = [{ id: 'all', name: 'All' }, { id: 'enrolled', name: 'Enrolled' }, ...state.subjects.map((s) => ({ id: s.name, name: s.name }))];
    el.innerHTML = `
      ${offlineBanner()}
      <div><div class="eyebrow">Catalog</div><h1 class="display" style="margin-top:8px">Discover your next<br /><em>knowledge.</em></h1></div>
      <div class="search-wrap">${svg('search', 20)}<input id="courseSearch" type="search" placeholder="What do you want to learn today?" value="${escapeHtml(state.query)}" aria-label="Search courses" /></div>
      <div style="display:flex;flex-direction:column;gap:14px">
        ${sectionHead('Categories', {})}
        <div class="chip-row">${categories.map((cat) => `<button class="chip ${state.categoryFilter === cat.id ? 'active' : ''}" data-cat="${escapeHtml(cat.id)}">${escapeHtml(cat.name)}</button>`).join('')}</div>
      </div>
      <div class="shortcut-row">
        <button class="shortcut" data-shortcut="recorded"><span class="ic">${svg('rec', 20)}</span><span class="tx"><span class="t">Recorded lessons</span><span class="caption">Replay your classes anytime</span></span>${svg('arrow', 18)}</button>
        <button class="shortcut" data-goto="messages"><span class="ic">${svg('msg', 20)}</span><span class="tx"><span class="t">Messages</span><span class="caption">Talk with instructors and peers</span></span>${svg('arrow', 18)}</button>
      </div>
      <div class="course-grid">${filtered.length ? filtered.map(courseCard).join('') : emptyText('No courses match your search.')}</div>`;
    animateProgress(el);
  }

  function courseCard(c) {
    const enrolled = state.enrolledIds[c.id];
    const tone = toneFor(c.subject);
    const cover = c.imageUrl ? `<img src="${escapeHtml(c.imageUrl)}" alt="" class="cover-photo cb-filtered" onerror="this.remove()" />` : logoImg(74);
    return `<div class="course-card" data-course="${c.id}">
      <div class="course-cover" style="background:linear-gradient(150deg, ${tone}, ${shade(tone)})">
        <span class="pill">${escapeHtml(c.subject)}</span>
        ${enrolled ? `<span class="enrolled">${svg('check', 12)} Enrolled</span>` : ''}
        ${cover}
      </div>
      <div class="course-body">
        <div class="t">${escapeHtml(c.title)}</div>
        <div class="d">${escapeHtml(c.description)}</div>
        <div class="course-foot"><span style="display:inline-flex;align-items:center;gap:4px">${svg('book', 13)} ${c.moduleCount != null ? `${c.moduleCount} module(s)` : escapeHtml(c.subject)}</span><span style="display:inline-flex;align-items:center;gap:4px">${svg('check', 13)} Level ${c.level}</span></div>
      </div></div>`;
  }

  function mondayOf(offset) {
    const t = new Date();
    const day = t.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    const m = new Date(t);
    m.setDate(t.getDate() + diff + offset * 7);
    m.setHours(0, 0, 0, 0);
    return m;
  }
  function selectedDate() { const d = mondayOf(state.weekOffset); d.setDate(d.getDate() + state.selectedDayIndex); return d; }
  function eventsForDay(date) {
    return state.events
      .filter((e) => new Date(e.startTime).toDateString() === date.toDateString())
      .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
  }

  function eventList(events, ctx) {
    if (!events.length) return emptyText('No events scheduled for this day.');
    return events.map((e) => {
      const d = new Date(e.startTime);
      const p = (n) => String(n).padStart(2, '0');
      return `<div class="event-card">
        <span class="et">${p(d.getHours())}:${p(d.getMinutes())}</span>
        <span class="bar"></span>
        <div class="ebody"><div class="t">${escapeHtml(e.title)}</div><div class="caption">${escapeHtml(e.description || e.type || '')}</div></div>
        <button class="edel" data-del-event="${e.id}" aria-label="Delete event">${svg('trash', 18)}</button>
      </div>`;
    }).join('<div style="height:8px"></div>');
  }

  function renderAgenda() {
    const el = $('#screen-agenda');
    const monday = mondayOf(state.weekOffset);
    const monthLabel = monday.toLocaleString('en-US', { month: 'long' });
    const weekLabel = state.weekOffset === 0 ? 'This week' : state.weekOffset < 0 ? `${Math.abs(state.weekOffset)} week(s) ago` : `In ${state.weekOffset} week(s)`;
    const today = new Date();
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday); d.setDate(monday.getDate() + i);
      return { i, wd: d.toLocaleString('en-US', { weekday: 'short' }), dn: d.getDate(), hasEvent: state.events.some((e) => new Date(e.startTime).toDateString() === d.toDateString()), isToday: d.toDateString() === today.toDateString() };
    });
    const sel = selectedDate();
    const dayEvents = eventsForDay(sel);

    el.innerHTML = `
      ${offlineBanner()}
      <div><div class="eyebrow">Planner</div><h1 class="display" style="margin-top:8px">My <em>schedule.</em></h1><p class="muted" style="margin-top:10px">Organize your studies and commitments, calmly.</p></div>
      <div class="card">
        <div class="week-strip">
          <div class="week-nav">
            <button data-week="-1" aria-label="Previous week">${svg('left', 20)}</button>
            <div class="label"><div class="m">${monthLabel}</div><div class="w">${weekLabel}</div></div>
            <button data-week="1" aria-label="Next week">${svg('right', 20)}</button>
          </div>
          <div class="week-days">${days.map((d) => `
            <button class="day-cell ${d.i === state.selectedDayIndex ? 'selected' : ''} ${d.isToday ? 'today' : ''}" data-day="${d.i}">
              <span class="wd">${d.wd}</span><span class="dn">${d.dn}</span>${d.hasEvent ? '<span class="ev-dot"></span>' : '<span style="height:6px"></span>'}
            </button>`).join('')}</div>
        </div>
      </div>
      <div class="card">
        <div class="section-head"><div class="section-title"><span class="headline">${sel.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}</span><span class="status-badge done">${dayEvents.length} events</span></div></div>
        <div style="margin-top:18px">${eventList(dayEvents, 'agenda')}</div>
      </div>
      <div class="reminder-card">
        <div class="ric">${svg('check', 24)}</div>
        <h3>New reminder</h3>
        <p>Schedule a new class or study task.</p>
        <button class="btn" id="addReminderBtn">Add now</button>
      </div>
      <div class="tip-card">
        <div class="th">${svg('bulb', 18)} AI Tutor tip</div>
        <div class="tt" id="tipText">Tap the button to get a short tip on how to organize your day.</div>
        <button class="tbtn" id="tipBtn" aria-label="Generate tip">${svg('star', 18)}</button>
      </div>`;
  }

  function renderMessages() {
    const el = $('#screen-messages');
    const enrolled = state.courses.filter((c) => state.enrolledIds[c.id]);
    const rows = state.users.map((u) => {
      const list = state.conversations[u.id] || [];
      const last = list[list.length - 1];
      return { id: u.id, name: u.name, subtitle: last ? last.content : 'Start a conversation', time: last ? fmtTime(last.dateTime) : '', has: list.length > 0 };
    }).sort((a, b) => Number(b.has) - Number(a.has) || a.name.localeCompare(b.name));

    el.innerHTML = `
      ${offlineBanner()}
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
        <h1 class="display">Messages</h1>
        <span class="conn-badge ${state.chatStatus}" id="connBadge"><span class="d"></span><span class="lbl">${statusLabel(state.chatStatus)}</span></span>
      </div>
      <div class="card" style="padding:14px 16px"><p class="caption" style="margin:0">Chat with anyone on the platform or with a course group. History loads automatically.</p></div>
      <div style="display:flex;flex-direction:column;gap:14px">
        ${sectionHead('People', {})}
        ${rows.length ? `<div style="display:flex;flex-direction:column;gap:10px">${rows.map((r) => `
          <button class="convo-row" data-peer="${r.id}">
            <span class="avatar ava">${escapeHtml(initialsOf(r.name))}</span>
            <span class="cbody"><span class="t">${escapeHtml(r.name)}</span><span class="s">${escapeHtml(r.subtitle)}</span></span>
            ${r.time ? `<span class="ct">${r.time}</span>` : ''}
          </button>`).join('')}</div>` : emptyText(state.offline ? 'Sign in online to load people.' : 'No people available yet.')}
      </div>
      <div style="display:flex;flex-direction:column;gap:14px">
        ${sectionHead('Course groups', {})}
        ${enrolled.length ? `<div style="display:flex;flex-direction:column;gap:10px">${enrolled.map((c) => `
          <button class="convo-row" data-course-chat="${c.id}">
            <span class="avatar ava course-ic">${svg('book', 20)}</span>
            <span class="cbody"><span class="t">${escapeHtml(c.title)}</span><span class="s">Course general chat</span></span>
          </button>`).join('')}</div>` : emptyText('Enroll in a course to chat with its group.')}
      </div>`;
  }

  function renderSettings() {
    const el = $('#screen-settings');
    const toggle = (id, label, desc, checked) => `
      <div class="setting-row"><div class="meta"><div class="t">${label}</div><div class="d">${desc}</div></div>
        <label class="switch"><input type="checkbox" data-pref="${id}" ${checked ? 'checked' : ''} aria-label="${label}"><span class="track"></span><span class="thumb"></span></label></div>`;
    el.innerHTML = `
      <div class="welcome-row"><div class="avatar">${escapeHtml(state.user.initials)}</div><div><div class="title">${escapeHtml(state.user.name)}</div><div class="caption">${state.offline ? 'Demo session' : 'Umbrella member'}</div></div></div>
      <div class="card">
        <div class="section-title" style="margin-bottom:14px"><span class="headline">Accessibility</span></div>
        ${toggle('highContrast', 'High contrast', 'Boost contrast for better readability.', prefs.highContrast)}
        ${toggle('focusMode', 'Focus mode', 'Hide extras and keep only what matters.', prefs.focusMode)}
        ${toggle('readAloud', 'Read aloud', 'Show a button to hear the screen content.', prefs.readAloud)}
        <div class="setting-row"><div class="meta"><div class="t">Color vision</div><div class="d">Adjust colors for color blindness.</div></div>
          <div class="select-wrap"><select data-pref="colorBlind" aria-label="Color vision mode">
            <option value="none" ${prefs.colorBlind === 'none' ? 'selected' : ''}>Off</option>
            <option value="protanopia" ${prefs.colorBlind === 'protanopia' ? 'selected' : ''}>Protanopia</option>
            <option value="deuteranopia" ${prefs.colorBlind === 'deuteranopia' ? 'selected' : ''}>Deuteranopia</option>
            <option value="tritanopia" ${prefs.colorBlind === 'tritanopia' ? 'selected' : ''}>Tritanopia</option>
            <option value="achromatopsia" ${prefs.colorBlind === 'achromatopsia' ? 'selected' : ''}>Achromatopsia</option>
          </select>${svg('caret', 16)}</div></div>
        <div class="setting-row"><div class="meta"><div class="t">Text size</div><div class="d">Scale the interface font.</div></div>
          <div class="seg" data-pref="fontSize">
            <button data-size="small" class="${prefs.fontSize === 'small' ? 'active' : ''}">Small</button>
            <button data-size="default" class="${prefs.fontSize === 'default' ? 'active' : ''}">Default</button>
            <button data-size="large" class="${prefs.fontSize === 'large' ? 'active' : ''}">Large</button>
          </div></div>
      </div>
      <div class="card">
        <div class="section-title" style="margin-bottom:14px"><span class="headline">Preferences</span></div>
        ${toggle('notifications', 'Notifications', 'Show notifications in the header.', prefs.notifications)}
        <div class="setting-row"><div class="meta"><div class="t">API endpoint</div><div class="d">${escapeHtml(UmbrellaApi.baseUrl())}</div></div><button class="btn btn-ghost" id="apiBtn">Change</button></div>
      </div>
      <button class="btn btn-outline" id="settingsLogout">Sign out</button>`;
  }

  function renderTutor() {
    const el = $('#screen-tutor');
    el.innerHTML = `
      <div class="chat-hero">
        <div class="ava">${logoImg(30)}</div>
        <div style="flex:1"><div class="name">Tutor IA Umbrella</div><div class="st">Online · adaptado às suas necessidades</div></div>
        <button class="icon-btn hbtn" id="tutorNewBtn" aria-label="New conversation">${svg('plus', 20)}</button>
      </div>
      <div class="chat-log" id="chatLog"></div>
      <div class="suggestions" id="suggestions">${UmbrellaStatic.tutorSuggestions.map((s) => `<button class="suggestion" data-suggestion="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join('')}</div>
      <div class="chat-input-bar">
        <input id="chatInput" type="text" placeholder="Digite sua pergunta..." aria-label="Mensagem para o tutor" />
        <button class="send-btn" id="chatSend" aria-label="Send">${svg('send', 20)}</button>
      </div>`;
    paintChat();
    $('#chatInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') sendChat(); });
    $('#chatSend').addEventListener('click', sendChat);
    $('#tutorNewBtn').addEventListener('click', newTutorChat);
    $$('#suggestions .suggestion').forEach((b) => b.addEventListener('click', () => { $('#chatInput').value = b.getAttribute('data-suggestion'); sendChat(); }));
  }

  function tutorGreeting() { return { role: 'bot', text: 'Olá! Sou o seu tutor da Umbrella. Pergunte o que quiser e eu respondo de forma clara e tranquila.' }; }

  async function ensureTutorChat() {
    if (state.tutorChat) return state.tutorChat;
    if (state.offline || !UmbrellaApi.isAuthenticated()) { state.tutorDemo = true; state.tutorChat = { id: 'demo', messages: [tutorGreeting()] }; return state.tutorChat; }
    try {
      const chats = await UmbrellaApi.tutorChats();
      if (Array.isArray(chats) && chats.length) {
        const c = chats[0];
        const messages = (c.messages || []).map((m) => ({ role: m.role && String(m.role).toLowerCase() === 'user' ? 'user' : 'bot', text: m.content || '' }));
        state.tutorChat = { id: String(c.id), messages: messages.length ? messages : [tutorGreeting()] };
      } else {
        const created = await UmbrellaApi.tutorNewChat('New conversation');
        state.tutorChat = { id: String(created.id), messages: [tutorGreeting()] };
      }
      state.tutorDemo = false;
    } catch (e) {
      state.tutorDemo = true;
      state.tutorChat = { id: 'demo', messages: [tutorGreeting()] };
    }
    return state.tutorChat;
  }

  async function newTutorChat() {
    if (state.offline || state.tutorDemo || !UmbrellaApi.isAuthenticated()) { state.tutorDemo = true; state.tutorChat = { id: 'demo', messages: [{ role: 'bot', text: 'Nova conversa iniciada. O que você gostaria de explorar?' }] }; paintChat(); return; }
    try { const created = await UmbrellaApi.tutorNewChat('Nova conversa'); state.tutorChat = { id: String(created.id), messages: [{ role: 'bot', text: 'Nova conversa iniciada. O que você gostaria de explorar?' }] }; paintChat(); toast('Nova conversa criada.'); }
    catch (e) { toast('Não foi possível iniciar uma nova conversa.'); }
  }

  function paintChat() {
    const log = $('#chatLog');
    if (!log) return;
    const msgs = state.tutorChat ? state.tutorChat.messages : [];
    log.innerHTML = msgs.map((m) => m.typing
      ? `<div class="msg bot"><span class="typing"><span></span><span></span><span></span></span></div>`
      : `<div class="msg ${m.role === 'user' ? 'user' : 'bot'}">${escapeHtml(m.text)}</div>`).join('');
    log.scrollTop = log.scrollHeight;
  }

  let demoReplyIndex = 0;
  async function sendChat() {
    const input = $('#chatInput');
    const text = input.value.trim();
    if (!text || state.sending) return;
    const chat = await ensureTutorChat();
    input.value = '';
    chat.messages.push({ role: 'user', text });
    chat.messages.push({ role: 'bot', typing: true });
    paintChat();
    state.sending = true;
    if (state.tutorDemo || chat.id === 'demo') {
      setTimeout(() => { chat.messages.pop(); chat.messages.push({ role: 'bot', text: UmbrellaFallback.tutorReplies[demoReplyIndex % UmbrellaFallback.tutorReplies.length] }); demoReplyIndex++; state.sending = false; paintChat(); }, 850 + Math.random() * 450);
      return;
    }
    try {
      const reply = await UmbrellaApi.tutorAsk(chat.id, text);
      chat.messages.pop();
      let replyText;
      if (typeof reply === 'string') replyText = reply;
      else if (reply && typeof reply === 'object') replyText = reply.reply || reply.text || reply.content || reply.message || JSON.stringify(reply);
      else replyText = String(reply == null ? '' : reply);
      chat.messages.push({ role: 'bot', text: replyText.trim() || 'Estou aqui. Pode reformular a pergunta?' });
    } catch (e) {
      chat.messages.pop();
      chat.messages.push({ role: 'bot', text: 'Não consegui falar com o tutor agora. Tente novamente em instantes.' });
    } finally { state.sending = false; paintChat(); }
  }

  function openDm(peerId, title, courseMode) {
    state.activePeer = courseMode ? null : peerId;
    const list = courseMode ? [] : (state.conversations[peerId] || []);
    $('#dmPanel').innerHTML = `
      <div class="dm-head">
        <span class="avatar ava">${courseMode ? svg('book', 18) : escapeHtml(initialsOf(title))}</span>
        <div><div class="headline" style="font-size:calc(16px*var(--font-scale))">${escapeHtml(title)}</div><div class="caption">${courseMode ? 'Course group' : (state.chatStatus === 'connected' ? 'Connected' : 'Connecting...')}</div></div>
        <button class="close" id="dmClose" aria-label="Close">${svg('close', 20)}</button>
      </div>
      <div class="dm-log" id="dmLog"></div>
      <div class="chat-input-bar">
        <input id="dmInput" type="text" placeholder="Type a message..." aria-label="Message" />
        <button class="send-btn" id="dmSend" aria-label="Send">${svg('send', 20)}</button>
      </div>`;
    $('#dmBackdrop').classList.add('show');
    if (!courseMode && !state.offline) UmbrellaApi.personalHistory(peerId).then((hist) => { if (Array.isArray(hist) && hist.length) { state.conversations[peerId] = []; hist.forEach((m) => pushMessage(peerId, m)); paintDm(); } }).catch(() => {});
    paintDm();
    $('#dmClose').addEventListener('click', closeDm);
    $('#dmSend').addEventListener('click', () => sendDm(peerId, courseMode, title));
    $('#dmInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') sendDm(peerId, courseMode, title); });
    $('#dmInput').focus();
  }
  function closeDm() { $('#dmBackdrop').classList.remove('show'); state.activePeer = null; renderMessages(); }

  function paintDm() {
    const log = $('#dmLog');
    if (!log) return;
    const list = state.activePeer ? (state.conversations[state.activePeer] || []) : [];
    if (!list.length) { log.innerHTML = `<div class="dm-empty">No messages yet.<br/>Say hello to start the conversation.</div>`; return; }
    log.innerHTML = list.map((m) => `<div class="msg ${Number(m.senderId) === state.user.id ? 'user' : 'bot'}">${escapeHtml(m.content)}</div>`).join('');
    log.scrollTop = log.scrollHeight;
  }

  function sendDm(peerId, courseMode, title) {
    const input = $('#dmInput');
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    if (state.offline) {
      pushMessage(peerId, { id: 'l' + Date.now(), senderId: state.user.id, recipientId: Number(peerId), content: text, dateTime: nowIso() });
      paintDm();
      setTimeout(() => { pushMessage(peerId, { id: 'r' + Date.now(), senderId: Number(peerId), recipientId: state.user.id, content: 'Thanks for your message! (demo reply)', dateTime: nowIso() }); if (state.activePeer === peerId) paintDm(); }, 900);
      return;
    }
    const dest = courseMode ? '/app/message/course' : '/app/message/user';
    const sent = ChatSocket.send(dest, JSON.stringify({ recipientId: Number(peerId), content: text }));
    if (!sent) { toast('Not connected. Message not sent.'); input.value = text; return; }
    if (!courseMode) { pushMessage(peerId, { id: 'local-' + Date.now(), senderId: state.user.id, recipientId: Number(peerId), content: text, dateTime: nowIso() }); paintDm(); }
  }

  async function generateTip() {
    const txt = $('#tipText'); if (!txt) return;
    txt.innerHTML = `<span class="typing"><span></span><span></span><span></span></span>`;
    const sel = selectedDate();
    const dayEvents = eventsForDay(sel);
    const eventsText = dayEvents.length ? dayEvents.map((e) => `${fmtTime(e.startTime)} ${e.title}`).join(', ') : 'Nenhum evento agendado.';
    if (state.offline) { setTimeout(() => { txt.textContent = 'Comece pela tarefa mais exigente num bloco curto e focado, depois faça uma pausa tranquila antes da próxima.'; }, 900); return; }
    try {
      const chat = await UmbrellaApi.tutorNewChat(`Dica de agenda ${sel.toLocaleDateString('pt-BR')}`);
      const prompt = `Minha agenda de ${sel.toLocaleDateString('pt-BR')} tem: ${eventsText}. Me dê uma dica curta (no máximo 2 frases, em português) de como organizar meu tempo e meus estudos hoje.`;
      const reply = await UmbrellaApi.tutorAsk(String(chat.id), prompt);
      txt.textContent = typeof reply === 'string' ? reply : (reply && reply.reply) || 'Mantenha um ritmo constante e descanse entre as tarefas.';
    } catch (e) { txt.textContent = 'Não foi possível carregar a dica agora. Tente novamente.'; }
  }

  function openReminderSheet() {
    const sel = selectedDate();
    const pad = (n) => String(n).padStart(2, '0');
    const dateVal = `${sel.getFullYear()}-${pad(sel.getMonth() + 1)}-${pad(sel.getDate())}`;
    $('#sheet').innerHTML = `
      <div class="sheet-grip"></div>
      <h2 class="title">New reminder</h2>
      <div class="field" style="margin-top:18px"><label>Title</label><div class="input-wrap"><input id="rmTitle" type="text" placeholder="e.g. Study linear algebra" /></div></div>
      <div class="field"><label>Description</label><div class="input-wrap"><input id="rmDesc" type="text" placeholder="Optional details" /></div></div>
      <div style="display:flex;gap:12px">
        <div class="field" style="flex:1"><label>Date</label><div class="input-wrap"><input id="rmDate" type="date" value="${dateVal}" /></div></div>
        <div class="field" style="flex:1"><label>Time</label><div class="input-wrap"><input id="rmTime" type="time" value="09:00" /></div></div>
      </div>
      <div class="field"><label>Type</label><div class="select-wrap" style="width:100%"><select id="rmType" style="width:100%"><option value="PERSONAL">Personal</option><option value="CLASS">Class</option><option value="TASK">Task</option></select>${svg('caret', 16)}</div></div>
      <button class="btn btn-primary" id="rmSave" style="margin-top:8px">Add reminder</button>`;
    $('#sheetBackdrop').classList.add('show');
    $('#rmSave').addEventListener('click', saveReminder);
  }

  async function saveReminder() {
    const title = $('#rmTitle').value.trim();
    if (!title) { toast('Please enter a title.'); return; }
    const date = $('#rmDate').value, time = $('#rmTime').value || '09:00';
    const startTime = `${date}T${time}:00`;
    const dto = { title, description: $('#rmDesc').value.trim(), startTime, type: $('#rmType').value };
    const btn = $('#rmSave'); btn.disabled = true; btn.textContent = 'Saving...';
    try {
      if (!state.offline) { await UmbrellaApi.createEvent(dto); state.events = await UmbrellaApi.listEvents().catch(() => state.events); }
      else { state.events.push({ id: 'd' + Date.now(), ...dto }); }
      toast('Reminder added.');
      closeSheet(); renderAgenda();
    } catch (e) { toast('Could not create the reminder.'); btn.disabled = false; btn.textContent = 'Add reminder'; }
  }

  async function deleteEvent(id) {
    try { if (!state.offline) await UmbrellaApi.deleteEvent(id); state.events = state.events.filter((e) => String(e.id) !== String(id)); toast('Event removed.'); renderAgenda(); renderHome(); }
    catch (e) { toast('Could not delete the event.'); }
  }

  function animateProgress(root) { requestAnimationFrame(() => $$('.progress-fill', root).forEach((f) => { f.style.width = (f.getAttribute('data-p') || 0) + '%'; })); }
  function renderAll() { renderHome(); renderCourses(); renderMessages(); renderAgenda(); renderSettings(); renderTutor(); updateNotifDot(); }
  function updateNotifDot() { $('#notifDot').classList.toggle('hidden', !state.notifications.some((n) => n.unread)); }

  function switchTab(tab) {
    $$('.tab').forEach((t) => t.classList.toggle('active', t.getAttribute('data-tab') === tab));
    const isTutor = tab === 'tutor';
    $('#scrollArea').classList.toggle('hidden', isTutor);
    $$('.screen').forEach((s) => s.classList.remove('active'));
    $('#screen-tutor').classList.toggle('active', isTutor);
    if (isTutor) ensureTutorChat().then(paintChat);
    else { const target = $('#screen-' + tab); if (target) { target.classList.add('active'); $('#scrollArea').scrollTop = 0; } if (tab === 'messages') renderMessages(); }
    $('#readAloudFab').classList.toggle('hidden', !prefs.readAloud || isTutor);
  }

  function closeSheet() { $('#sheetBackdrop').classList.remove('show'); }

  function openCourse(course) {
    state.activeCourse = course;
    Object.keys(loadedModules).forEach((k) => delete loadedModules[k]);
    renderCourseScreen(course, null, true);
    $$('.screen').forEach((s) => s.classList.remove('active'));
    $('#screen-course').classList.add('active');
    $('#scrollArea').scrollTop = 0;
    if (state.offline) { renderCourseScreen(course, demoModules(), false); return; }
    UmbrellaApi.courseDetails(course.id).then((d) => {
      if (d) {
        if (d.userDto && d.userDto.name) course.instructor = d.userDto.name;
        if (d.difficulty_level != null) course.level = d.difficulty_level;
        if (d.description) course.description = d.description;
      }
    }).catch(() => {}).finally(() => {
      UmbrellaApi.courseModules(course.id)
        .then((mods) => renderCourseScreen(course, Array.isArray(mods) ? mods : [], false))
        .catch(() => renderCourseScreen(course, [], false));
    });
  }

  function demoModules() {
    return [
      { id: 'm1', name: 'Getting started', title: 'Getting started' },
      { id: 'm2', name: 'Core concepts', title: 'Core concepts' },
      { id: 'm3', name: 'Practice and review', title: 'Practice and review' },
    ];
  }

  function renderCourseScreen(course, modules, loading) {
    const el = $('#screen-course');
    const enrolled = state.enrolledIds[course.id];
    const canView = enrolled || state.offline || UmbrellaApi.isAuthenticated();
    const tone = toneFor(course.subject);
    if (modules) modules.forEach((m) => { moduleStore[String(m.id)] = m; });
    const modsHtml = loading
      ? `<div class="loader-dots"><span></span><span></span><span></span></div>`
      : (modules && modules.length
        ? `<div class="module-list">${modules.map((m, i) => `
            <div class="accordion ${i === 0 ? 'open' : ''}" data-acc data-module="${escapeHtml(String(m.id))}">
              <button class="acc-head"><span class="acc-n">${i + 1}</span><span class="acc-t">${escapeHtml(m.name || m.title || 'Module')}</span><span class="chevron">${svg('caret', 20)}</span></button>
              <div class="acc-body"><div class="acc-inner" id="mod-${escapeHtml(String(m.id))}">${canView ? '<div class="loader-dots"><span></span><span></span><span></span></div>' : lockedBlock()}</div></div>
            </div>`).join('')}</div>`
        : emptyText('No modules available for this course yet.'));

    el.innerHTML = `
      <button class="back-btn" id="courseBack">${svg('left', 20)} Back to courses</button>
      <div class="course-hero" style="background:linear-gradient(150deg, ${tone}, ${shade(tone)})">
        ${course.imageUrl ? `<img src="${escapeHtml(course.imageUrl)}" alt="" class="cover-photo cb-filtered" onerror="this.remove()" />` : ''}
        <div class="ch-overlay"></div>
        <div class="ch-content">
          <span class="pill">${escapeHtml(course.subject)}</span>
          <h1 class="ch-title">${escapeHtml(course.title)}</h1>
          <div class="ch-meta"><span>${svg('book', 14)} ${modules ? modules.length : (course.moduleCount != null ? course.moduleCount : '—')} module(s)</span><span>${svg('check', 13)} Level ${course.level || 1}</span>${course.students != null ? `<span>${svg('star', 13)} ${course.students} student(s)</span>` : ''}</div>
        </div>
      </div>

      <div class="card">
        <div class="instructor-row">
          <span class="avatar" style="width:44px;height:44px;font-size:14px">${escapeHtml(initialsOf(course.instructor || 'Umbrella Instructor'))}</span>
          <div style="flex:1"><div class="eyebrow">Instructor</div><div class="bodym">${escapeHtml(course.instructor || 'Umbrella Instructor')}</div></div>
          <span class="status-badge">Level ${course.level || 1}</span>
        </div>
        <div style="height:16px"></div>
        <button class="btn ${enrolled ? 'btn-outline' : 'btn-primary'}" id="enrollToggle">${enrolled ? 'Leave course' : 'Enroll in course'}</button>
        ${enrolled ? `<button class="btn btn-secondary" id="courseChatBtn" style="margin-top:10px">Course group chat</button>` : ''}
      </div>

      <div class="card" style="background:var(--surface-low)">
        <div class="section-title"><span class="headline">About this course</span></div>
        <p class="muted" style="margin-top:12px">${escapeHtml(course.description)}</p>
      </div>

      <div><div class="section-title"><span class="title" style="font-size:calc(22px*var(--font-scale))">Course content</span></div>
        <p class="caption" style="margin-top:4px">${loading ? 'Loading modules...' : `${modules ? modules.length : 0} module(s) available`}</p>
      </div>
      ${modsHtml}`;
    animateProgress(el);
    const back = $('#courseBack'); if (back) back.addEventListener('click', () => switchTab('courses'));
    const enroll = $('#enrollToggle'); if (enroll) enroll.addEventListener('click', () => toggleEnroll(course, true));
    const chatBtn = $('#courseChatBtn'); if (chatBtn) chatBtn.addEventListener('click', () => { ChatSocket.subscribe(`/topic/group/${course.id}`, () => {}); openDm(course.id, course.title, true); });
    if (!loading && canView && modules && modules.length) loadModuleContent(modules[0].id);
  }

  function lockedBlock() {
    return `<div class="locked"><span class="lic">${svg('lock', 22)}</span><div class="bodym">Enrolled-only content</div><p class="caption" style="max-width:280px;margin-top:4px">Enroll in this course to unlock all lessons, activities and materials.</p></div>`;
  }

  const loadedModules = {};
  const materialStore = {};
  const moduleStore = {};

  async function loadModuleContent(moduleId) {
    const host = document.getElementById('mod-' + moduleId);
    if (!host) return;
    if (loadedModules[moduleId] === 'done') return;
    loadedModules[moduleId] = 'loading';
    host.innerHTML = '<div class="loader-dots"><span></span><span></span><span></span></div>';
    let materials = [], activities = [];
    if (state.offline) { materials = demoMaterials(); activities = demoActivities(); }
    else {
      const [mat, act] = await Promise.all([
        UmbrellaApi.moduleMaterials(moduleId).catch(() => null),
        UmbrellaApi.moduleActivities(moduleId).catch(() => null),
      ]);
      materials = Array.isArray(mat) ? mat : [];
      activities = Array.isArray(act) ? act : [];
    }
    loadedModules[moduleId] = 'done';
    const current = document.getElementById('mod-' + moduleId);
    if (!current) return;

    materials.forEach((m) => { materialStore[String(m.id)] = m; });

    const mod = moduleStore[String(moduleId)];
    const moduleDesc = mod && mod.description && mod.description.trim() ? mod.description.trim() : '';

    current.innerHTML = `
      ${moduleDesc ? `<p class="module-desc">${escapeHtml(moduleDesc)}</p>` : ''}
      <div class="acc-section"><div class="acc-label">Materials${materials.length ? ` (${materials.length})` : ''}</div>
        ${materials.length ? `<div class="material-list">${materials.map(materialRow).join('')}</div>` : `<p class="caption">No materials in this module yet.</p>`}
      </div>
      <div class="acc-section"><div class="acc-label">Activities${activities.length ? ` (${activities.length})` : ''}</div>
        ${activities.length ? activities.map(activityRow).join('') : `<p class="caption">No activities in this module yet.</p>`}
      </div>`;
  }

  function fmtSize(bytes) {
    if (!bytes) return '';
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function materialExt(m) {
    const ft = (m.fileType || '').toLowerCase().replace(/^\./, '');
    if (ft && ft !== 'video' && ft !== 'image' && ft !== 'raw') return ft;
    const type = (m.resourceType || '').toLowerCase();
    if (type === 'video') return 'mp4';
    if (type === 'image') return 'jpg';
    const m2 = (m.url || '').match(/\.([a-z0-9]{2,5})(?:\?|$)/i);
    return m2 ? m2[1].toLowerCase() : '';
  }

  function downloadFileName(m) {
    const base = (m.title || 'file').replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'file';
    const ext = materialExt(m);
    return ext ? `${base}.${ext}` : base;
  }

  function materialRow(m) {
    const type = (m.resourceType || m.fileType || 'file').toString().toLowerCase();
    const ic = type.includes('video') ? 'play' : type.includes('image') ? 'image' : 'file';
    const label = m.title || 'Material';
    const ext = materialExt(m);
    return `<div class="material-row">
      <span class="mic">${svg(ic, 18)}</span>
      <button class="mbody" data-material="${escapeHtml(String(m.id))}">
        <span class="mt">${escapeHtml(label)}</span>
        ${m.description ? `<span class="caption material-note">${escapeHtml(m.description)}</span>` : `<span class="caption">${escapeHtml(ext ? ext.toUpperCase() : type)}${m.size ? ` · ${fmtSize(m.size)}` : ''}</span>`}
      </button>
      <button class="mdl" data-download="${escapeHtml(String(m.id))}" aria-label="Download ${escapeHtml(label)}">${svg('download', 18)}</button>
    </div>`;
  }

  function openMaterial(id) {
    const m = materialStore[String(id)];
    if (!m || !m.url) { toast('This material has no file.'); return; }
    const type = (m.resourceType || '').toLowerCase();
    if (type.includes('video')) { openVideoSheet(m); return; }
    if (type.includes('image')) { openImageSheet(m); return; }
    downloadMaterial(id);
  }

  async function downloadMaterial(id) {
    const m = materialStore[String(id)];
    if (!m || !m.url) { toast('This material has no file.'); return; }
    const name = downloadFileName(m);
    toast('Preparing download...');
    try {
      const res = await fetch(m.url);
      if (!res.ok) throw new Error('fetch failed');
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = href; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(href), 4000);
    } catch (e) {
      window.open(m.url, '_blank', 'noopener');
    }
  }

  function openVideoSheet(m) {
    $('#sheet').innerHTML = `
      <div class="sheet-grip"></div>
      <h2 class="title" style="margin-bottom:14px">${escapeHtml(m.title || 'Video')}</h2>
      <video class="cb-filtered" src="${escapeHtml(m.url)}" controls playsinline style="width:100%;border-radius:16px;background:#000;max-height:58vh"></video>
      <button class="btn btn-primary" data-download="${escapeHtml(String(m.id))}" style="margin-top:16px">${svg('download', 18)} Download</button>`;
    $('#sheetBackdrop').classList.add('show');
  }

  function openImageSheet(m) {
    $('#sheet').innerHTML = `
      <div class="sheet-grip"></div>
      <h2 class="title" style="margin-bottom:14px">${escapeHtml(m.title || 'Image')}</h2>
      <img class="cb-filtered" src="${escapeHtml(m.url)}" alt="${escapeHtml(m.title || '')}" style="width:100%;border-radius:16px;max-height:58vh;object-fit:contain;background:var(--surface-low)" />
      <button class="btn btn-primary" data-download="${escapeHtml(String(m.id))}" style="margin-top:16px">${svg('download', 18)} Download</button>`;
    $('#sheetBackdrop').classList.add('show');
  }

  const activityStore = {};
  function activityRow(a) {
    activityStore[a.id] = a;
    const n = (a.questions && a.questions.length) || a.questionCount || 0;
    return `<button class="activity-row" data-activity="${escapeHtml(String(a.id))}">
      <span class="aic">${svg('pencil', 16)}</span>
      <span class="abody"><span class="mt">${escapeHtml(a.title || 'Activity')}</span><span class="caption">${n} question(s) · max ${a.maxScore || 0} pts</span></span>
      ${svg('right', 16)}
    </button>`;
  }

  function normalizeAlternatives(alts) {
    return (alts || []).map((alt) => {
      if (typeof alt === 'string') {
        const letter = (alt.match(/letter=([A-Z])/) || [])[1] || '';
        const text = (alt.match(/text=([^;]+?)(?:;|$|})/) || [])[1] || alt;
        const correct = /correct=True/i.test(alt);
        return { letter, text: text.trim(), correct };
      }
      return { letter: alt.letter || '', text: alt.text || '', correct: !!alt.correct };
    });
  }

  function openActivity(id) {
    const a = activityStore[id];
    if (!a) return;
    const questions = (a.questions || []).map((q) => ({ ...q, alts: normalizeAlternatives(q.alternatives), points: q.points || 0 }));
    const gradable = questions.filter((q) => q.alts.length > 0);

    $('#sheet').innerHTML = `
      <div class="sheet-grip"></div>
      <div class="eyebrow">Activity</div>
      <h2 class="title" style="margin-top:6px">${escapeHtml(a.title || 'Activity')}</h2>
      <p class="caption" style="margin-top:6px">${questions.length} question(s) · max ${a.maxScore || 0} pts</p>
      <div id="quizResult"></div>
      <div id="quizForm" style="display:flex;flex-direction:column;gap:18px;margin-top:20px">
        ${questions.length ? questions.map((q, qi) => `
          <div class="quiz-q" data-q="${qi}">
            <div class="bodym">${qi + 1}. ${escapeHtml(q.statement || q.text || 'Question')}</div>
            ${q.alts.length ? `<div class="quiz-alts">${q.alts.map((al, ai) => `
              <label class="quiz-alt" data-correct="${al.correct ? '1' : '0'}"><input type="radio" name="q-${qi}" value="${ai}" /><span class="qletter">${escapeHtml(al.letter || String.fromCharCode(65 + ai))}</span><span>${escapeHtml(al.text)}</span></label>`).join('')}</div>`
              : `<p class="caption" style="margin-top:6px">Open-ended question · ${q.points} pts</p>`}
          </div>`).join('') : emptyText('This activity has no questions yet.')}
      </div>
      ${gradable.length ? `<button class="btn btn-primary" id="quizSubmit" style="margin-top:22px">Submit answers</button>` : ''}`;
    $('#sheetBackdrop').classList.add('show');

    const sub = $('#quizSubmit');
    if (sub) sub.addEventListener('click', () => gradeActivity(a, questions, gradable));
  }

  function gradeActivity(a, questions, gradable) {
    let correctCount = 0, earned = 0, totalPts = 0;
    questions.forEach((q, qi) => {
      if (!q.alts.length) return;
      totalPts += q.points;
      const qEl = $(`.quiz-q[data-q="${qi}"]`);
      const chosen = qEl.querySelector('input[type="radio"]:checked');
      const alts = Array.from(qEl.querySelectorAll('.quiz-alt'));
      alts.forEach((altEl) => {
        const input = altEl.querySelector('input');
        input.disabled = true;
        const isCorrect = altEl.getAttribute('data-correct') === '1';
        const isChosen = chosen && input.value === chosen.value;
        if (isCorrect) altEl.classList.add('correct');
        if (isChosen && !isCorrect) altEl.classList.add('wrong');
      });
      const chosenCorrect = chosen && alts[Number(chosen.value)] && alts[Number(chosen.value)].getAttribute('data-correct') === '1';
      if (chosenCorrect) { correctCount += 1; earned += q.points; }
    });

    const total = gradable.length;
    const pct = total ? Math.round((correctCount / total) * 100) : 0;
    const good = pct >= 60;
    const result = $('#quizResult');
    if (result) {
      result.innerHTML = `<div class="quiz-score ${good ? 'pass' : 'fail'}">
        <span class="qs-ic">${svg(good ? 'check' : 'close', 20)}</span>
        <div><div class="bodym">${correctCount} of ${total} correct · ${earned}/${totalPts || a.maxScore || 0} pts</div>
        <div class="caption">${good ? 'Well done! You passed this activity.' : 'Keep going — review the correct answers highlighted below.'}</div></div>
      </div>`;
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    const sub = $('#quizSubmit');
    if (sub) { sub.textContent = 'Retry'; sub.className = 'btn btn-outline'; sub.style.marginTop = '22px'; sub.onclick = () => openActivity(a.id); }
  }

  function demoMaterials() {
    return [
      { id: 'dm1', title: 'Lecture slides', description: 'An overview of the module topics and goals.', resourceType: 'raw', fileType: 'pdf', url: '#', size: 824000 },
      { id: 'dm2', title: 'Intro video', resourceType: 'video', fileType: 'mp4', url: '#', size: 15200000 },
    ];
  }
  function demoActivities() {
    return [{
      id: 'da1', title: 'Warm-up quiz', maxScore: 10,
      questions: [
        { statement: 'What is Umbrella focused on?', points: 5, alternatives: [{ letter: 'A', text: 'Gaming', correct: false }, { letter: 'B', text: 'Accessible education', correct: true }, { letter: 'C', text: 'Shopping', correct: false }] },
        { statement: 'Which group does it prioritize?', points: 5, alternatives: [{ letter: 'A', text: 'Learners with disabilities', correct: true }, { letter: 'B', text: 'Only developers', correct: false }] },
      ],
    }];
  }

  async function toggleEnroll(course, inCourseScreen) {
    const was = !!state.enrolledIds[course.id];
    const btn = $('#enrollToggle');
    if (btn) { btn.disabled = true; btn.textContent = was ? 'Leaving...' : 'Enrolling...'; }
    try {
      if (!state.offline) { was ? await UmbrellaApi.unenroll(course.id) : await UmbrellaApi.enroll(course.id); }
      state.enrolledIds[course.id] = !was;
      toast(was ? 'You left the course.' : 'Enrolled successfully.');
    } catch (e) { toast('Could not update enrollment.'); }
    finally {
      renderHome(); renderCourses(); renderMessages();
      if (inCourseScreen && state.activeCourse) openCourse(state.activeCourse);
    }
  }

  let speaking = false;
  function readAloud() {
    if (!('speechSynthesis' in window)) { toast('Speech is not supported in this browser.'); return; }
    if (speaking) { speechSynthesis.cancel(); return; }
    const active = $('.screen.active');
    const text = (active ? active.innerText : document.body.innerText).slice(0, 1400);
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US';
    u.onstart = () => { speaking = true; $('#readAloudFab').classList.add('speaking'); };
    u.onend = u.onerror = () => { speaking = false; $('#readAloudFab').classList.remove('speaking'); };
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }

  function changeApi() {
    const next = window.prompt('Backend base URL', UmbrellaApi.baseUrl());
    if (next && next.trim()) { UmbrellaApi.setBase(next.trim()); toast('Endpoint updated. Reloading.'); renderShell(); }
  }

  function bindApp() {
    $('#tabBar').addEventListener('click', (e) => { const tab = e.target.closest('.tab'); if (tab) switchTab(tab.getAttribute('data-tab')); });
    $('#logoutBtn').addEventListener('click', doLogout);
    $('#notifBtn').addEventListener('click', () => switchTab('home'));
    $('#readAloudFab').addEventListener('click', readAloud);
    $('#sheetBackdrop').addEventListener('click', (e) => { if (e.target === $('#sheetBackdrop')) closeSheet(); });
    $('#dmBackdrop').addEventListener('click', (e) => { if (e.target === $('#dmBackdrop')) closeDm(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeSheet(); if ($('#dmBackdrop').classList.contains('show')) closeDm(); } });

    $('#appShell').addEventListener('click', (e) => {
      const collapseHead = e.target.closest('[data-collapse]');
      if (collapseHead && !e.target.closest('[data-action]')) {
        const key = collapseHead.getAttribute('data-collapse');
        state.collapse[key] = !state.collapse[key];
        collapseHead.closest('[data-section]').classList.toggle('collapsed', state.collapse[key]);
        return;
      }
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        const a = actionBtn.getAttribute('data-action');
        if (a === 'read-all') { state.notifications.forEach((n) => (n.unread = false)); renderHome(); updateNotifDot(); if (!state.offline) UmbrellaApi.markAllNotificationsRead().catch(() => {}); toast('All notifications marked as read.'); }
        else if (a === 'go-courses') switchTab('courses');
        return;
      }
      const goto = e.target.closest('[data-goto]');
      if (goto) { switchTab(goto.getAttribute('data-goto')); return; }
      const notif = e.target.closest('[data-notif]');
      if (notif) { const id = notif.getAttribute('data-notif'); const n = state.notifications.find((x) => String(x.id) === id); if (n) { n.unread = false; renderHome(); updateNotifDot(); if (!state.offline && typeof n.id === 'number') UmbrellaApi.markNotificationRead(n.id).catch(() => {}); if (n.type === 'MESSAGE') switchTab('messages'); else if (n.courseId) { const c = state.courses.find((x) => x.id === String(n.courseId)); if (c) openCourse(c); } } return; }
      const dlBtn = e.target.closest('[data-download]');
      if (dlBtn) { downloadMaterial(dlBtn.getAttribute('data-download')); return; }
      const matBtn = e.target.closest('[data-material]');
      if (matBtn) { openMaterial(matBtn.getAttribute('data-material')); return; }
      const actBtn = e.target.closest('[data-activity]');
      if (actBtn) { openActivity(actBtn.getAttribute('data-activity')); return; }
      const accHead = e.target.closest('.acc-head');
      if (accHead) { const acc = accHead.closest('[data-acc]'); const opening = !acc.classList.contains('open'); acc.classList.toggle('open'); const canView = state.activeCourse && (state.enrolledIds[state.activeCourse.id] || state.offline || UmbrellaApi.isAuthenticated()); if (opening && canView) loadModuleContent(acc.getAttribute('data-module')); return; }
      const courseEl = e.target.closest('[data-course]');
      if (courseEl) { const c = state.courses.find((x) => x.id === courseEl.getAttribute('data-course')); if (c) openCourse(c); return; }
      const chip = e.target.closest('[data-cat]');
      if (chip) { state.categoryFilter = chip.getAttribute('data-cat'); renderCourses(); return; }
      const shortcut = e.target.closest('[data-shortcut]');
      if (shortcut) { toast('Recorded lessons would open here.'); return; }
      const sizeBtn = e.target.closest('[data-size]');
      if (sizeBtn) { prefs.fontSize = sizeBtn.getAttribute('data-size'); savePrefs(); applyPrefs(); $$('.seg[data-pref="fontSize"] button').forEach((b) => b.classList.toggle('active', b === sizeBtn)); return; }
      const weekBtn = e.target.closest('[data-week]');
      if (weekBtn) { state.weekOffset += Number(weekBtn.getAttribute('data-week')); renderAgenda(); return; }
      const dayBtn = e.target.closest('[data-day]');
      if (dayBtn) { state.selectedDayIndex = Number(dayBtn.getAttribute('data-day')); renderAgenda(); return; }
      const delEvent = e.target.closest('[data-del-event]');
      if (delEvent) { deleteEvent(delEvent.getAttribute('data-del-event')); return; }
      const peerBtn = e.target.closest('[data-peer]');
      if (peerBtn) { const id = peerBtn.getAttribute('data-peer'); openDm(id, state.peerNames[id] || 'User', false); return; }
      const courseChat = e.target.closest('[data-course-chat]');
      if (courseChat) { const id = courseChat.getAttribute('data-course-chat'); const c = state.courses.find((x) => x.id === id); ChatSocket.subscribe(`/topic/group/${id}`, () => {}); openDm(id, c ? c.title : 'Course', true); return; }
      if (e.target.closest('#addReminderBtn')) { openReminderSheet(); return; }
      if (e.target.closest('#tipBtn')) { generateTip(); return; }
      if (e.target.closest('#apiBtn')) { changeApi(); return; }
      if (e.target.closest('#settingsLogout')) doLogout();
    });

    $('#appShell').addEventListener('input', (e) => { if (e.target.id === 'courseSearch') { state.query = e.target.value; renderCourses(); $('#courseSearch').focus(); } });
    $('#appShell').addEventListener('change', (e) => {
      const prefToggle = e.target.closest('[data-pref]');
      if (prefToggle && prefToggle.type === 'checkbox') { prefs[prefToggle.getAttribute('data-pref')] = prefToggle.checked; savePrefs(); applyPrefs(); if (['focusMode', 'notifications'].includes(prefToggle.getAttribute('data-pref'))) renderHome(); toast('Preference saved.'); }
      if (e.target.matches('select[data-pref]')) { prefs[e.target.getAttribute('data-pref')] = e.target.value; savePrefs(); applyPrefs(); toast('Preference saved.'); }
    });
  }

  function doLogout() {
    if (speaking) speechSynthesis.cancel();
    ChatSocket.disconnect();
    UmbrellaApi.logout();
    Object.assign(state, { courses: [], enrolledIds: {}, events: [], notifications: [], tutorChat: null, tutorDemo: false, offline: false, conversations: {}, users: [], activePeer: null, activeCourse: null });
    showAuth();
    switchTab('home');
  }

  initAuth();
  bindApp();
  if (UmbrellaApi.isAuthenticated()) showApp();
})();
