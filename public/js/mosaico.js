/* INNA · pixel sorting térmico
   Dibuja en cada [data-mosaico] el estilo del tablero "Visuales" de Figma: columnas de ancho
   irregular rellenas de líneas horizontales finas, grilla de pelo y la escala de calor de la paleta.

   Tipos:  valle      dos sierras, el atardecer y la Piedra Movediza (Inicio y página de error)
           horizonte  onda de calor (cierres)
           sol        disco de calor (Cómo trabajamos)

   El valle está hecho con las imágenes del tablero: img/mosaico/franjas-tandil.png guarda sus columnas,
   una por píxel de ancho. Primero las de la sierra, después las de la ciudad y al final las de la
   Piedra Movediza, que salen de una foto histórica.

   El valle está quieto. Lo único que cambia son algunos recuadros del cielo, que se encienden y se
   apagan de a poco, y la Piedra, que se balancea sobre su apoyo según data-piedra:
           entera     se inclina de una pieza
           columnas   sube de un lado y baja del otro, columna por columna
           cascada    igual, pero el movimiento sale del apoyo y llega después a las puntas
           envion     casi siempre quieta; cada tanto se mueve y se va calmando
   La onda y el sol respiran despacio. Nada sigue al puntero. Sólo trabaja si se ve en pantalla;
   con "menos movimiento" dibuja un cuadro y se queda quieto. */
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
  const SIERRA = [[0, -.25], [.07, -.33], [.17, -.24], [.29, -.06], [.42, .015], [.58, .015], [.7, -.05], [.8, -.08], [.87, -.11], [.94, -.12], [1, -.13]];
  const LOMA = [[0, -.06], [.12, -.02], [.3, .09], [.5, .14], [.72, .08], [.9, -.03], [1, -.07]];

  const altura = (perfil, x) => {
    let i = 0;
    while (i < perfil.length - 2 && x > perfil[i + 1][0]) i++;
    const [x0, y0] = perfil[i], [x1, y1] = perfil[i + 1];
    return mezcla(y0, y1, suave(limitar((x - x0) / (x1 - x0), 0, 1)));
  };

  /* Anchos de las columnas de las imágenes del tablero */
  const ANCHOS = [64, 120, 88, 26, 34, 120, 18, 88, 88, 48, 34, 34, 26, 48, 48, 48, 150, 88, 64, 150, 26, 26, 64, 18, 18, 48, 16];

  /* Piedra Movediza, calcada de una foto de antes de 1912: [ancho, borde de arriba, borde de abajo]
     de cada columna, sobre 589 x 439 */
  const PIEDRA = [[23.6, 238, 338], [11.8, 204, 388], [29.5, 160, 429], [15.7, 118, 435], [37.4, 50, 427], [11.8, 13, 420], [21.6, 5, 414], [33.4, 1, 403],
    [13.8, 1, 395], [25.6, 2, 388], [41.3, 5, 377], [11.8, 7, 360], [19.7, 10, 349], [35.4, 15, 332], [15.7, 23, 320], [29.5, 30, 312],
    [43.3, 42, 303], [13.8, 51, 293], [23.6, 58, 281], [37.4, 70, 261], [17.7, 80, 232], [27.5, 91, 198], [33.4, 108, 183], [14.7, 129, 172]];
  /* Cerro donde se apoya, medido en la misma foto desde el punto de apoyo */
  const CERRO = [[-420, 330], [-145, 105], [-95, 62], [-40, 22], [0, 0], [60, -17], [145, -35], [300, -64], [480, -87], [800, -100]];

  /* Balanceo de la Piedra en radianes. lejos: distancia al apoyo, de 0 a 1 */
  const TAU = Math.PI * 2, AMPLITUD = .042;
  const mecer = t => AMPLITUD * (.85 * Math.sin(t * TAU / 8) + .15 * Math.sin(t * TAU / 13));
  const BALANCEO = {
    entera: mecer,
    columnas: mecer,
    cascada: (t, lejos) => mecer(t - lejos * 1.3) * 1.15,
    envion: t => { const s = t % 15; return AMPLITUD * 1.25 * suave(Math.min(s, 1)) * Math.exp(-s / 3) * Math.sin(s * TAU / 4); }
  };
  const APOYO_X = 222, APOYO_Y = 384;         // punto donde la Piedra toca la sierra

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
    img.src = "/img/mosaico/franjas-tandil.png";
  };
  const franja = (cual, y) => franjas[cual * LARGO + limitar(y | 0, 0, LARGO - 1)];

  const crear = lugar => {
    const tipo = lugar.dataset.mosaico;
    const lienzo = document.createElement("canvas"), g = lienzo.getContext("2d");
    const chico = document.createElement("canvas"), c = chico.getContext("2d");
    if (!g || !c) return;
    lugar.append(lienzo);

    let horizonte = .7, ancho = 0, alto = 0, vertical = false, columnas = [], lineas = [], filas = 0, ruido, pixeles, dondePiedra = 0, escalaPiedra = 0, apoyo = 0, base, brillos = [], zonaTexto = null;
    const capa = document.createElement("canvas"), gp = capa.getContext("2d"), molde = document.createElement("canvas"), gm = molde.getContext("2d");
    if (tipo === "valle") lugar.append(capa);

    const onda = (x, t) => {
      const u = x;
      let y = altura(ONDA, u);
      if (vertical) y = .84 + (y - .75) * .3;
      y += Math.sin(u * 5 + t * .28) * .016 + Math.sin(u * 11 - t * .2) * .007;
      const k = vertical ? .62 : 1;
      return [y, (.105 + .035 * Math.sin(u * 4.6 + .6 + t * .11)) * k, (.2 + .06 * Math.sin(u * 5.2 + 2.4 - t * .09)) * k];
    };

    /* Una columna del valle: devuelve el calor a cada altura, en píxeles. celda es el azar de su recuadro de cielo. El cielo devuelve en negativo, para saber qué puede encenderse */
    const valle = (i, u) => {
      const k = vertical ? .3 : 1, h = horizonte, cerca = Math.exp(-(((u - .5) / .34) ** 2));
      const salto = (ruido[i * 7 % ruido.length] - .5) * .02 * k;
      const loma = (h + altura(LOMA, u) * k + salto) * alto;
      const enCerro = escalaPiedra ? apoyo + altura(CERRO, (u * ancho - dondePiedra) / escalaPiedra - APOYO_X) * escalaPiedra : alto;
      const lomo = (h + altura(SIERRA, u) * k + salto) * alto, sierra = Math.min(lomo, enCerro), luz = enCerro < lomo ? .09 : 0;
      const alza = (vertical ? .062 : .118) * (.86 + ruido[i * 13 % ruido.length] * .28);
      const caida = vertical ? 80 : 230, filo = vertical ? 9 : 20;

      return (y, r, celda) => {
        if (y > loma) {
          const d = y - loma, f = franja(DE_SIERRA + i * 5 % DE_CIUDAD, d + 9);
          return .09 + f * .6 * Math.exp(-d / 150) + .1 * Math.exp(-d / 26);
        }
        if (y > sierra) {
          const d = y - sierra, f = franja(i * 4 % DE_SIERRA, d * 1.15 + 9);
          return .12 + f * .72 * Math.exp(-d / caida) + (.12 + luz + .42 * cerca) * Math.exp(-d / filo);
        }
        /* Cielo: recuadros lisos arriba y, hacia el horizonte, cada columna se ordena de lila a ámbar */
        const v = y / alto, z = Math.max(h + .02 - v, 0) / alza;
        const brillo = z > 3 ? 0 : Math.exp(-Math.pow(z, 1.7)) * (.52 + .46 * cerca);
        return -(brillo * (1 + r * .05) * .67 + .3 + .06 * limitar(v / h, 0, 1) + (celda - .5) * .055);
      };
    };

    /* Dibuja columnas y grilla de pelo con lo que haya en pixeles */
    const volcar = () => {
      c.putImageData(pixeles, 0, 0);
      g.imageSmoothingEnabled = false;
      columnas.forEach(([x, w], i) => g.drawImage(chico, i, 0, 1, filas, x, 0, w, alto));
      g.fillStyle = `rgba(255, 240, 211, ${tipo === "valle" ? .026 : .022})`;
      columnas.forEach(([x]) => { if (x) g.fillRect(x, 0, 1, alto); });
      const piso = tipo === "valle" ? horizonte * alto : alto * .86;
      lineas.forEach(y => { if (y && (tipo !== "valle" || y < piso - alto * .1 || y > alto * .86)) g.fillRect(0, y, ancho, 1); });
    };
    const color = (n, calor) => {
      const d = pixeles.data, q = limitar(calor * 255, 0, 255) | 0;
      d[n * 4] = CALOR[q * 3]; d[n * 4 + 1] = CALOR[q * 3 + 1]; d[n * 4 + 2] = CALOR[q * 3 + 2]; d[n * 4 + 3] = 255;
    };

    /* Recuadros del cielo que se encienden: cada uno sube y baja en 6 a 10 segundos */
    const nuevoBrillo = (b, t, repartir) => {
      const tope = lineas.findIndex(y => y > horizonte * alto);
      const donde = Math.random() * ancho;                // se elige un lugar, no una columna: tocan más las anchas
      b.i = columnas.findIndex(([x, w]) => donde < x + w);
      b.j = Math.random() * tope | 0;
      b.dura = 6 + Math.random() * 4;
      b.desde = t + (repartir ? -Math.random() * b.dura : Math.random() * 2);
      const [x, w] = columnas[b.i], y0 = lineas[b.j], y1 = lineas[b.j + 1] ?? alto, z = zonaTexto;
      const tapa = z && x < z[2] && x + w > z[0] && y0 < z[3] && y1 > z[1];
      b.fuerza = (.13 + .07 * y0 / (horizonte * alto)) * (tapa ? .4 : 1);      // detrás del texto, apenas
      b.filas = [Math.round(y0 / alto * filas), Math.round(y1 / alto * filas)];
    };
    const encender = t => {
      const N = columnas.length;
      brillos.forEach(b => {
        const p = (t - b.desde) / b.dura, f = p > 0 && p < 1 ? Math.sin(p * Math.PI) ** 2 * b.fuerza : 0;
        for (let j = b.filas[0]; j < b.filas[1]; j++) {
          const n = j * N + b.i, calor = base[n];
          if (calor < 0) color(n, -calor + f);
        }
        if (p >= 1) nuevoBrillo(b, t);
      });
      volcar();
    };

    /* La Piedra va en su propia capa: se arma una vez en el molde y después sólo se mueve */
    const armarPiedra = dpr => {
      const e = escalaPiedra, m = Math.ceil(24 * e * 4);
      molde.width = Math.ceil(589 * e * dpr); molde.height = Math.ceil(439 * e * dpr);
      const paso = 2 * dpr;
      let x = 0;
      PIEDRA.forEach(([w, a, b], n) => {
        const x0 = Math.round(x * e * dpr), x1 = Math.round((x + w) * e * dpr);
        for (let y = a * e * dpr; y < b * e * dpr; y += paso) {
          const q = limitar(franja(DE_SIERRA + DE_CIUDAD + n, (y / e / dpr - a) / (b - a) * LARGO) * 255, 0, 255) | 0;
          gm.fillStyle = `rgb(${CALOR[q * 3]},${CALOR[q * 3 + 1]},${CALOR[q * 3 + 2]})`;
          gm.fillRect(x0, Math.round(y), x1 - x0, Math.round(Math.min(y + paso, b * e * dpr)) - Math.round(y));
        }
        x += w;
      });
      capa.width = molde.width + m * 2 * dpr; capa.height = molde.height + m * 2 * dpr;
      capa.style.cssText = `inset:auto;left:${dondePiedra - m}px;top:${apoyo - APOYO_Y * e - m}px;width:${capa.width / dpr}px;height:${capa.height / dpr}px`;
      capa.margen = m * dpr; capa.escala = e * dpr;
    };
    const moverPiedra = t => {
      const modo = lugar.dataset.piedra;
      if (modo !== capa.modo) { capa.modo = modo; capa.inicio = t; }
      t -= capa.inicio;
      const giro = !quieto.matches && BALANCEO[modo], e = capa.escala, m = capa.margen;
      gp.setTransform(1, 0, 0, 1, 0, 0);
      gp.clearRect(0, 0, capa.width, capa.height);
      const px = APOYO_X * e, py = APOYO_Y * e;
      if (giro && (modo === "entera" || modo === "envion")) {
        const a = giro(t);
        gp.translate(m + px, m + py);
        gp.rotate(a);
        gp.drawImage(molde, -px, -py);
        return;
      }
      let x = 0;
      PIEDRA.forEach(([w]) => {
        const x0 = Math.round(x * e), x1 = Math.round((x + w) * e), dx = (x0 + x1) / 2 - px;
        if (x1 > x0) gp.drawImage(molde, x0, 0, x1 - x0, molde.height, m + x0, m + (giro ? giro(t, Math.abs(dx) / px) * dx : 0), x1 - x0, molde.height);
        x += w;
      });
    };

    const pintar = t => {
      if (tipo === "valle" && !franjas) return;
      const N = columnas.length;
      const cx = vertical ? 1 : .855, cy = vertical ? 200 / alto : .355, radio = vertical ? 84 : Math.min(alto * .235, ancho * .15);
      for (let i = 0; i < N; i++) {
        const u = (columnas[i][0] + columnas[i][1] / 2) / ancho;
        const [y0, arriba, abajo] = tipo !== "horizonte" ? [0, 0, 0] : onda(u, t);
        const punto = tipo === "valle" && valle(i, u);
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
            if (z > 0) calor = Math.pow(z, .8) * .96 + r * .06;
          }
          if (base) { base[j * N + i] = calor; calor = Math.abs(calor); }
          color(j * N + i, calor);
        }
      }
      volcar();
    };

    let reloj = 1.5, antes = 0, luces = 0, pedido = 0, aLaVista = false;
    const cuadro = ahora => {
      pedido = requestAnimationFrame(cuadro);
      if (ahora - antes < (base ? 15 : 40)) return;
      reloj += Math.min((ahora - antes) / 1000, .15) * (base ? 1 : .5);
      antes = ahora;
      if (!base) return pintar(reloj);
      if (!franjas) return;
      moverPiedra(reloj);
      if (ahora - luces > 80) { luces = ahora; encender(reloj); }      // las luces son lentas: alcanza con 12 por segundo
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
      const anchoPiedra = Math.round(vertical ? Math.min(ancho * .31, 150) : ancho * .175);
      dondePiedra = Math.round(ancho * (vertical ? .955 : .945) - anchoPiedra);
      escalaPiedra = tipo === "valle" ? anchoPiedra / 589 : 0;
      apoyo = horizonte * alto - (vertical ? 30 : alto * .2);
      columnas = [];
      const sumar = (x, w) => { const a = Math.round(x), b = Math.round(Math.min(x + w, ancho)); if (b > a) columnas.push([a, b - a]); };
      let x = 0, n = 3;
      while (x < ancho) {
        let w = Math.max(2, ANCHOS[n++ % ANCHOS.length] * escala);
        if (escalaPiedra && x < dondePiedra && x + w >= dondePiedra) {      // la Piedra entra con sus propias columnas
          sumar(x, dondePiedra - x);
          x = dondePiedra;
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
      if (tipo === "valle") {
        base = new Float32Array(columnas.length * filas);
        if (texto) {
          const a = texto.getBoundingClientRect(), b = lugar.getBoundingClientRect();
          zonaTexto = [a.left - b.left, a.top - b.top, a.right - b.left, a.bottom - b.top];
        }
        brillos = Array.from({ length: vertical ? 9 : 16 }, () => ({}));
        brillos.forEach(b => nuevoBrillo(b, reloj, true));
      }
      mostrar();
    };
    const mostrar = () => {
      pintar(reloj);
      if (!base || !franjas) return;
      armarPiedra(Math.min(devicePixelRatio || 1, 2));
      moverPiedra(reloj);
    };

    medir();
    if (tipo === "valle") alCargar.push(mostrar);
    new ResizeObserver(medir).observe(lugar);
    new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; decidir(); }).observe(lugar);
    document.addEventListener("visibilitychange", decidir);
    quieto.addEventListener("change", () => { decidir(); mostrar(); });
  };

  if (document.querySelector("[data-mosaico=valle]")) cargar();
  document.querySelectorAll("[data-mosaico]").forEach(crear);
})();
