/* INNA · la tierra por dentro
   Sigue la imagen de la portada hacia abajo: cada [data-cueva] es una ventana a las cavernas que hay
   bajo la sierra. Usa las mismas columnas, vetas y escala de calor que mosaico.js (window.MOSAICO).

   Tipos:  galeria                                          dos túneles con rieles y una vagoneta
           web, sistemas, auto, proceso, equipo             la caverna de cada sección, con el texto en el hueco
           tesoro                                           el ámbar grande del cierre

   Los ámbares chicos se encienden de a poco y nunca del todo. El único que brilla entero es el del cierre.
   La roca se dibuja una vez; después sólo se repintan los ámbares, si se ven en pantalla.
   Con "menos movimiento" queda un cuadro quieto. */
(() => {
  "use strict";
  const M = window.MOSAICO;
  if (!M) return;
  const { CALOR, ANCHOS, azar, altura, limitar, suave, franja } = M;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");

  /* Ámbares tallados. Cada uno es [contorno, cara de adelante], con la misma cantidad de puntas, de 0 a 1.
     Entre punta y punta queda una cara, que recibe la luz según hacia dónde mira */
  const TALLAS = [
    [[[.3, .02], [.66, 0], [.95, .3], [1, .62], [.7, 1], [.26, .94], [0, .55], [.06, .24]], [[.36, .2], [.58, .18], [.74, .38], [.72, .58], [.56, .74], [.34, .7], [.2, .5], [.24, .32]]],
    [[[.46, 0], [.82, .16], [1, .5], [.8, .86], [.42, 1], [.1, .8], [0, .4], [.18, .1]], [[.46, .22], [.64, .28], [.72, .48], [.62, .68], [.42, .76], [.26, .62], [.22, .42], [.3, .28]]],
    [[[.2, .1], [.54, 0], [.88, .12], [1, .44], [.86, .84], [.5, 1], [.14, .86], [0, .46]], [[.3, .28], [.5, .2], [.68, .28], [.74, .46], [.66, .66], [.46, .74], [.28, .64], [.2, .44]]]
  ];
  const dentro = (puntas, x, y) => {
    let si = false;
    for (let i = 0, j = puntas.length - 1; i < puntas.length; j = i++) {
      const [ax, ay] = puntas[i], [bx, by] = puntas[j];
      if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) si = !si;
    }
    return si;
  };

  /* Cada caverna. T: donde empieza el texto; B: donde empieza la muestra de abajo; H: alto; e: escala.
     techo y piso: [x de 0 a 1, y]. ambares: [x, "techo" | "piso" | y, tamaño]. rieles: [desde, hasta, y] */
  const CUEVAS = {
    galeria: (H, e, c) => ({
      huecos: c ? [
        { techo: [[-.1, .17 * H], [.3, .13 * H], [.62, .19 * H], [.8, .3 * H]], piso: [[-.1, .4 * H], [.8, .4 * H]], de: -.1, a: .74 },
        { techo: [[.2, .66 * H], [.34, .58 * H], [.7, .55 * H], [1.1, .6 * H]], piso: [[.2, .84 * H], [1.1, .84 * H]], de: .24, a: 1.1 },
        { techo: [[0, .3 * H], [1, .3 * H]], piso: [[0, .7 * H], [1, .7 * H]], de: .52, a: .66 }
      ] : [
        { techo: [[-.1, .13 * H], [.14, .2 * H], [.3, .11 * H], [.46, .17 * H], [.6, .27 * H]], piso: [[-.1, .4 * H], [.6, .4 * H]], de: -.1, a: .575 },
        { techo: [[.3, .74 * H], [.4, .6 * H], [.56, .54 * H], [.7, .62 * H], [.84, .5 * H], [1.1, .57 * H]], piso: [[.3, .85 * H], [1.1, .85 * H]], de: .325, a: 1.1 },
        { techo: [[0, .3 * H], [1, .3 * H]], piso: [[0, .7 * H], [1, .7 * H]], de: .5, a: .555 }
      ],
      rieles: c ? [[-.1, .5, .385 * H], [.3, 1.1, .825 * H]] : [[-.1, .49, .385 * H], [.36, 1.1, .835 * H]],
      marcos: c ? [[.12, 0], [.38, 0], [.76, 1], [.94, 1]] : [[.07, 0], [.19, 0], [.37, 0], [.64, 1], [.78, 1], [.93, 1]],
      vagoneta: c ? [.4, .825 * H] : [.705, .835 * H],
      ambares: c ? [[.9, .2 * H, 62], [.09, .68 * H, 74], [.3, .92 * H, 34], [.22, "techo", 26], [.8, .47 * H, 32]]
        : [[.76, .2 * H, 92], [.115, .7 * H, 108], [.9, .33 * H, 44], [.27, .56 * H, 40], [.255, "techo", 34], [.5, .95 * H, 46], [.64, .4 * H, 30], [.855, .96 * H, 34], [.02, .55 * H, 30]]
    }),

    web: (H, e, c, T, B) => c ? movil(T, B, [[.86, "techo", 40], [.12, "techo", 22]]) : ({
      huecos: [{ techo: [[0, .5 * T], [.05, .3 * T], [.2, .42 * T], [.34, .22 * T], [.5, .5 * T], [.62, .5 * T], [.7, 1.2 * T], [.77, .8 * T], [.86, 1.5 * T], [.94, 1.9 * T], [1, 2.3 * T]], piso: [[0, B - 40 * e], [.06, B + 20 * e], [.6, B + 20 * e], [.66, B - 56 * e], [1, B - 56 * e]] }],
      rieles: [[.65, 1.1, B - 68 * e]], marcos: [[.74, 0], [.9, 0]],
      ambares: [[.705, "techo", 54], [.965, 1.2 * T, 74], [.835, .62 * T, 34], [.035, B + 190 * e, 40], [.965, B + 300 * e, 36]]
    }),
    sistemas: (H, e, c, T, B) => c ? movil(T, B, [[.9, "techo", 34], [.55, "techo", 20]]) : ({
      huecos: [{ techo: [[0, .3 * T], [.12, .5 * T], [.3, .25 * T], [.48, .45 * T], [.6, .8 * T], [.68, .5 * T], [.8, .95 * T], [.88, .7 * T], [1, 1.3 * T]], piso: [[0, B - 20 * e], [.07, B + 20 * e], [.54, B + 20 * e], [.6, B - 34 * e], [1, B - 34 * e]] }],
      rieles: [[.58, 1.1, B - 46 * e]], marcos: [[.66, 0], [.94, 0]], vagoneta: [.795, B - 46 * e],
      ambares: [[.6, "techo", 40], [.8, "techo", 62], [.985, .7 * T, 46], [.03, B + 150 * e, 54]]
    }),
    auto: (H, e, c, T, B) => c ? movil(T, B, [[.8, "techo", 30], [.94, "techo", 46]]) : ({
      huecos: [{ techo: [[0, .6 * T], [.08, .3 * T], [.26, .45 * T], [.44, .3 * T], [.6, .5 * T], [.655, 1.7 * T], [.69, .7 * T], [.76, 1.2 * T], [.8, 2.5 * T], [.835, .9 * T], [.93, 1.6 * T], [1, 2.6 * T]], piso: [[0, B - 30 * e], [.06, B + 20 * e], [.6, B + 20 * e], [.68, B - 40 * e], [.735, B - 130 * e], [.77, B - 36 * e], [.88, B - 60 * e], [.94, B - 150 * e], [1, B - 180 * e]] }],
      ambares: [[.655, "techo", 40], [.8, "techo", 50], [.735, "piso", 58], [.955, "piso", 84], [.88, .5 * T, 40], [.03, B + 60 * e, 36]]
    }),
    proceso: (H, e, c, T, B) => c ? movil(T, B, [[.88, "techo", 48], [.3, "techo", 22]]) : ({
      huecos: [{ techo: [[0, .4 * T], [.1, .55 * T], [.28, .3 * T], [.5, .5 * T], [.64, .6 * T], [.72, 1.1 * T], [.82, .7 * T], [.9, 1.2 * T], [1, 1.5 * T]], piso: [[0, B - 40 * e], [.06, B + 20 * e], [.6, B + 20 * e], [.7, B - 6 * e], [.86, B - 12 * e], [.93, B - 80 * e], [1, B - 96 * e]] }],
      rieles: [[.63, 1.1, B - 108 * e]], marcos: [[.97, 0]],
      ambares: [[.72, "techo", 60], [.9, "techo", 44], [.985, .7 * T, 66], [.62, .3 * T, 30], [.03, B + 120 * e, 62]]
    }),
    equipo: (H, e, c, T, B) => c ? movil(T, B, [[.84, "techo", 52], [.14, "techo", 26]]) : ({
      huecos: [{ techo: [[0, .5 * T], [.1, .7 * T], [.24, .4 * T], [.4, .65 * T], [.56, .4 * T], [.7, .6 * T], [.86, .45 * T], [1, .8 * T]], piso: [[0, H - 150 * e], [.08, H - 90 * e], [.2, H - 60 * e], [.36, H - 84 * e], [.52, H - 56 * e], [.64, H - 70 * e], [1, H - 66 * e]] }],
      rieles: [[-.1, 1.1, H - 100 * e]], marcos: [],
      ambares: [[.1, "techo", 46], [.52, "techo", 34], [.93, "techo", 58], [.04, H - 60 * e, 70], [.36, H - 34 * e, 44], [.76, H - 28 * e, 38]]
    }),

    tesoro: (H, e, c, T, B) => ({
      huecos: [{
        techo: c ? [[0, .4 * T], [.14, .7 * T], [.3, .35 * T], [.5, .55 * T], [.72, .3 * T], [.88, .75 * T], [1, .5 * T]]
          : [[0, .56 * H], [.05, .43 * H], [.1, .36 * H], [.15, .22 * H], [.2, .26 * H], [.27, .11 * H], [.36, .15 * H], [.44, .06 * H], [.54, .1 * H], [.64, .05 * H], [.73, .16 * H], [.8, .12 * H], [.86, .3 * H], [.92, .33 * H], [1, .52 * H]],
        piso: c ? [[0, H - 120], [.14, H - 84], [.3, H - 46], [.7, H - 42], [.86, H - 78], [1, H - 128]]
          : [[0, .72 * H], [.06, .75 * H], [.14, .84 * H], [.24, .88 * H], [.34, .915 * H], [.66, .92 * H], [.78, .87 * H], [.87, .81 * H], [.94, .74 * H], [1, .7 * H]]
      }],
      rieles: c ? [] : [[-.1, .3, .725 * H]], marcos: c ? [] : [[.045, 0]], vagoneta: c ? null : [.205, .725 * H],
      ambares: c ? [[.1, H - 60, 34], [.9, H - 66, 42], [.14, "techo", 26], [.88, "techo", 32]]
        : [[.15, "techo", 50], [.27, "techo", 34], [.73, "techo", 40], [.9, .22 * H, 78], [.06, .2 * H, 62], [.8, .1 * H, 30], [.11, .93 * H, 54], [.87, "piso", 58], [.95, .88 * H, 42], [.2, "piso", 32], [.79, .95 * H, 30]],
      tesoro: c ? [.5, H - 30, 200] : [.5, H - 58 * e, 330 * e]
    })
  };
  /* En el celular el texto ocupa todo: la caverna es el techo y el piso, con el riel arriba de la muestra */
  const movil = (T, B, ambares) => ({
    huecos: [{ techo: [[0, .5 * T], [.12, .35 * T], [.3, .2 * T], [.55, .4 * T], [.75, .3 * T], [.9, .6 * T], [1, .8 * T]], piso: [[0, B - 22], [.3, B - 14], [.7, B - 16], [1, B - 26]] }],
    rieles: [[-.1, 1.1, B - 32]], marcos: [], ambares
  });
  const TONO = { galeria: .1, web: .1, sistemas: .115, auto: .13, proceso: .145, equipo: .16, tesoro: .15 };   // la roca se entibia al bajar

  const crear = lugar => {
    const tipo = lugar.dataset.cueva, lienzo = document.createElement("canvas"), g = lienzo.getContext("2d");
    if (!g) return;
    lugar.append(lienzo);
    let ancho = 0, alto = 0, B0 = 0, gemas = [], pedido = 0, antes = 0, reloj = 3, aLaVista = false, cerca = false;

    const medir = () => {
      if (!cerca || !M.listo()) return;
      const W = lugar.clientWidth, H = lugar.clientHeight, caja = lugar.getBoundingClientRect();
      const texto = lugar.parentElement.querySelector(".tramo-copy, .closing-copy"), abajo = lugar.parentElement.querySelector(".ventana, .team");
      /* El hueco sigue a los renglones, no a la caja: así la roca puede bajar al lado del texto */
      const r = texto && [...texto.children].map(n => { const q = document.createRange(); q.selectNodeContents(n); return n.matches(".closing-actions") ? n.getBoundingClientRect() : q.getBoundingClientRect(); })
        .reduce((a, b) => ({ left: Math.min(a.left, b.left), top: Math.min(a.top, b.top), right: Math.max(a.right, b.right), bottom: Math.max(a.bottom, b.bottom) })), T = r ? r.top - caja.top : 0;
      /* offsetTop no se entera de la entrada animada de la muestra */
      const B = abajo ? abajo.offsetTop + (abajo.offsetParent === lugar.parentElement ? 0 : abajo.offsetParent.offsetTop) : H;
      if (!W || !H || (W === ancho && H === alto && B === B0)) return;
      ancho = W; alto = H; B0 = B;
      dibujar(W, H, T, B, r && [r.left - caja.left, T, r.right - caja.left, r.bottom - caja.top]);
    };

    const dibujar = (W, H, T, B, zona) => {
      const chico = W < 940, e = chico ? 1 : Math.max(.7, W / 1400), px = Math.max(3, Math.round(W / 1440 * 3));
      const cueva = CUEVAS[tipo](H, e, chico, T, B), dado = azar(4371), filas = Math.ceil(H / px), anchos = Math.ceil(W / px);
      const enGrilla = v => Math.round(v / px);
      lienzo.width = W; lienzo.height = H;

      /* Las columnas son las mismas en todas las ventanas: la tierra es una sola */
      const columnas = [], escala = Math.max(.2, W / 1600 * .5);
      for (let x = 0, n = 3; x < W;) {
        const w = Math.max(6, ANCHOS[n++ % ANCHOS.length] * escala), a = enGrilla(x), b = Math.min(enGrilla(x + w), anchos);
        if (b > a) columnas.push([a, b - a]);
        x += w;
      }
      const ruido = Float32Array.from({ length: 4093 }, dado);
      const celdas = [0];
      while (celdas.at(-1) < H) celdas.push(celdas.at(-1) + (chico ? 30 : 46) * (.8 + dado() * .7) * e);

      const limites = columnas.map(([a, w], i) => {
        const u = (a + w / 2) * px / W, x0 = a * px, x1 = (a + w) * px;
        return cueva.huecos.filter(h => u > (h.de ?? -1) && u < (h.a ?? 2)).map((h, k) => {
          const flojo = ruido[(i * 31 + k * 7) % 4093] - .5, colgante = ruido[(i * 53 + k * 11) % 4093];
          let techo = altura(h.techo, u) + flojo * 26 * e + (colgante > .84 ? 26 * e : 0), piso = altura(h.piso, u) + ruido[(i * 17 + k) % 4093] * 9 * e;
          if (zona && x1 > zona[0] - 10 && x0 < zona[2] + 10) { techo = Math.min(techo, zona[1] - 14); piso = Math.max(piso, Math.min(zona[3] + 14, H)); }
          return [enGrilla(techo), enGrilla(piso)];
        });
      });
      const columnaDe = u => Math.max(columnas.findIndex(([a, w]) => u * W < (a + w) * px), 0);

      /* Ámbares: en la roca, o asomados al techo o al piso de la caverna */
      const luces = (cueva.ambares || []).map(([u, y, s], n) => {
        const t = s * (chico ? 1 : e), l = limites[columnaDe(u)][0] || [0, filas];
        const cy = y === "techo" ? l[0] * px - t * .12 : y === "piso" ? l[1] * px - t * .1 : y;
        return { x: u * W, y: cy, w: t * (.8 + .35 * ruido[n * 41 + 5]), h: t, fuerza: .15, radio: t * 1.6, n };
      });
      const gran = cueva.tesoro;
      if (gran) luces.push({ x: gran[0] * W, y: gran[1] - gran[2] * .33, w: gran[2], h: gran[2] * .72, fuerza: .62, radio: gran[2] * (chico ? .95 : 1.25), n: 99, tesoro: true });

      const datos = g.createImageData(anchos, filas), d = datos.data, tono = TONO[tipo];
      const pintar = (x, y, calor) => {
        if (x < 0 || y < 0 || x >= anchos || y >= filas) return;
        const n = (y * anchos + x) * 4, q = (limitar(calor, 0, 1) * 255) | 0;
        d[n] = CALOR[q * 3]; d[n + 1] = CALOR[q * 3 + 1]; d[n + 2] = CALOR[q * 3 + 2]; d[n + 3] = 255;
      };
      const luz = (x, y) => luces.reduce((t, l) => {
        const dx = x - l.x, dy = (y - l.y) * 1.15, q = (dx * dx + dy * dy) / (l.radio * l.radio);
        return q > 7 ? t : t + l.fuerza * Math.exp(-q);
      }, 0);

      columnas.forEach(([a, w], i) => {
        const cx = (a + w / 2) * px, huecos = limites[i], az = ruido[i * 7 % 4093], veta = 27 + i * 5 % 27;
        let c = 0;
        for (let j = 0; j < filas; j++) {
          const y = (j + .5) * px;
          while (c < celdas.length - 2 && y > celdas[c + 1]) c++;
          let calor;
          const hueco = huecos.find(h => j >= h[0] && j < h[1]);
          if (hueco) {
            /* Aire: recuadros de un solo tono, como el cielo de la portada */
            const tapa = zona && cx > zona[0] - 20 && cx < zona[2] + 20 && y > zona[1] - 20 && y < zona[3] + 10;
            calor = .03 + ruido[(i * 37 + c * 71) % 4093] * .035 + Math.min(luz(cx, (celdas[c] + celdas[c + 1]) / 2) * .8, tapa ? .16 : .5);
          } else {
            const vuelta = (y / px * 3 + i * 83) % 880, f = franja(veta, 60 + (vuelta < 440 ? vuelta : 880 - vuelta));
            const arriba = huecos.reduce((m, h) => j >= h[1] ? Math.min(m, j - h[1]) : m, 999) * px, techo = huecos.reduce((m, h) => j < h[0] ? Math.min(m, h[0] - 1 - j) : m, 999) * px;
            const estrato = .035 * Math.sin(y / (58 * e) + az * 2.4);
            const l = luz(cx, y);
            calor = tono + estrato + f * .2 + (.2 + .16 * az) * Math.exp(-arriba / ((7 + 16 * az) * e)) + .12 * Math.exp(-techo / ((5 + 12 * az) * e))
              + l * (.62 + f * .5) + (gran ? l * .55 * Math.exp(-Math.min(arriba, techo) / (26 * e)) : 0);
            calor = Math.min(calor, gran ? .9 : .62);
          }
          for (let k = 0; k < w; k++) pintar(a + k, j, calor);
        }
      });

      /* Madera, rieles y vagoneta: siluetas sobre la misma grilla */
      const caja = (x, y, w, h, calor) => { for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) pintar(x + k, y + j, calor + luz((x + k) * px, (y + j) * px) * .35); };
      const u1 = v => Math.max(1, Math.round(v * (chico ? .8 : e) * 3 / px));
      (cueva.marcos || []).forEach(([u, cual]) => {
        const x = enGrilla(u * W), l = limites[columnaDe(u)][cual], medio = u1(9);
        if (!l) return;
        const techo = Math.max(...[-1, 0, 1].map(k => limites[limitar(columnaDe(u) + k, 0, limites.length - 1)][cual]?.[0] ?? 0)) + u1(1), piso = l[1];
        caja(x - medio - u1(2), techo, medio * 2 + u1(4), u1(2), .4);
        caja(x - medio, techo + u1(2), u1(2), piso - techo - u1(2), .33);
        caja(x + medio - u1(2), techo + u1(2), u1(2), piso - techo - u1(2), .28);
        for (let y = techo + u1(20); y < piso - u1(14); y += u1(16)) caja(x - medio, y, medio * 2, u1(1), .26);      // las altas llevan travesaños
      });
      (cueva.rieles || []).forEach(([de, a, y]) => {
        const x0 = Math.max(enGrilla(de * W), 0), x1 = Math.min(enGrilla(a * W), anchos), yy = enGrilla(y);
        for (let x = x0; x < x1; x++) {
          const l = limites[columnaDe((x + .5) * px / W)].find(h => yy >= h[0] - 1 && yy <= h[1] + 2);
          if (!l) continue;
          caja(x, yy, 1, 1, .5);
          const p = x % u1(8);
          if (p < u1(4)) caja(x, yy + 1, 1, u1(1), .3);
          if (x % u1(24) < u1(2) && l[1] > yy + 2) caja(x, yy + 2, 1, l[1] - yy - 2, .24);     // puntales donde el piso baja
        }
      });
      if (cueva.vagoneta) {
        const [u, y] = cueva.vagoneta, x = enGrilla(u * W), yy = enGrilla(y), m = u1(13), h = u1(12);
        for (let j = 0; j < h; j++) { const w = m - Math.round(j / h * u1(4)); caja(x - w, yy - h - u1(3) + j, w * 2, 1, j ? .34 - j / h * .1 : .6); }
        [-1, 1].forEach(s => { caja(x + s * u1(6) - u1(2), yy - u1(4), u1(4), u1(4), .42); caja(x + s * u1(6) - u1(1), yy - u1(3), u1(2), u1(2), .14); });
        luces.push({ x: (x - u1(4)) * px, y: (yy - h - u1(5)) * px, w: 40 * (chico ? .8 : e), h: 30 * (chico ? .8 : e), n: 7, suelto: true }, { x: (x + u1(5)) * px, y: (yy - h - u1(4)) * px, w: 30 * (chico ? .8 : e), h: 24 * (chico ? .8 : e), n: 11, suelto: true });
      }

      const molde = document.createElement("canvas");
      molde.width = anchos; molde.height = filas;
      molde.getContext("2d").putImageData(datos, 0, 0);
      g.imageSmoothingEnabled = false;
      g.drawImage(molde, 0, 0, anchos * px, filas * px);
      g.fillStyle = "rgba(255, 240, 211, .035)";
      columnas.forEach(([a]) => { if (a) g.fillRect(a * px, 0, 1, H); });

      gemas = luces.map(l => tallar(l, px, W, H));
      brillar();
    };

    /* Un ámbar apagado y encendido. Se guarda también la roca que tiene detrás */
    const tallar = (l, px, W, H) => {
      const cw = Math.max(4, Math.round(l.w / px)), ch = Math.max(4, Math.round(l.h / px)), halo = l.suelto ? 0 : Math.round(Math.max(cw, ch) * (l.tesoro ? .5 : .55));
      const x0 = Math.round(l.x / px - cw / 2) - halo, y0 = Math.round(l.y / px - ch / 2) - halo, w = cw + halo * 2, h = ch + halo * 2;
      const fondo = document.createElement("canvas"); fondo.width = w * px; fondo.height = h * px;
      fondo.getContext("2d").drawImage(lienzo, x0 * px, y0 * px, w * px, h * px, 0, 0, w * px, h * px);
      const capa = encendido => {
        const c = document.createElement("canvas"), k = c.getContext("2d"); c.width = w; c.height = h;
        if (encendido && halo) {      // resplandor en escalones
          const paso = Math.max(2, Math.round(halo / 5));
          for (let y = 0; y < h; y += paso) for (let x = 0; x < w; x += paso) {
            const q = Math.hypot((x + paso / 2 - w / 2) / (w / 2), (y + paso / 2 - h / 2) / (h / 2));
            if (q < 1) { k.fillStyle = `rgba(251, 169, 81, ${(1 - q) ** 1.6 * (l.tesoro ? .5 : .34)})`; k.fillRect(x, y, paso, paso); }
          }
        }
        const [borde, frente] = TALLAS[l.tesoro ? 0 : l.n % TALLAS.length], espejo = !l.tesoro && l.n % 2;
        for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
          const u = espejo ? 1 - (x + .5) / cw : (x + .5) / cw, v = (y + .5) / ch;
          if (!dentro(borde, u, v)) continue;
          let cara;
          if (dentro(frente, u, v)) cara = .8 + .16 * (1 - v) - (Math.abs(u + v - .92) < .035 ? -.14 : 0);      // un reflejo le cruza la cara
          else {
            const n = borde.length, k = borde.findIndex((_, q) => dentro([borde[q], borde[(q + 1) % n], frente[(q + 1) % n], frente[q]], u, v)), a = borde[Math.max(k, 0)], b = borde[(Math.max(k, 0) + 1) % n];
            const mx = (a[0] + b[0]) / 2 - .5, my = (a[1] + b[1]) / 2 - .5;
            cara = .5 - (my * .8 + (espejo ? -mx : mx) * .5) * .75;                    // la luz viene de arriba a la izquierda
          }
          const veta = (franja(54 + ((x / 2 | 0) + l.n) % 24, (y * 23 + x * 5) % 511) - .5) * .1;
          const base = cara + veta, calor = l.tesoro ? (encendido ? .6 + base * .42 : .5 + base * .36) : (encendido ? .42 + base * .42 : .2 + base * .36);
          const q = (limitar(calor, 0, 1) * 255 | 0) * 3;
          k.fillStyle = `rgb(${CALOR[q]},${CALOR[q + 1]},${CALOR[q + 2]})`;
          k.fillRect(halo + x, halo + y, 1, 1);
        }
        return c;
      };
      return { x: x0 * px, y: y0 * px, w: w * px, h: h * px, fondo, apagado: capa(false), encendido: capa(true), tesoro: l.tesoro, fase: l.n * 1.7, ritmo: 5 + l.n % 5 * .9 };
    };

    const brillar = () => {
      gemas.forEach(m => g.drawImage(m.fondo, m.x, m.y));      // primero toda la roca: los resplandores se pueden pisar
      gemas.forEach(encender);
    };
    const encender = m => {
      const onda = .5 + .5 * Math.sin(reloj * Math.PI * 2 / m.ritmo + m.fase);
      g.drawImage(m.apagado, m.x, m.y, m.w, m.h);
      g.globalAlpha = m.tesoro ? .78 + .22 * onda : .06 + .46 * suave(onda);      // los chicos nunca llegan a encenderse del todo
      g.drawImage(m.encendido, m.x, m.y, m.w, m.h);
      g.globalAlpha = 1;
    };

    const cuadro = ahora => {
      pedido = requestAnimationFrame(cuadro);
      if (ahora - antes < 80) return;                      // las luces son lentas: alcanza con 12 por segundo
      reloj += Math.min((ahora - antes) / 1000, .2);
      antes = ahora;
      brillar();
    };
    const decidir = () => {
      const andar = aLaVista && !document.hidden && !quieto.matches;
      if (andar && !pedido) { antes = performance.now(); pedido = requestAnimationFrame(cuadro); }
      if (!andar && pedido) { cancelAnimationFrame(pedido); pedido = 0; }
    };

    /* Cada una se dibuja recién al acercarse: así la página abre rápido en celulares lentos */
    new IntersectionObserver(([e], ojo) => { if (e.isIntersecting) { cerca = true; ojo.disconnect(); medir(); } }, { rootMargin: "900px 0px" }).observe(lugar);
    M.alCargar(medir);
    new ResizeObserver(medir).observe(lugar);
    document.fonts?.ready.then(medir);
    new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; decidir(); }).observe(lugar);
    document.addEventListener("visibilitychange", decidir);
    quieto.addEventListener("change", decidir);
  };
  document.querySelectorAll("[data-cueva]").forEach(crear);
})();
