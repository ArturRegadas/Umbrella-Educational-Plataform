const ChatSocket = (function () {
  const NULL = String.fromCharCode(0);
  const MAX_ATTEMPTS = 5;
  const MAX_DELAY = 15000;

  let socket = null;
  let token = null;
  let status = 'disconnected';
  let attempts = 0;
  let manualClose = false;
  let reconnectTimer = null;
  let nextId = 0;

  const subscriptions = new Map();
  const statusListeners = new Set();

  function setStatus(next) {
    if (status === next) return;
    status = next;
    statusListeners.forEach((fn) => fn(next));
  }

  function buildFrame(command, headers = {}, body = '') {
    const lines = Object.entries(headers).map(([k, v]) => `${k}:${v}`);
    return `${[command, ...lines].join('\n')}\n\n${body}${NULL}`;
  }

  function unescapeHeader(value) {
    return value.replace(/\\(n|r|c|\\)/g, (_, code) => (code === 'n' ? '\n' : code === 'r' ? '\r' : code === 'c' ? ':' : '\\'));
  }

  function parseFrames(data) {
    const frames = [];
    data.split(NULL).forEach((chunk) => {
      const text = chunk.replace(/^[\r\n]+/, '');
      if (!text) return;
      const sep = text.indexOf('\n\n');
      const head = sep === -1 ? text : text.slice(0, sep);
      const body = sep === -1 ? '' : text.slice(sep + 2);
      const [command, ...headerLines] = head.split('\n');
      const headers = {};
      headerLines.forEach((line) => {
        const colon = line.indexOf(':');
        if (colon === -1) return;
        const key = line.slice(0, colon).trim();
        if (key && !(key in headers)) headers[key] = unescapeHeader(line.slice(colon + 1).replace(/\r$/, ''));
      });
      frames.push({ command: command.trim(), headers, body });
    });
    return frames;
  }

  function sendFrame(command, headers = {}, body = '') {
    if (socket && socket.readyState === 1) socket.send(buildFrame(command, headers, body));
  }

  function sendSubscribe(destination, sub) {
    sendFrame('SUBSCRIBE', { id: sub.id, destination });
  }

  function handleData(data) {
    parseFrames(data).forEach((frame) => {
      if (frame.command === 'CONNECTED') {
        attempts = 0;
        setStatus('connected');
        subscriptions.forEach((sub, destination) => sendSubscribe(destination, sub));
      } else if (frame.command === 'MESSAGE') {
        const sub = Array.from(subscriptions.values()).find((s) => s.id === frame.headers.subscription);
        if (sub) sub.listeners.forEach((fn) => fn(frame.body));
      }
    });
  }

  function scheduleReconnect() {
    if (!token) { setStatus('disconnected'); return; }
    attempts += 1;
    if (attempts > MAX_ATTEMPTS) { setStatus('failed'); return; }
    setStatus('reconnecting');
    const delay = Math.min(2000 * Math.pow(2, attempts - 1), MAX_DELAY);
    reconnectTimer = setTimeout(openSocket, delay);
  }

  function openSocket() {
    reconnectTimer = null;
    if (!token) { setStatus('disconnected'); return; }
    if (attempts === 0) setStatus('connecting');
    let ws;
    try { ws = new WebSocket(UmbrellaApi.socketUrl()); }
    catch (e) { setStatus('failed'); return; }
    socket = ws;

    ws.onopen = () => {
      if (ws !== socket) return;
      sendFrame('CONNECT', { 'accept-version': '1.2', 'heart-beat': '0,0', Authorization: `Bearer ${token}` });
    };
    ws.onmessage = (event) => {
      if (ws !== socket || typeof event.data !== 'string') return;
      handleData(event.data);
    };
    ws.onclose = () => {
      if (ws !== socket) return;
      socket = null;
      if (manualClose) setStatus('disconnected');
      else scheduleReconnect();
    };
    ws.onerror = () => {};
  }

  function closeSocket() {
    if (reconnectTimer) clearTimeout(reconnectTimer);
    reconnectTimer = null;
    const current = socket;
    socket = null;
    if (current) {
      if (current.readyState === 1) current.send(buildFrame('DISCONNECT'));
      current.close();
    }
  }

  return {
    connect(accessToken) {
      if (!accessToken) return;
      if (accessToken === token && socket) return;
      closeSocket();
      token = accessToken.replace(/^Bearer\s+/i, '');
      manualClose = false;
      attempts = 0;
      openSocket();
    },
    disconnect() {
      manualClose = true;
      token = null;
      closeSocket();
      subscriptions.clear();
      setStatus('disconnected');
    },
    retry() {
      if (!token || socket || status === 'connected') return;
      manualClose = false;
      attempts = 0;
      openSocket();
    },
    subscribe(destination, listener) {
      let sub = subscriptions.get(destination);
      if (!sub) {
        sub = { id: `sub-${nextId++}`, listeners: new Set() };
        subscriptions.set(destination, sub);
        if (status === 'connected') sendSubscribe(destination, sub);
      }
      sub.listeners.add(listener);
      const current = sub;
      return () => {
        current.listeners.delete(listener);
        if (current.listeners.size === 0 && subscriptions.get(destination) === current) {
          subscriptions.delete(destination);
          if (status === 'connected') sendFrame('UNSUBSCRIBE', { id: current.id });
        }
      };
    },
    send(destination, body) {
      if (status !== 'connected') return false;
      sendFrame('SEND', { destination, 'content-type': 'application/json' }, body);
      return true;
    },
    getStatus: () => status,
    onStatus(listener) { statusListeners.add(listener); return () => statusListeners.delete(listener); },
  };
})();
