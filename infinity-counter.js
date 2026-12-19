(() => {
  const value = document.querySelector('#infinity-value');
  const form = document.querySelector('#countdown-code');
  const status = document.querySelector('#countdown-status');
  const secretLink = document.querySelector('.secret-link');
  const secretContent = document.querySelector('.secret-content');
  const secretWait = document.querySelector('.secret-wait');
  if (!value && !secretContent) return;

  // Hora compartida de finalización en UTC.
  const deadline = Date.parse('2026-12-20T02:00:00Z');
  const accessKey = 'zj-sorpresa-abierta-v3';
  const codeHash = '7725b7771b4f14ce16313dfa0947cb84d490d00e90ee0ad3d0688debda7a761b';
  let clockTime = Date.now();
  let clockMark = performance.now();
  let clockReady = !/^https?:$/.test(location.protocol);
  const now = () => clockTime + performance.now() - clockMark;
  const hasAccess = () => {
    try { return localStorage.getItem(accessKey) === 'abierto'; } catch { return false; }
  };
  const pad = number => String(number).padStart(2, '0');

  function render() {
    const remaining = Math.max(0, Math.ceil((deadline - now()) / 1000));
    const ready = clockReady && remaining === 0;
    const description = document.querySelector('#countdown-description');
    if (description) description.textContent = ready
      ? 'La cuenta regresiva terminó. Ingresa el código para abrir la sorpresa.'
      : 'La sorpresa estará disponible cuando termine la cuenta regresiva.';
    if (value) {
      const hours = Math.floor(remaining / 3600);
      const minutes = Math.floor(remaining / 60) % 60;
      value.textContent = pad(hours) + ':' + pad(minutes) + ':' + pad(remaining % 60);
    }
    const unlocked = ready && hasAccess();
    if (form) form.hidden = !ready || unlocked;
    if (secretLink) secretLink.hidden = !unlocked;
    if (secretContent) secretContent.hidden = !unlocked;
    if (secretWait) secretWait.hidden = unlocked;
  }

  if (form) form.addEventListener('submit', async event => {
    event.preventDefault();
    render();
    if (!clockReady || now() < deadline) return;
    const code = document.querySelector('#countdown-input').value.trim();
    let hash;
    try {
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code));
      hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    } catch {
      status.textContent = 'No se pudo verificar el código. Abre la página mediante HTTPS.';
      return;
    }
    if (hash !== codeHash) {
      status.textContent = 'Código incorrecto. Intenta de nuevo.';
      return;
    }
    try {
      localStorage.setItem(accessKey, 'abierto');
      location.href = 'sorpresa.html';
    } catch {
      status.textContent = 'Activa el almacenamiento del navegador para abrir la sorpresa.';
    }
  });

  async function syncClock() {
    if (!/^https?:$/.test(location.protocol)) return;
    try {
      const url = new URL(location.href);
      url.hash = '';
      url.searchParams.set('_reloj', String(Date.now()));
      const sent = performance.now();
      const response = await fetch(url, { method: 'HEAD', cache: 'no-store' });
      const received = performance.now();
      const serverDate = Date.parse(response.headers.get('Date') || '');
      const age = Number(response.headers.get('Age') || 0);
      if (response.ok && Number.isFinite(serverDate) && Number.isFinite(age)) {
        clockTime = serverDate + age * 1000 + 500 + (received - sent) / 2;
        clockMark = received;
      }
    } catch {
      // Si el servidor no ofrece hora, se utiliza la del dispositivo.
    } finally {
      clockReady = true;
      render();
    }
  }

  render();
  syncClock();
  setInterval(render, 250);
  setInterval(syncClock, 300000);
  window.addEventListener('storage', render);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { render(); syncClock(); }
  });
})();
