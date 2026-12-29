/* INNA · mosaico térmico
   Dibuja en cada [data-mosaico] el estilo del tablero "Visuales" de Figma: columnas de ancho
   irregular, escalones, grilla fina y la escala de calor de la paleta.

   Tipos:  valle      dos sierras, el atardecer y la Piedra Movediza (Inicio y página de error)
           horizonte  onda de calor (cierres)
           sol        disco de calor (Cómo trabajamos)
           grilla     noche con algunas celdas tibias (Servicios y Contacto)

   La onda respira y cada 9 s la cruza un pulso. No sigue al puntero. Sólo trabaja si se ve en
   pantalla; con "menos movimiento" dibuja un cuadro y se queda quieto. */
(() => {
  "use strict";

  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const mezcla = (a, b, t) => a + (b - a) * t;
  const limitar = (n, a, b) => Math.min(Math.max(n, a), b);
  const suave = t => t * t * (3 - 2 * t);

  /* Paleta de Figma, de frío a caliente. En CSS son los tokens de rubeka.css */
  const PALETA = [
    [0, 11, 15, 24], [.13, 20, 25, 35], [.26, 48, 39, 57], [.38, 82, 51, 80], [.5, 121, 67, 97],
    [.6, 176, 89, 87], [.7, 232, 110, 74], [.82, 251, 169, 81], [.92, 255, 192, 106], [1, 255, 210, 144]
  ];
  const CALOR = new Uint8Array(256 * 3);
  for (let n = 0, i = 0; n < 256; n++) {
    const v = n / 255;
    while (i < PALETA.length - 2 && v > PALETA[i + 1][0]) i++;
    const a = PALETA[i], b = PALETA[i + 1], f = (v - a[0]) / (b[0] - a[0]);
    for (let k = 0; k < 3; k++) CALOR[n * 3 + k] = mezcla(a[k + 1], b[k + 1], f);
  }

  const azar = semilla => () => (semilla = semilla * 16807 % 2147483647) / 2147483647;

  /* Recorrido de la onda: [x, y] de 0 a 1. Baja en el medio para dejarle lugar al texto */
  const ONDA = [[-.1, .56], [.06, .6], [.27, .82], [.5, .9], [.73, .83], [.93, .58], [1.1, .52]];
  /* Valle: cumbres medidas desde el horizonte. El medio queda abierto para el título */
  const SIERRA = [[0, -.25], [.07, -.33], [.17, -.24], [.29, -.06], [.42, .015], [.58, .015], [.7, -.05], [.8, -.21], [.87, -.25], [.94, -.23], [1, -.3]];
  const LOMA = [[0, -.06], [.12, -.02], [.3, .09], [.5, .14], [.72, .08], [.9, -.03], [1, -.07]];

  const altura = (perfil, x) => {
    let i = 0;
    while (i < perfil.length - 2 && x > perfil[i + 1][0]) i++;
    const [x0, y0] = perfil[i], [x1, y1] = perfil[i + 1];
    return mezcla(y0, y1, suave(limitar((x - x0) / (x1 - x0), 0, 1)));
  };

  const crear = lugar => {
    const tipo = lugar.dataset.mosaico;
    const lienzo = document.createElement("canvas"), g = lienzo.getContext("2d");
    const chico = document.createElement("canvas"), c = chico.getContext("2d");
    if (!g || !c) return;
    lugar.append(lienzo);

    let horizonte = .7, ancho = 0, alto = 0, vertical = false, columnas = [], lineas = [], filas = 0, ruido, pixeles;

    const onda = (x, t) => {
      const u = vertical ? .4 + x * .62 : x;
      let y = altura(ONDA, u);
      if (vertical) y = .8 + (y - .6) * .44;
      y += Math.sin(u * 5 + t * .28) * .016 + Math.sin(u * 11 - t * .2) * .007;
      const k = vertical ? .62 : 1;
      return [y, (.105 + .035 * Math.sin(u * 4.6 + .6 + t * .11)) * k, (.2 + .06 * Math.sin(u * 5.2 + 2.4 - t * .09)) * k];
    };

    /* Un punto del valle. vt es el centro de su bloque: el cielo va en bloques grandes */
    const valle = (i, u, v, vt, r, a, t) => {
      const k = vertical ? .3 : 1, h = horizonte, cerca = Math.exp(-(((u - .5) / .34) ** 2));
      const salto = (ruido[i * 7 % ruido.length] - .5) * .022 * k;
      const loma = h + altura(LOMA, u) * k + salto;
      if (v > loma) return .1 + .3 * Math.exp(-(v - loma) / .012) + .13 * Math.exp(-(v - loma) / .09) + r * .05;

      const pu = vertical ? .84 : .87, rx = vertical ? .085 : .05, ry = rx * ancho * .74 / alto;
      const cima = h + altura(SIERRA, pu) * k, dx = (u - pu) / rx, dy = (v - (cima - ry * .62)) / ry;
      if (Math.abs(dx) ** 3 + Math.abs(dy) ** 3 * (dy > 0 ? 1.3 : 1) < 1) return .8 - dx * .22 - Math.max(dy, 0) * .3 + r * .14;

      const sierra = h + altura(SIERRA, u) * k + salto;
      if (v > sierra) {
        const d = (v - sierra) / k;
        return .15 + (.34 + .3 * cerca) * Math.exp(-d / .022) + .25 * Math.exp(-d / .12) + r * (.05 + .16 * Math.exp(-d / .1));
      }
      const alza = .1 * (1 + Math.sin(t * .4) * .05), z = (vt - h) / (vertical ? alza * .55 : alza);
      const brillo = Math.exp(-z * z) * (.5 + .5 * cerca) * .98;
      const estrella = a > .972 && vt < h - .16 ? .3 * (.55 + .45 * Math.sin(t * .8 + a * 900)) : 0;
      return Math.max(brillo + (a - .5) * .1 * brillo, .075 + a * .035, estrella);
    };

    const pintar = t => {
      const d = pixeles.data, N = columnas.length;
      const pulso = quieto.matches ? -9 : (t % 9) / 5 * 1.3 - .15;
      const cx = vertical ? 1 : .855, cy = vertical ? 200 / alto : .355, radio = vertical ? 84 : Math.min(alto * .235, ancho * .15);
      for (let i = 0; i < N; i++) {
        const u = (columnas[i][0] + columnas[i][1] / 2) / ancho;
        const [y0, arriba, abajo] = tipo !== "horizonte" ? [0, 0, 0] : onda(u, t);
        const golpe = Math.exp(-(((u - pulso) / .045) ** 2)) * .17;
        let tramo = 0;
        for (let j = 0; j < filas; j++) {
          const v = (j + .5) / filas, r = ruido[(i * 131 + j * 17) % ruido.length] - .5;
          let calor = 0;
          if (tipo === "valle") {
            while (tramo < lineas.length - 1 && v * alto > lineas[tramo + 1]) tramo++;
            const fin = tramo < lineas.length - 1 ? lineas[tramo + 1] : alto;
            calor = valle(i, u, v, (lineas[tramo] + fin) / 2 / alto, r, ruido[(i * 37 + tramo * 71) % ruido.length], t);
          } else if (tipo === "sol") {
            const dist = Math.hypot((u - cx) * ancho, (v - cy) * alto) / radio;
            calor = dist < 1.35 ? 1.16 - dist * (.86 + Math.sin(t * .5) * .025) : 0;
            if (calor > 0) calor += r * .05;
          } else if (tipo === "grilla") {
            while (tramo < lineas.length - 1 && v * alto > lineas[tramo + 1]) tramo++;
            const a = ruido[(i * 37 + tramo * 71) % ruido.length];
            if (a > .8) calor = Math.max(0, Math.sin(t * .35 + a * 190)) * (a - .8) * 2.3 * limitar(u * 1.5 - .1, .15, 1);
          } else {
            const k = v - y0, z = 1 - (k < 0 ? -k / arriba : k / abajo);
            if (z > 0) calor = Math.pow(z, .8) * (.96 + golpe) + r * .06 + golpe * z;
          }
          const n = (j * N + i) * 4, q = limitar(calor * 255, 0, 255) | 0;
          d[n] = CALOR[q * 3]; d[n + 1] = CALOR[q * 3 + 1]; d[n + 2] = CALOR[q * 3 + 2]; d[n + 3] = 255;
        }
      }
      c.putImageData(pixeles, 0, 0);
      g.imageSmoothingEnabled = false;
      columnas.forEach(([x, w], i) => g.drawImage(chico, i, 0, 1, filas, x, 0, w, alto));
      g.fillStyle = "rgba(255, 240, 211, .07)";
      columnas.forEach(([x]) => g.fillRect(x, 0, 1, alto));
      lineas.forEach(y => g.fillRect(0, y, ancho, 1));
    };

    const ritmo = tipo === "valle" ? 125 : 40;   // la onda va a 25 cuadros por segundo; el valle cambia tan lento que alcanza con 8
    let reloj = 1.5, antes = 0, pedido = 0, aLaVista = false;
    const cuadro = ahora => {
      pedido = requestAnimationFrame(cuadro);
      if (ahora - antes < ritmo) return;
      reloj += Math.min((ahora - antes) / 1000, .15);
      antes = ahora;
      pintar(reloj);
    };
    const decidir = () => {
      const andar = aLaVista && !document.hidden && !quieto.matches;
      if (andar && !pedido) { antes = performance.now(); pedido = requestAnimationFrame(cuadro); }
      if (!andar && pedido) { cancelAnimationFrame(pedido); pedido = 0; }
    };

    const medir = () => {
      const a = lugar.clientWidth, b = lugar.clientHeight;
      if (!a || !b || (a === ancho && b === alto)) return;
      ancho = a; alto = b;
      const texto = lugar.parentElement.querySelector(".hero-copy");      // el horizonte pasa justo debajo de los botones
      if (texto) horizonte = (texto.getBoundingClientRect().bottom - lugar.getBoundingClientRect().top + (ancho < 960 ? 128 : alto * .05)) / alto;
      vertical = ancho < 960 && alto > ancho * .8;
      const dado = azar(4371), modulo = vertical ? 5 : Math.max(8, Math.round(ancho / 170));
      columnas = [];
      for (let x = 0; x < ancho;) {             // racimos de columnas finas entre columnas anchas
        const w = modulo * (dado() < .32 ? 1 : 2 + Math.floor(dado() * 3));
        columnas.push([x, Math.min(w, ancho - x)]);
        x += w;
      }
      lineas = [];
      for (let y = 0; y < alto; y += modulo * (y > alto * .86 ? 1 : 3 + Math.floor(dado() * 4))) lineas.push(y);
      filas = Math.max(2, Math.round(alto / (vertical ? 5 : 6)));
      ruido = Float32Array.from({ length: 4093 }, dado);
      chico.width = columnas.length;
      chico.height = filas;
      pixeles = c.createImageData(columnas.length, filas);
      const dpr = Math.min(devicePixelRatio || 1, 2);
      lienzo.width = Math.round(ancho * dpr);
      lienzo.height = Math.round(alto * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      pintar(reloj);
    };

    medir();
    new ResizeObserver(medir).observe(lugar);
    new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; decidir(); }).observe(lugar);
    document.addEventListener("visibilitychange", decidir);
    quieto.addEventListener("change", () => { decidir(); pintar(reloj); });
  };

  document.querySelectorAll("[data-mosaico]").forEach(crear);
})();
