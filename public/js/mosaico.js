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
   apagan de a poco, y la Piedra, que se balancea de una pieza sobre su apoyo.
   Toda la luz sale del mismo lugar: el sol que baja detrás de la sierra izquierda.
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
  /* Se juntan en columnas anchas y desparejas, como las del tablero. El cuarto dato es la franja que las pinta */
  const COLUMNAS_PIEDRA = [2, 1, 1, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 2].reduce((lista, cuantas) => {
    const desde = lista.usadas, grupo = PIEDRA.slice(desde, lista.usadas = desde + cuantas), w = grupo.reduce((t, c) => t + c[0], 0);
    const medio = k => grupo.reduce((t, c) => t + c[k] * c[0], 0) / w;
    lista.push([w, medio(1), medio(2), desde + grupo.findIndex(c => c[0] === Math.max(...grupo.map(g => g[0])))]);
    return lista;
  }, Object.assign([], { usadas: 0 }));
  /* Cerro donde se apoya, medido en la misma foto desde el punto de apoyo */
  const CERRO = [[-900, 800], [-420, 330], [-145, 105], [-95, 62], [-40, 22], [0, 0], [60, -17], [145, -35], [300, -64], [480, -87], [800, -100]];

  /* Balanceo de la Piedra en radianes: unos 2 grados para cada lado */
  const TAU = Math.PI * 2;
  const mecer = t => .036 * Math.sin(t * TAU / 8) + .006 * Math.sin(t * TAU / 13);
  const APOYO_X = 222, APOYO_Y = 384;         // punto donde la Piedra toca la sierra

  const PIXEL = 3;                            // grosor de las líneas en una pantalla de 1440. Más grande, más pixel art
  const PISO = .86;                           // desde acá, filas apretadas. El valle no lleva
  const SOL = .24;                           // dónde baja el sol, de 0 a 1 a lo ancho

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

  /* Lo que comparte con cuevas.js */
  window.MOSAICO = { CALOR, ANCHOS, azar, altura, limitar, suave, franja, listo: () => !!franjas, alCargar: f => franjas ? f() : alCargar.push(f) };

  const crear = lugar => {
    const tipo = lugar.dataset.mosaico;
    const lienzo = document.createElement("canvas"), g = lienzo.getContext("2d");
    const chico = document.createElement("canvas"), c = chico.getContext("2d");
    if (!g || !c) return;
    lugar.append(lienzo);

    let horizonte = .7, ancho = 0, alto = 0, total = 0, vertical = false, columnas = [], lineas = [], filas = 0, px = 6, ruido, pixeles, dondePiedra = 0, escalaPiedra = 0, apoyo = 0, base, brillos = [], zonaTexto = null, zonaBajada = null;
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
    const perfiles = u => {
      const k = vertical ? .3 : 1, h = horizonte;
      const cerro = escalaPiedra ? apoyo + altura(CERRO, (u * ancho - dondePiedra) / escalaPiedra - APOYO_X) * escalaPiedra : alto;
      return [(h + altura(LOMA, u) * k) * alto, Math.min((h + altura(SIERRA, u) * k) * alto, cerro)];
    };
    const valle = (i, u) => {
      const azar1 = ruido[i * 7 % ruido.length], azar2 = ruido[i * 13 % ruido.length], azar3 = ruido[i * 29 % ruido.length];
      const [loma0, sierra0] = perfiles(u), salto = (azar1 - .5) * .016 * (vertical ? .3 : 1) * alto;
      const loma = loma0 + salto, sierra = sierra0 + salto * (u > .72 ? .3 : 1);

      /* Cuánto le pega el sol a la ladera: depende de hacia dónde mira y de la distancia. Cada columna recibe distinto */
      const [lomaA, sierraA] = perfiles(u - .02), [lomaB, sierraB] = perfiles(u + .02), lado = u < SOL ? 1 : -1;
      const lejos = Math.exp(-Math.abs(u - SOL) / 1.7), corrida = .04 * ancho * (vertical ? .45 : 1);
      const sol = (a, b) => limitar(lado * (b - a) / corrida * 2.6, 0, 1) * lejos * (.3 + .7 * azar3);
      const solSierra = Math.max(sol(sierraA, sierraB), .75 * Math.exp(-(((u - SOL) / .07) ** 2))), solLoma = sol(lomaA, lomaB);
      const e = vertical ? .4 : 1, largo = (24 + 84 * azar2 * azar2) * e, caida = 210 * e;

      const alturaSol = perfiles(SOL)[1] / alto - .005, ry = vertical ? .09 : .14, rx = vertical ? .19 : .12;
      const franjaSol = Math.exp(-(((u - SOL) / .34) ** 2)), alza = vertical ? .06 : .1;

      return (y, r, celda, medio, tapa) => {
        if (y > loma) {
          const d = y - loma, f = franja(DE_SIERRA + i * 5 % DE_CIUDAD, d + 9);
          return .08 + f * .46 * Math.exp(-d / (150 * e)) + .24 * Math.exp(-d / ((7 + 16 * azar3) * e)) + solLoma * .36 * Math.exp(-d / (largo * .6));
        }
        if (y > sierra) {
          const d = y - sierra, f = franja(i * 4 % DE_SIERRA, d * 1.15 + 9);
          return .1 + Math.min(f, .7) * .5 * Math.exp(-d / caida) + .3 * Math.exp(-d / ((8 + 20 * azar1) * e)) + solSierra * (.56 + r * .16) * Math.exp(-d / largo);
        }
        /* Cielo: cada recuadro es de un solo tono. El atardecer también se arma con recuadros */
        const v = medio / alto, dx = (u - SOL) / rx, dy = (v - alturaSol) / ry;
        const disco = Math.exp(-(dx * dx + dy * dy)) * .37;
        const z = Math.max(horizonte - v, 0) / alza, bruma = z > 3 ? 0 : Math.exp(-Math.pow(z, 1.5)) * (.07 + .16 * franjaSol);
        return -(Math.min((disco + bruma) * (1 + (celda - .5) * .16), tapa ? .1 : .5) + .25 + .06 * limitar(v / horizonte, 0, 1) + (celda - .5) * .055);
      };
    };

    /* Dibuja columnas y grilla de pelo con lo que haya en pixeles */
    const volcar = () => {
      c.putImageData(pixeles, 0, 0);
      g.imageSmoothingEnabled = false;
      columnas.forEach(([x, w], i) => g.drawImage(chico, i, 0, 1, filas, x, 0, w, filas * px));
      g.fillStyle = `rgba(255, 240, 211, ${tipo === "valle" ? .05 : .04})`;
      columnas.forEach(([x]) => { if (x) g.fillRect(x, 0, 1, total); });
      lineas.forEach(y => { if (y && (tipo !== "valle" || y < (horizonte - .1) * alto)) g.fillRect(0, y, ancho, 1); });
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
      b.filas = [Math.round(y0 / px), Math.min(Math.round(y1 / px), filas)];
    };
    const encender = t => {
      const N = columnas.length;
      brillos.forEach(b => {
        const p = (t - b.desde) / b.dura, f = p > 0 && p < 1 ? Math.sin(p * Math.PI) ** 2 * b.fuerza : 0;
        for (let j = b.filas[0]; j < b.filas[1]; j++) {
          const n = j * N + b.i, calor = base[n];
          if (calor < 0) color(n, Math.min(-calor + f, .82));
        }
        if (p >= 1) nuevoBrillo(b, t);
      });
      volcar();
    };

    /* La Piedra va en su propia capa: se arma una vez en el molde y después sólo se mueve */
    const armarPiedra = dpr => {
      const e = escalaPiedra, m = Math.ceil(24 * e * 4);
      molde.width = Math.ceil(589 * e * dpr + px * dpr); molde.height = Math.ceil(439 * e * dpr + px * dpr);
      const g = px * dpr, celda = v => Math.round(v * e * dpr / g);      // mismo pixel que el paisaje
      let x = 0, desde = 0;
      capa.tiras = [];
      COLUMNAS_PIEDRA.forEach(([w, a, b, n]) => {
        const hasta = celda(x + w), p = (x + w / 2) / 589;
        const sombra = mezcla(p, suave(p), .4), brillo = .2 * (1 - p) ** 3 + .05;      // el sol le da de la izquierda
        const y0 = celda(a), y1 = Math.max(celda(b), y0 + 1);
        for (let y = y0; hasta > desde && y < y1; y++) {
          const f = franja(DE_SIERRA + DE_CIUDAD + n, (y - y0 + .5) / (y1 - y0) * LARGO);
          const q = limitar((f * mezcla(.96, .44, sombra) + brillo + (y === y0 ? .12 : 0)) * 255, 0, 255) | 0;
          gm.fillStyle = `rgb(${CALOR[q * 3]},${CALOR[q * 3 + 1]},${CALOR[q * 3 + 2]})`;
          gm.fillRect(desde * g, y * g, (hasta - desde) * g, g);
        }
        if (hasta > desde) {
          gm.fillStyle = "rgba(255, 240, 211, .05)";
          gm.fillRect(desde * g, y0 * g, dpr, (y1 - y0) * g);
          capa.tiras.push([desde * g, (hasta - desde) * g]);
        }
        x += w; desde = hasta;
      });
      capa.width = molde.width + m * 2 * dpr; capa.height = molde.height + m * 2 * dpr;
      capa.style.cssText = `inset:auto;left:${dondePiedra - m}px;top:${apoyo - APOYO_Y * e - m}px;width:${capa.width / dpr}px;height:${capa.height / dpr}px`;
      capa.margen = m * dpr; capa.escala = e * dpr;
    };
    const moverPiedra = t => {
      const e = capa.escala, m = capa.margen, eje = APOYO_X * e;
      gp.setTransform(1, 0, 0, 1, 0, 0);
      gp.clearRect(0, 0, capa.width, capa.height);
      /* Se inclina de una pieza, pero cada columna sube o baja derecha: nunca se sale de la grilla */
      const giro = quieto.matches ? 0 : Math.tan(mecer(t));
      capa.tiras.forEach(([x, w]) => gp.drawImage(molde, x, 0, w, molde.height, m + x, m + (x + w / 2 - eje) * giro, w, molde.height));
    };

    /* Los recuadros que caen detrás de la bajada no se encienden: el texto se tiene que leer */
    const detras = ([x, w], j) => zonaBajada && x < zonaBajada[2] && x + w > zonaBajada[0] && lineas[j] < zonaBajada[3] && (lineas[j + 1] ?? alto) > zonaBajada[1];

    const pintar = t => {
      if (tipo === "valle" && !franjas) return;
      const N = columnas.length;
      const cx = vertical ? 1 : .855, cy = vertical ? 200 / alto : .355, radio = vertical ? 84 : Math.min(alto * .235, ancho * .15);
      for (let i = 0; i < N; i++) {
        const u = (columnas[i][0] + columnas[i][1] / 2) / ancho;
        const [y0, arriba, abajo] = tipo !== "horizonte" ? [0, 0, 0] : onda(u, t);
        const id = columnas[i][2], punto = tipo === "valle" && valle(id, u);
        let tramo = 0;
        for (let j = 0; j < filas; j++) {
          const v = (j + .5) * px / alto, r = ruido[(id * 131 + j * 17) % ruido.length] - .5;
          let calor = 0;
          if (tipo === "valle") {
            while (tramo < lineas.length - 1 && v * alto > lineas[tramo + 1]) tramo++;
            calor = punto(v * alto, r, ruido[(id * 37 + tramo * 71) % ruido.length], (lineas[tramo] + (lineas[tramo + 1] ?? alto)) / 2, detras(columnas[i], tramo));
          } else if (tipo === "sol") {
            /* Cada columna arranca caliente en el borde de arriba y se ordena hacia el violeta, como en el tablero */
            const dx = (u - cx) * ancho / radio, media = Math.sqrt(Math.max(1 - dx * dx, 0));
            const largo = media * (2.05 + (ruido[id * 13 % ruido.length] - .5) * .5 + Math.sin(t * .4 + id) * .04);
            const k = ((v - cy) * alto / radio + media) / largo;
            if (media > .12 && k >= 0 && k < 1) calor = mezcla(.94, .2, Math.pow(k, 1.5)) - (1 - media) * .22 + r * .09;
          } else {
            const k = v - y0, z = 1 - (k < 0 ? -k / arriba : k / abajo);
            if (z > 0) calor = Math.pow(z, .8) * .96 + r * .06;
          }
          if (total > alto && v > .9) calor *= 1 - suave(limitar((v * alto - alto + 14) / ((total - alto) * (.55 + .4 * ruido[id * 19 % ruido.length])), 0, 1));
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

    const enGrilla = v => Math.round(v / px) * px;        // todo cae sobre la misma grilla

    /* La bajada de la sierra izquierda va en columnas finas, para que caiga de a poco como la derecha.
       Cada columna lleva un número propio, que decide su textura: así, partir unas no cambia las demás */
    const afinar = () => {
      const fina = Math.max(5, ancho / 1440 * 17), pesos = [1.5, .5, .6, 1.9, .7, .45, 1.2];
      columnas = columnas.flatMap(([x, w, id]) => {
        const u = (x + w / 2) / ancho, partes = u > .13 && u < .37 ? Math.round(w / fina) : 1;
        if (partes < 2) return [[x, w, id]];
        const p = Array.from({ length: partes }, (_, k) => pesos[(k + id) % pesos.length]), total = p.reduce((a, b) => a + b);
        let va = 0;
        return p.map((peso, k) => {
          const a = enGrilla(x + w * va / total), b = enGrilla(x + w * (va += peso) / total);
          return [a, b - a, k ? id + k * 211 : id];
        }).filter(c => c[1] > 0);
      });
    };

    const medir = () => {
      const a = lugar.clientWidth, b = lugar.clientHeight;
      if (!a || !b || (a === ancho && b === total)) return;
      /* La escena mide "alto". Lo que sobra es el relleno de abajo (--cola): ahí cada columna se esfuma a su altura */
      ancho = a; total = b; alto = b - parseFloat(getComputedStyle(lugar).paddingBottom);
      const texto = lugar.parentElement.querySelector(".hero-copy");      // el horizonte pasa justo debajo de los botones
      if (texto) horizonte = (texto.getBoundingClientRect().bottom - lugar.getBoundingClientRect().top + (ancho < 960 ? 128 : alto * .05)) / alto;
      vertical = ancho < 960 && alto > ancho * .8;
      px = Math.max(3, Math.round(ancho / 1440 * PIXEL));
      const dado = azar(4371), escala = Math.max(.2, ancho / 1600 * (tipo === "sol" ? .4 : tipo === "valle" ? .86 : .62));
      const anchoPiedra = Math.round(vertical ? Math.min(ancho * .25, 120) : ancho * .125);
      dondePiedra = enGrilla(ancho * (vertical ? .94 : .925) - anchoPiedra);
      escalaPiedra = tipo === "valle" ? anchoPiedra / 589 : 0;
      apoyo = horizonte * alto - (vertical ? 30 : alto * .2);
      columnas = [];
      const sumar = (x, w) => { const a = enGrilla(x), b = x + w >= ancho ? ancho : enGrilla(x + w); if (b > a) columnas.push([a, b - a, columnas.length]); };
      let x = 0, n = 3;
      while (x < ancho) {
        let w = Math.max(2, ANCHOS[n++ % ANCHOS.length] * escala);
        if (escalaPiedra && x < dondePiedra && x + w >= dondePiedra) {      // la Piedra entra con sus propias columnas
          sumar(x, dondePiedra - x);
          x = dondePiedra;
          COLUMNAS_PIEDRA.forEach(([p]) => { sumar(x, p * escalaPiedra); x += p * escalaPiedra; });
          x = Math.round(x);
          continue;
        }
        sumar(x, w);
        x += w;
      }
      if (tipo === "valle") afinar();
      lineas = [];
      const paso = vertical ? 5 : 9;
      for (let y = 0; y < alto; y += tipo !== "valle" && y > alto * PISO ? paso * (.6 + dado()) : paso * (tipo === "valle" ? 4.2 + dado() * 3.6 : 6 + dado() * 5)) lineas.push(enGrilla(y));
      lineas = [...new Set(lineas)];
      filas = Math.max(2, Math.ceil(total / px));
      ruido = Float32Array.from({ length: 4093 }, dado);
      chico.width = columnas.length;
      chico.height = filas;
      pixeles = c.createImageData(columnas.length, filas);
      const dpr = Math.min(devicePixelRatio || 1, 2);
      lienzo.width = Math.round(ancho * dpr);
      lienzo.height = Math.round(total * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (tipo === "valle") {
        base = new Float32Array(columnas.length * filas);
        if (texto) {
          const a = texto.getBoundingClientRect(), b = lugar.getBoundingClientRect();
          const zona = r => [r.left - b.left, r.top - b.top, r.right - b.left, r.bottom - b.top];
          zonaTexto = zona(a);
          zonaBajada = zona(texto.querySelector(".lead").getBoundingClientRect());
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

  if (document.querySelector("[data-mosaico=valle], [data-cueva]")) cargar();
  document.querySelectorAll("[data-mosaico]").forEach(crear);
})();
