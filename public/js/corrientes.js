/* Corrientes de fuego: dos hilos de gas que se trenzan, se mueven solos y se corren al pasar el puntero.
   Se dibujan a baja resolución en un <canvas data-corrientes> y el CSS los difumina.
   data-paleta: "papel" (azul noche y naranja, para fondo claro) o "fuego" (violeta, naranja y ámbar, para fondo negro).
   data-lugar: "portada" (cruzan el centro en diagonal) o "cierre" (pasan por abajo, lejos del texto). */
(function () {
  "use strict";
  const lienzos = document.querySelectorAll("canvas[data-corrientes]");
  if (!lienzos.length) return;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PALETAS = {
    papel: [[18, 26, 43], [38, 52, 88], [115, 63, 103], [232, 102, 73], [255, 182, 83]],
    fuego: [[115, 63, 103], [148, 90, 140], [232, 102, 73], [255, 182, 83], [255, 205, 134]]
  };
  const LUGARES = {
    portada: { y0: .8, inc: .5, r: [.06, .055], h: [.26, .4], A: .075, f: 1.35, alfa: 205 },
    cierre: { y0: 1.05, inc: .55, r: [.07, .06], h: [.28, .42], A: .07, f: 1.2, alfa: 225 }
  };

  function hilo(n, o, i2) {
    return Array.from({ length: n }, (_, i) => ({
      u0: i / n * 1.25, k: i * .37, x: i / n, y: o.y0 - i / n * o.inc, vx: 0, vy: 0,
      r: o.r[i2], h: o.h[i2] * (.8 + .4 * Math.sin(i * .9) ** 2), A: o.A, f: o.f, ph: i2 ? Math.PI : 0, off: i2 ? -.01 : .01,
      y0: o.y0, inc: o.inc
    }));
  }

  lienzos.forEach(lienzo => {
    const zona = lienzo.parentElement;
    const pal = PALETAS[lienzo.dataset.paleta] || PALETAS.papel;
    const base = LUGARES[lienzo.dataset.lugar] || LUGARES.portada;
    // En pantallas verticales (celular) la corriente es más fina y menos empinada, para no tapar el texto
    const lug = zona.clientWidth < zona.clientHeight
      ? Object.assign({}, base, { r: base.r.map(r => r * .55), A: base.A * .6, inc: base.inc * .45, y0: base.y0 - .08 })
      : base;
    const gotas = hilo(42, lug, 0).concat(hilo(42, lug, 1));
    const cx = lienzo.getContext("2d");
    const ptr = { x: -9, y: -9, vx: 0, vy: 0, en: false };
    const t0 = performance.now();
    let W = 0, H = 0, img = null, visible = false, andando = false;

    const color = v => {
      const t = Math.min(v, .999) * (pal.length - 1), i = Math.floor(t), f = t - i, a = pal[i], b = pal[i + 1];
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
    };
    const medir = () => {
      const paso = zona.clientWidth > 900 ? 9 : 7;
      W = Math.max(40, Math.ceil(zona.clientWidth / paso)); H = Math.max(30, Math.ceil(zona.clientHeight / paso));
      lienzo.width = W; lienzo.height = H; img = cx.createImageData(W, H);
    };
    new ResizeObserver(() => { medir(); if (quieto) dibujar(0); }).observe(zona);
    medir();

    zona.addEventListener("pointermove", e => {
      const r = zona.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      if (ptr.en) { ptr.vx = x - ptr.x; ptr.vy = y - ptr.y; }
      ptr.x = x; ptr.y = y; ptr.en = true;
      if (quieto) dibujar((performance.now() - t0) / 1000);
    });
    zona.addEventListener("pointerleave", () => { ptr.en = false; ptr.x = ptr.y = -9; });

    function mover(t) {
      const asp = zona.clientWidth / zona.clientHeight;
      for (const g of gotas) {
        const u = ((g.u0 + t * .018) % 1.25) - .12;
        const hx = u, hy = g.y0 - u * g.inc + g.off + g.A * Math.sin(u * g.f * 6.283 - t * .9 + g.ph) + .012 * Math.sin(t * .7 + g.k);
        const dx = (g.x - ptr.x) * asp, dy = g.y - ptr.y, d = Math.hypot(dx, dy) + .0001, R = .18;
        if (d < R) {                                   // el puntero sopla y arrastra
          const k = (1 - d / R) ** 2;
          g.vx += dx / d / asp * k * .0035 + ptr.vx * k * .1;
          g.vy += dy / d * k * .0035 + ptr.vy * k * .1;
        }
        const sp = Math.hypot(g.vx, g.vy);
        if (sp > .012) { g.vx *= .012 / sp; g.vy *= .012 / sp; }
        if (Math.abs(hx - g.x) > .5) { g.x = hx; g.y = hy; }   // la que da la vuelta reaparece sin cruzar
        g.vx += (hx - g.x) * .012; g.vy += (hy - g.y) * .012;
        g.vx *= .92; g.vy *= .92; g.x += g.vx; g.y += g.vy;
      }
      ptr.vx *= .8; ptr.vy *= .8;
    }

    function dibujar(t) {
      const d = img.data, ar = W / H;
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
        let x = i / W, y = j / H;
        x += .018 * Math.sin(y * 7 + t * .7); y += .018 * Math.cos(x * 6 - t * .55);
        let s = 0;
        for (let n = 0; n < gotas.length; n++) {
          const g = gotas[n], dx = (x - g.x) * ar, dy = y - g.y, q = (dx * dx + dy * dy) / (g.r * g.r);
          if (q < 9) s += g.h * Math.exp(-q);
        }
        const o = (j * W + i) * 4, a = Math.min(1, Math.max(0, (s - .04) / .5));
        if (a <= 0) { d[o + 3] = 0; continue; }
        const c = color(Math.min(1, s * .9));
        d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = a * lug.alfa;
      }
      cx.putImageData(img, 0, 0);
    }

    function cuadro(now) {
      if (!visible || document.hidden) { andando = false; return; }
      const t = (now - t0) / 1000;
      mover(t); dibujar(t);
      requestAnimationFrame(cuadro);
    }
    const arrancar = () => { if (!andando && visible && !quieto) { andando = true; requestAnimationFrame(cuadro); } };
    new IntersectionObserver(es => { visible = es[0].isIntersecting; arrancar(); }).observe(zona);
    document.addEventListener("visibilitychange", arrancar);
    if (quieto) { mover(0); dibujar(0); }
  });
})();
