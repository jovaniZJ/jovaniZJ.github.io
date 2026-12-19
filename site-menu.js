(() => {
  const header = document.querySelector('.site-header');
  const nav = header?.querySelector('nav');
  if (!header || !nav) return;

  const currentPage = location.pathname.split('/').pop().toLowerCase();
  const isHome = currentPage === '' || currentPage === 'index.html';
  const homePath = isHome ? '' : 'index.html';
  const links = [
    ['Inicio', `${homePath}#inicio`],
    ['Calendario de adviento navideño', `${homePath}#recuerdos`],
    ['Videos', 'videos.html'],
    ['Más recuerdos', 'nuestros-recuerdos.html'],
    ['Postales de Veracruz', `${homePath}#veracruz`],
    ['La playita', 'playa.html'],
    ['Animalitos', 'animalitos.html'],
    ['Mundo Skullgirls', 'skullgirls.html'],
    ['Próximamente', 'proximamente.html']
  ];

  nav.id = 'site-menu-links';
  nav.classList.add('site-menu-links');
  nav.setAttribute('aria-label', 'Enlaces a las páginas y secciones');
  let upcomingLink = null;
  let menuMode = '';
  function renderMenu() {
    const isOpen = key => { try { return localStorage.getItem(key) === 'abierto'; } catch { return false; } };
    const secretPage =
      (currentPage === 'proximamente.html' && isOpen('zj-proximamente-desbloqueada-v6')) ||
      (currentPage === 'sorpresa.html' && isOpen('zj-sorpresa-abierta-v3')) ||
      (currentPage === 'dinosaurios.html' && isOpen('zj-valle-dinosaurios-abierto-v3'));
    const mode = secretPage ? 'secret' : 'normal';
    if (menuMode === mode) return;
    menuMode = mode;
    const secretLinks = [
      ['Inicio', 'index.html#inicio'],
      ['Sala de campeones', 'proximamente.html'],
      ['Sorpresa del contador', 'sorpresa.html'],
      ['Valle de dinosaurios', 'dinosaurios.html']
    ];
    const visibleLinks = secretPage ? secretLinks.filter(([, href]) => href !== currentPage) : links;
    nav.replaceChildren(...visibleLinks.map(([label, href]) => {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      return link;
    }));
    upcomingLink = nav.querySelector('a[href="proximamente.html"]');
  }
  function updateSecretLink() {
    renderMenu();
    if (!upcomingLink) return;
    let unlocked = false;
    try { unlocked = localStorage.getItem('zj-proximamente-desbloqueada-v6') === 'abierto'; } catch {}
    upcomingLink.textContent = unlocked ? '🏆' : 'Próximamente';
    if (unlocked) {
      upcomingLink.setAttribute('aria-label', 'Abrir la Sala de campeones');
      upcomingLink.title = 'Sala de campeones';
    } else {
      upcomingLink.removeAttribute('aria-label');
      upcomingLink.removeAttribute('title');
    }
  }
  updateSecretLink();
  window.addEventListener('proximamente-desbloqueada', updateSecretLink);
  window.addEventListener('storage', updateSecretLink);

  const button = document.createElement('button');
  button.className = 'menu-toggle';
  button.type = 'button';
  button.setAttribute('aria-label', 'Abrir menú');
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', nav.id);
  button.innerHTML = '<span></span><span></span><span></span>';
  header.append(button);

  function closeMenu() {
    header.classList.remove('is-menu-open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Abrir menú');
  }

  button.addEventListener('click', () => {
    const isOpen = header.classList.toggle('is-menu-open');
    button.setAttribute('aria-expanded', String(isOpen));
    button.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('click', event => { if (!header.contains(event.target)) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
})();
