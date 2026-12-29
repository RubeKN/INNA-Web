/* INNA · pixel sorting térmico
   Dibuja en cada [data-mosaico] el estilo del tablero "Visuales" de Figma: columnas de ancho
   irregular rellenas de líneas horizontales finas, grilla de pelo y la escala de calor de la paleta.

   Tipos:  valle      dos sierras, el atardecer y la Piedra Movediza (Inicio y página de error)
           horizonte  onda de calor (cierres)
           sol        disco de calor (Cómo trabajamos)

   El valle está hecho con las imágenes del tablero: img/mosaico/franjas.png guarda sus columnas,
   una por píxel de ancho. Primero las de la sierra, después las de la ciudad y al final la Piedra.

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

  /* Anchos de las columnas de las imágenes del tablero */
  const ANCHOS = [64, 120, 88, 26, 34, 120, 18, 88, 88, 48, 34, 34, 26, 48, 48, 48, 150, 88, 64, 150, 26, 26, 64, 18, 18, 48, 16];

  /* Piedra Movediza: [ancho, borde de arriba, borde de abajo] de cada columna, sobre 810 x 701 */
  const PIEDRA = [[26, 446, 550], [34, 403, 572], [120, 313, 627], [18, 260, 656], [88, 219, 680], [88, 136, 701], [48, 75, 699],
    [34, 45, 672], [34, 16, 667], [26, 0, 650], [48, 10, 651], [48, 91, 627], [48, 123, 609], [150, 219, 436]];

  const DE_SIERRA = 27, DE_CIUDAD = 27, LARGO = 512;
  let franjas = null;                         // calor de 0 a 1, LARGO filas por columna
  const alCargar = [];
  const cargar = () => {
    const img = new Image();
    img.onload = () => {
      const l = document.createElement("canvas"), x = l.getContext("2d", { willReadFrequently: true });
      l.width = img.width; l.height = img.height;
      x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, l.width, l.height).data;
      franjas = Float32Array.from({ length: l.width * LARGO }, (_, n) => d[((n % LARGO) * l.width + (n / LARGO | 0)) * 4] / 255);
      alCargar.forEach(f => f());
    };
    img.src = "/img/mosaico/franjas.png";
  };
  const franja = (cual, y) => franjas[cual * LARGO + limitar(y | 0, 0, LARGO - 1)];

  const crear = lugar => {
    const tipo = lugar.dataset.mosaico;
    const lienzo = document.createElement("canvas"), g = lienzo.getContext("2d");
    const chico = document.createElement("canvas"), c = chico.getContext("2d");
    if (!g || !c) return;
    lugar.append(lienzo);

    let horizonte = .7, ancho = 0, alto = 0, vertical = false, columnas = [], lineas = [], filas = 0, ruido, pixeles, desdePiedra = 0, escalaPiedra = 0, apoyo = 0;

    const onda = (x, t) => {
      const u = x;
      let y = altura(ONDA, u);
      if (vertical) y = .84 + (y - .75) * .3;
      y += Math.sin(u * 5 + t * .28) * .016 + Math.sin(u * 11 - t * .2) * .007;
      const k = vertical ? .62 : 1;
      return [y, (.105 + .035 * Math.sin(u * 4.6 + .6 + t * .11)) * k, (.2 + .06 * Math.sin(u * 5.2 + 2.4 - t * .09)) * k];
    };

    /* Una columna del valle: devuelve el calor a cada altura, en píxeles. celda es el azar de su recuadro de cielo */
    const valle = (i, u, t) => {
      const k = vertical ? .3 : 1, h = horizonte, cerca = Math.exp(-(((u - .5) / .34) ** 2));
      const salto = (ruido[i * 7 % ruido.length] - .5) * .02 * k;
      const vaiven = Math.sin(t * .22 + i * 1.7) * 9 + 9;      // las líneas suben y bajan apenas dentro de su columna
      const loma = (h + altura(LOMA, u) * k + salto) * alto, sierra = (h + altura(SIERRA, u) * k + salto) * alto;
      const alza = (vertical ? .062 : .118) * (1 + Math.sin(t * .4) * .05) * (.86 + ruido[i * 13 % ruido.length] * .28);
      const n = i - desdePiedra, piedra = PIEDRA[n];
      const caida = vertical ? 80 : 230, filo = vertical ? 9 : 20;

      return (y, r, celda) => {
        if (piedra) {
          const [, a, b] = piedra, f = (y - apoyo) / escalaPiedra + 701;
          if (f > a && f < b) return franja(DE_SIERRA + DE_CIUDAD + n, (f - a) / (b - a) * LARGO);
        }
        if (y > loma) {
          const d = y - loma, f = franja(DE_SIERRA + i * 5 % DE_CIUDAD, d + vaiven);
          return .09 + f * .6 * Math.exp(-d / 150) + .1 * Math.exp(-d / 26);
        }
        if (y > sierra) {
          const d = y - sierra, f = franja(i * 4 % DE_SIERRA, d * 1.15 + vaiven);
          return .12 + f * .72 * Math.exp(-d / caida) + (.12 + .42 * cerca) * Math.exp(-d / filo);
        }
        /* Cielo: recuadros lisos arriba y, hacia el horizonte, cada columna se ordena de lila a ámbar */
        const v = y / alto, z = Math.max(h + .02 - v, 0) / alza;
        const brillo = z > 3 ? 0 : Math.exp(-Math.pow(z, 1.7)) * (.52 + .46 * cerca);
        return brillo * (1 + r * .05) * .67 + .3 + .06 * limitar(v / h, 0, 1) + (celda > .9 ? .035 : celda * .014);
      };
    };

    const pintar = t => {
      if (tipo === "valle" && !franjas) return;
      const d = pixeles.data, N = columnas.length;
      const pulso = quieto.matches ? -9 : (t % 9) / 5 * 1.3 - .15;
      const cx = vertical ? 1 : .855, cy = vertical ? 200 / alto : .355, radio = vertical ? 84 : Math.min(alto * .235, ancho * .15);
      for (let i = 0; i < N; i++) {
        const u = (columnas[i][0] + columnas[i][1] / 2) / ancho;
        const [y0, arriba, abajo] = tipo !== "horizonte" ? [0, 0, 0] : onda(u, t);
        const golpe = Math.exp(-(((u - pulso) / .045) ** 2)) * .17;
        const punto = tipo === "valle" && valle(i, u, t);
        let tramo = 0;
        for (let j = 0; j < filas; j++) {
          const v = (j + .5) / filas, r = ruido[(i * 131 + j * 17) % ruido.length] - .5;
          let calor = 0;
          if (tipo === "valle") {
            while (tramo < lineas.length - 1 && v * alto > lineas[tramo + 1]) tramo++;
            calor = punto(v * alto, r, ruido[(i * 37 + tramo * 71) % ruido.length]);
          } else if (tipo === "sol") {
            const dist = Math.hypot((u - cx) * ancho, (v - cy) * alto) / radio;
            calor = dist < 1.35 ? 1.16 - dist * (.86 + Math.sin(t * .5) * .025) : 0;
            if (calor > 0) calor += r * .05;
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
      g.fillStyle = `rgba(255, 240, 211, ${tipo === "valle" ? .075 : .045})`;      // grilla de pelo
      columnas.forEach(([x]) => { if (x) g.fillRect(x, 0, 1, alto); });
      const piso = tipo === "valle" ? horizonte * alto : alto * .86;
      lineas.forEach(y => { if (y && (tipo !== "valle" || y < piso - alto * .1 || y > alto * .86)) g.fillRect(0, y, ancho, 1); });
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
      const dado = azar(4371), escala = Math.max(.2, ancho / 1600 * (tipo === "sol" ? .4 : .5));
      const anchoPiedra = Math.round(vertical ? Math.min(ancho * .24, 124) : ancho * .145), dondePiedra = Math.round(ancho * (vertical ? .83 : .865) - anchoPiedra / 2);
      escalaPiedra = tipo === "valle" ? anchoPiedra / 810 : 0;
      apoyo = (horizonte + altura(SIERRA, (dondePiedra + anchoPiedra * .4) / ancho) * (vertical ? .3 : 1)) * alto + 5;
      desdePiedra = -99;
      columnas = [];
      const sumar = (x, w) => { const a = Math.round(x), b = Math.round(Math.min(x + w, ancho)); if (b > a) columnas.push([a, b - a]); };
      let x = 0, n = 3;
      while (x < ancho) {
        let w = Math.max(2, ANCHOS[n++ % ANCHOS.length] * escala);
        if (escalaPiedra && x < dondePiedra && x + w >= dondePiedra) {      // la Piedra entra con sus propias columnas
          sumar(x, dondePiedra - x);
          x = dondePiedra;
          desdePiedra = columnas.length;
          PIEDRA.forEach(([p]) => { sumar(x, p * escalaPiedra); x += p * escalaPiedra; });
          x = Math.round(x);
          continue;
        }
        sumar(x, w);
        x += w;
      }
      lineas = [];
      const paso = vertical ? 5 : 9;
      for (let y = 0; y < alto; y += y > alto * .86 ? paso * (.6 + dado()) : paso * (6 + dado() * 5)) lineas.push(Math.round(y));
      filas = Math.max(2, Math.round(alto / 2));                            // líneas de 2 px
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
    if (tipo === "valle") alCargar.push(() => pintar(reloj));
    new ResizeObserver(medir).observe(lugar);
    new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; decidir(); }).observe(lugar);
    document.addEventListener("visibilitychange", decidir);
    quieto.addEventListener("change", () => { decidir(); pintar(reloj); });
  };

  if (document.querySelector("[data-mosaico=valle]")) cargar();
  document.querySelectorAll("[data-mosaico]").forEach(crear);
})();
