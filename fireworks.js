function lanzarFuegosArtificiales() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lienzo = document.createElement('canvas');
  lienzo.setAttribute('aria-hidden', 'true');
  Object.assign(lienzo.style, { position: 'fixed', inset: '0', width: '100%', height: '100%', pointerEvents: 'none', zIndex: '1000' });
  const contexto = lienzo.getContext('2d');
  if (!contexto) return;
  document.body.append(lienzo);
  let ancho, alto;
  function ajustar() {
    ancho = innerWidth;
    alto = innerHeight;
    const escala = Math.min(devicePixelRatio || 1, 2);
    lienzo.width = ancho * escala;
    lienzo.height = alto * escala;
    contexto.setTransform(escala, 0, 0, escala, 0, 0);
  }
  ajustar();
  window.addEventListener('resize', ajustar);
  const colores = ['#ffe39a', '#f6b83c', '#fff4cf', '#f67a75', '#91dfd5'];
  const explosiones = [
    [0, .25, .3], [350, .72, .24], [700, .5, .39], [1050, .18, .47], [1400, .82, .44]
  ];
  const particulas = [];
  function explotar(x, y) {
    for (let i = 0; i < 75; i++) {
      const angulo = Math.random() * Math.PI * 2;
      const velocidad = 75 + Math.random() * 175;
      particulas.push({ x, y, anteriorX: x, anteriorY: y, vx: Math.cos(angulo) * velocidad, vy: Math.sin(angulo) * velocidad, edad: 0, vida: .8 + Math.random() * 1.2, color: colores[Math.floor(Math.random() * colores.length)] });
    }
  }
  const inicio = performance.now();
  let ultimo = inicio, siguiente = 0;
  function animar(ahora) {
    const transcurrido = ahora - inicio;
    const paso = Math.min((ahora - ultimo) / 1000, .04);
    ultimo = ahora;
    while (siguiente < explosiones.length && transcurrido >= explosiones[siguiente][0]) {
      const [, x, y] = explosiones[siguiente++];
      explotar(ancho * x, alto * y);
    }
    contexto.clearRect(0, 0, ancho, alto);
    for (let i = particulas.length - 1; i >= 0; i--) {
      const p = particulas[i];
      p.edad += paso;
      if (p.edad >= p.vida) { particulas.splice(i, 1); continue; }
      p.anteriorX = p.x; p.anteriorY = p.y;
      p.vx *= 1 - .8 * paso; p.vy += 110 * paso;
      p.x += p.vx * paso; p.y += p.vy * paso;
      contexto.globalAlpha = 1 - p.edad / p.vida;
      contexto.strokeStyle = p.color;
      contexto.lineWidth = 2.5;
      contexto.beginPath(); contexto.moveTo(p.anteriorX, p.anteriorY); contexto.lineTo(p.x, p.y); contexto.stroke();
    }
    contexto.globalAlpha = 1;
    if (transcurrido < 3800 && (siguiente < explosiones.length || particulas.length)) requestAnimationFrame(animar);
    else { lienzo.remove(); window.removeEventListener('resize', ajustar); }
  }
  requestAnimationFrame(animar);
}

window.lanzarFuegosArtificiales = lanzarFuegosArtificiales;
