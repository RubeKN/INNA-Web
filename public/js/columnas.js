/* Columnas de la portada (Tema Papel).
   La imagen de las llamas en columnas se dibuja sin su cielo: cada columna es una torre
   sobre el papel. El contenido de cada torre baja o sube en pasos de un bloque, como un
   rodillo, y la altura cambia de a un bloque. Cada tanto todas vuelven a su lugar y la
   imagen queda armada unos segundos. Con movimiento reducido se dibuja quieta y armada. */
(() => {
  const cv = document.querySelector('[data-columnas]');
  if (!cv || !cv.getContext) return;
  const ctx = cv.getContext('2d');

  // Medidas de la imagen original: [x inicial, x final, alto donde empieza la torre]
  const W = 1617, H = 955;
  const COLS = [[0,38,297],[38,108,187],[108,160,0],[160,180,0],[180,208,0],[208,278,0],[278,292,0],[292,362,0],[362,414,0],[414,452,0],[452,480,0],[480,500,0],[500,520,0],[520,548,0],[548,586,25],[586,624,106],[624,720,234],[720,772,250],[772,810,197],[810,906,140],[906,926,106],[926,946,121],[946,984,152],[984,998,192],[998,1012,223],[1012,1050,224],[1050,1088,160],[1088,1158,24],[1158,1196,0],[1196,1234,0],[1234,1272,0],[1272,1292,0],[1292,1306,0],[1306,1326,0],[1326,1378,0],[1378,1398,0],[1398,1426,0],[1426,1440,0],[1440,1510,118],[1510,1530,248],[1530,1550,302],[1550,1617,352]];
  const B = 48;            // un bloque, en píxeles de la imagen
  const ARMAR_CADA = 15;   // segundos entre una imagen armada y la siguiente
  const QUIETA = 3.2;      // segundos que queda armada

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const inOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const rnd = (a, b) => a + Math.random() * (b - a);

  const img = new Image();
  img.decoding = 'async';
  img.src = cv.dataset.src;

  // Estado de cada torre: desplazamiento del contenido y cambio de altura (en bloques)
  const S = COLS.map(([, , top], i) => ({
    L: H - top,
    off: Math.round(rnd(-4, 4)) * B, from: 0, to: 0,
    dh: Math.round(rnd(-2, 1)), dhFrom: 0, dhTo: 0,
    t0: 0, dur: 0, espera: rnd(.1, 1.4), i
  }));
  S.forEach(s => { s.from = s.to = s.off; s.dhFrom = s.dhTo = s.dh; });

  let ancho = 0, alto = 0, sx = 1, sy = 1, ox = 0, Y0 = 0;
  function medir() {
    const dpr = Math.min(1.75, window.devicePixelRatio || 1);
    const r = cv.getBoundingClientRect();
    ancho = Math.max(1, Math.round(r.width * dpr));
    alto = Math.max(1, Math.round(r.height * dpr));
    cv.width = ancho; cv.height = alto;
    // En pantallas angostas se muestra la mitad central, para que las columnas no queden finitas
    const visible = r.width < 700 ? W * .5 : W;
    sx = ancho / visible;
    ox = (ancho - W * sx) / 2;
    Y0 = -3 * B;                       // margen arriba para que las torres puedan crecer
    sy = alto / (H - Y0);
  }

  // Dibuja una torre: el contenido entre su alto y el piso, con vuelta, desplazado "off"
  function torre(c, s) {
    const [x0, x1, top] = c;
    const w = x1 - x0;
    const arriba = Math.max(Y0, top - s.dh * B);
    const Ld = H - arriba;
    const dx = Math.round(ox + x0 * sx), dw = Math.round(ox + x1 * sx) - dx + 1;
    let y = 0;
    while (y < Ld - .5) {
      const fuente = (((y - s.off) % s.L) + s.L) % s.L;
      const tramo = Math.min(s.L - fuente, Ld - y);
      const dy = (arriba + y - Y0) * sy;
      ctx.drawImage(img, x0, top + fuente, w, tramo, dx, dy, dw, tramo * sy + 1);
      y += tramo;
    }
    // bloques: líneas finas que viajan con el contenido
    ctx.fillStyle = 'rgba(255, 229, 183, .14)';
    const fase = ((s.off % B) + B) % B;
    for (let yy = fase; yy < Ld; yy += B) ctx.fillRect(dx, (arriba + yy - Y0) * sy, dw, 1);
    // borde superior de la torre, para que se lea la figura
    ctx.fillStyle = 'rgba(255, 229, 183, .55)';
    ctx.fillRect(dx, (arriba - Y0) * sy, dw, Math.max(1, 1.5 * sy));
  }

  function dibujar() {
    ctx.clearRect(0, 0, ancho, alto);
    for (let i = 0; i < COLS.length; i++) torre(COLS[i], S[i]);
  }

  // Elige el próximo movimiento de una torre. Las vecinas tienden a ir para el mismo lado.
  function mover(s, t) {
    const campo = Math.sin(t * .23 + s.i * .32) + Math.sin(t * .11 - s.i * .17);
    const dir = campo + rnd(-.9, .9) > 0 ? 1 : -1;
    s.from = s.off; s.to = s.off + dir * Math.ceil(rnd(.2, 3)) * B;
    s.dhFrom = s.dh;
    s.dhTo = Math.random() < .35 ? Math.max(-2, Math.min(3, s.dh + (Math.random() < .5 ? -1 : 1))) : s.dh;
    s.t0 = t; s.dur = rnd(1.1, 2.1); s.espera = rnd(.15, 1.1);
  }

  let inicio = null, armando = false, armadaHasta = 0, proximoArmado = 4;
  function armar(t) {
    armando = true;
    S.forEach(s => {
      const vueltas = Math.round(s.off / s.L);
      s.from = s.off; s.to = vueltas * s.L;
      s.dhFrom = s.dh; s.dhTo = 0;
      s.t0 = t + (COLS[s.i][0] / W) * 1.1;      // se arma de izquierda a derecha
      s.dur = 1.6; s.espera = 0;
    });
    armadaHasta = t + 1.1 + 1.6 + QUIETA;
  }

  function paso(now) {
    if (!visible) { raf = 0; return; }
    if (inicio === null) inicio = now;
    const t = (now - inicio) / 1000;
    if (!armando && t >= proximoArmado) armar(t);
    if (armando && t >= armadaHasta) {
      armando = false; proximoArmado = t + ARMAR_CADA;
      S.forEach(s => { s.off = s.from = s.to = s.off % s.L; s.t0 = t; s.dur = 0; s.espera = rnd(0, .8); });
    }
    for (const s of S) {
      const u = s.dur ? Math.min(1, Math.max(0, (t - s.t0) / s.dur)) : 1;
      const e = inOut(u);
      s.off = s.from + (s.to - s.from) * e;
      s.dh = s.dhFrom + (s.dhTo - s.dhFrom) * e;
      if (!armando && u >= 1 && t >= s.t0 + s.dur + s.espera) mover(s, t);
    }
    dibujar();
    raf = requestAnimationFrame(paso);
  }

  function quieta() {
    S.forEach(s => { s.off = 0; s.dh = 0; });
    dibujar();
  }

  let visible = false, raf = 0;
  function arrancar() {
    if (reduce.matches) { quieta(); return; }
    if (visible && !raf) raf = requestAnimationFrame(paso);
  }

  img.decode().then(() => {
    medir();
    if (reduce.matches) quieta(); else dibujar();
    new ResizeObserver(() => { medir(); if (reduce.matches || !raf) dibujar(); }).observe(cv);
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) arrancar();
    }).observe(cv);
    reduce.addEventListener('change', () => { if (reduce.matches) { cancelAnimationFrame(raf); raf = 0; quieta(); } else arrancar(); });
  }).catch(() => cv.remove());
})();
