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
    ['Postales de Veracruz', `${homePath}#veracruz`],
    ['La playita', 'playa.html'],
    ['Animalitos', 'animalitos.html'],
    ['Videos', 'videos.html'],
    ['Mundo Skullgirls', 'skullgirls.html'],
    ['Más recuerdos', 'nuestros-recuerdos.html'],
    ['Próximamente', 'proximamente.html']
  ];

  nav.id = 'site-menu-links';
  nav.classList.add('site-menu-links');
  nav.setAttribute('aria-label', 'Enlaces a las páginas y secciones');
  nav.replaceChildren(...links.map(([label, href]) => {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    return link;
  }));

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
