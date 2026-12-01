const UmbrellaApi = (function () {
  const DEFAULT_BASE = 'https://umbrella-api-bw2t.onrender.com/api';
  const TOKEN_KEY = 'umbrella_web_token';
  const USER_KEY = 'umbrella_web_user';

  function resolveBase() {
    const stored = localStorage.getItem('umbrella_web_api');
    if (stored) return stored.replace(/\/+$/, '');
    return DEFAULT_BASE;
  }

  let baseUrl = resolveBase();

  function setBase(url) {
    baseUrl = url.replace(/\/+$/, '');
    localStorage.setItem('umbrella_web_api', baseUrl);
  }

  function getToken() { return localStorage.getItem(TOKEN_KEY); }
  function setToken(t) { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); }

  function getUser() {
    try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null'); } catch (e) { return null; }
  }
  function setUser(u) { u ? localStorage.setItem(USER_KEY, JSON.stringify(u)) : localStorage.removeItem(USER_KEY); }

  async function request(method, path, body, isPublic) {
    const headers = {};
    const token = getToken();
    if (token && !isPublic) headers.Authorization = token.startsWith('Bearer ') ? token : `Bearer ${token}`;

    const opts = { method, headers };
    if (body !== undefined && body !== null) {
      headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }

    const res = await fetch(`${baseUrl}/${path}`, opts);
    const text = await res.text();
    let data = null;
    if (text) { try { data = JSON.parse(text); } catch (e) { data = text; } }

    if (!res.ok) {
      const err = new Error((data && data.message) || `Request failed (${res.status})`);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  const get = (p, pub) => request('GET', p, null, pub);
  const post = (p, b, pub) => request('POST', p, b || {}, pub);
  const del = (p, pub) => request('DELETE', p, null, pub);

  async function login(email, password) {
    const res = await post('auth/login', { email, password }, true);
    setToken(res.accessToken);
    setUser({ id: res.userId, name: res.name, email: res.email, roles: res.roles || [] });
    return res;
  }

  async function register(name, email, password, neurodivergence) {
    const res = await post('auth/register', { name, email, password, neurodivergence: neurodivergence || null }, true);
    setToken(res.accessToken);
    setUser({ id: res.userId, name: res.name, email: res.email, roles: res.roles || [] });
    return res;
  }

  function logout() { setToken(null); setUser(null); }
  function isAuthenticated() { return !!getToken(); }

  const listCourses = (search) => get(`public/courses/list${search ? `?search=${encodeURIComponent(search)}` : ''}`, true);
  const listSubjects = () => get('public/courses/subjects', true);
  const listEnrolled = () => get('public/courses/errolment');
  const courseDetails = (id) => get(`public/courses/${id}`, true);
  const courseModules = (id) => get(`public/courses/${id}/modules`, true);
  const enroll = (id) => post(`public/courses/${id}/enroll`);
  const unenroll = (id) => del(`public/courses/${id}/enroll`);

  const tutorChats = () => get('public/tutor/chats');
  const tutorNewChat = (title) => post(`public/tutor/chat?title=${encodeURIComponent(title)}`);
  const tutorAsk = (chatId, ask) => post(`public/tutor/chat/${chatId}/ask?ask=${encodeURIComponent(ask)}`);
  const tutorDeleteChat = (chatId) => del(`public/tutor/chat/${chatId}`);

  const listEvents = () => get('schedule');
  const createEvent = (dto) => post('schedule', dto);
  const deleteEvent = (id) => del(`schedule/${id}`);

  const moduleMaterials = (moduleId) => get(`logged/storage/module/${moduleId}`).catch(() => get(`public/storage/module/${moduleId}`));
  const moduleActivities = (moduleId) => get(`public/courses/modules/${moduleId}/activities`, true);

  const listUsers = () => get('public/users/list', true);
  const personalHistory = (peerId) => get(peerId ? `logged/messages/personal/${peerId}` : 'logged/messages/personal');

  const listNotifications = () => get('logged/notifications');
  const markNotificationRead = (id) => post(`logged/notifications/${id}/read`);
  const markAllNotificationsRead = () => post('logged/notifications/read-all');

  function socketUrl() {
    const base = baseUrl.replace(/\/+$/, '').replace(/\/api$/, '');
    return `${base.replace(/^http/, 'ws')}/ws/websocket`;
  }

  return {
    setBase, baseUrl: () => baseUrl, socketUrl, getToken, getUser, isAuthenticated, logout,
    login, register,
    listCourses, listSubjects, listEnrolled, courseDetails, courseModules, enroll, unenroll,
    moduleMaterials, moduleActivities,
    tutorChats, tutorNewChat, tutorAsk, tutorDeleteChat,
    listEvents, createEvent, deleteEvent,
    listUsers, personalHistory,
    listNotifications, markNotificationRead, markAllNotificationsRead,
  };
})();
