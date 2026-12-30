/* INNA · el tesoro
   El cierre de Inicio: lo más hondo de la sierra, con el ámbar grande arriba de una escalinata.
   Usa las columnas y las franjas de la portada (window.MOSAICO), con la roca más oscura.
   El ámbar es resina: redondeado, armado en columnas, y se deshace en franjas donde se mete en la piedra.
   Se ve de lejos: la sala entera, con el ámbar en el medio. La escena mide siempre 600 x 512 y el CSS la agranda sin suavizar. Sale del estudio de docs/inna-web/cuevas/.
   Se dibuja al acercarse; con "menos movimiento" queda un cuadro quieto. */
(() => {
  "use strict";
  const M = window.MOSAICO, lugar = document.querySelector("[data-tesoro]");
  if (!M || !lugar) return;
  const ANCHO = 600, ALTO = 512, CX = 300, CY = 367, TAU = Math.PI * 2, { limitar, suave } = M;
  const semilla = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const azar = (a, b) => { let n = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
  const franja = (n, y) => { y = Math.abs(y | 0) % 1024; return M.franja(n, y < 512 ? y : 1023 - y); };
  const rampa = pasos => {
    const p = pasos.map(([v, c]) => [v, [1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16))]), r = new Uint8Array(768);
    for (let n = 0, i = 0; n < 256; n++) {
      const v = n / 255; while (i < p.length - 2 && v > p[i + 1][0]) i++;
      const f = limitar((v - p[i][0]) / (p[i + 1][0] - p[i][0]), 0, 1);
      for (let k = 0; k < 3; k++) r[n * 3 + k] = p[i][1][k] + (p[i + 1][1][k] - p[i][1][k]) * f;
    }
    return r;
  };
  const ROCA = rampa([[0, "#06080e"], [.13, "#0c1018"], [.26, "#161620"], [.38, "#241f2c"], [.5, "#3a2a38"], [.6, "#613c42"], [.7, "#9c5142"], [.82, "#dc8449"], [.92, "#f4ad5c"], [1, "#ffd290"]]);
  const AMBAR = rampa([[0, "#1c1218"], [.2, "#46262b"], [.38, "#7e3c37"], [.54, "#b9563f"], [.68, "#e07c43"], [.82, "#f8a950"], [.92, "#ffc673"], [1, "#ffe6b4"]]);
  const color = (r, v, a = 1) => { const q = (limitar(v, 0, 1) * 255 | 0) * 3; return `rgba(${r[q]},${r[q + 1]},${r[q + 2]},${a})`; };
  const partir = (x0, x1, n, k) => { const l = []; for (let x = x0; x < x1;) { const w = Math.min(Math.max(2, Math.round(M.ANCHOS[n++ % 27] * k)), x1 - x); l.push([x, w]); x += w; } return l; };
  const lona = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; };

  /* Los chicos van salteados: hay escalones vacíos a propósito.
     [x, y, tamaño, semilla, forma, luz que deja en la roca] */
  const AMBARES = [
    [CX, CY, 20, 52, "tesoro", 0], [230, 401, 7, 33], [242, 402, 4, 43], [343, 387, 4, 23],
    [430, 433, 6, 63], [184, 305, 5, 7, "gota"], [438, 322, 6, 17, "gota"]
  ].map(([x, y, s, n, forma = "canto", f = .62]) => ({ x, y, s, n, forma, f, r: 12 + s * 2.9 }));
  const LUCES = [{ x: CX, y: CY, r: 112, ry: 84, f: .62 }, { x: CX, y: CY + 6, r: 38, f: .4 }, { x: 526, y: 388, r: 16, f: .4 }, ...AMBARES];
  const luz = (x, y) => LUCES.reduce((t, l) => { const q = ((x - l.x) / l.r) ** 2 + ((y - l.y) / (l.ry || l.r)) ** 2; return q < 6 ? t + l.f * Math.exp(-q) : t; }, 0);

  /* La forma sale de juntar gotas de resina */
  const FORMAS = {
    canto: r => [[0, 0, .6], ...Array.from({ length: 3 + (r() * 2 | 0) }, () => { const a = r() * TAU, l = .4 + r() * .24; return [Math.cos(a) * l * 1.15, Math.sin(a) * l * .75, .28 + r() * .18]; })],
    gota: r => [[0, -1.1, .2], [(r() - .5) * .1, -.75, .24], [(r() - .5) * .12, -.36, .32], [0, .14, .5], [(r() - .5) * .3, .36, .4]],
    tesoro: () => [[-.04, 0, .64], [.5, .16, .44], [-.54, .2, .4], [.18, -.38, .4], [-.3, -.26, .36], [.9, .4, .24], [-.92, .42, .22]]
  };
  const tallar = a => {
    const { s } = a, r = semilla(a.n * 7919 + 13), gotas = FORMAS[a.forma](r), m = Math.ceil(s * 1.7), gran = a.forma === "tesoro", cuelga = a.forma === "gota", cols = [];
    for (let x = 0; x < m * 2;) { const w = Math.min(Math.max(s > 7 ? 2 : 1, Math.round(s * (.08 + .16 * r()))), m * 2 - x); cols.push([x, w, 54 + (r() * 24 | 0), r()]); x += w; }
    const campo = (u, v) => gotas.reduce((f, [x, y, c]) => { const q = c * c / ((u - x) ** 2 + (v - y) ** 2 + 1e-4); return f + q * q; }, 0);
    const capa = viva => {
      const [c, g] = lona(m * 2, m * 2);
      cols.forEach(([x, w, f, b]) => {
        const u = (x + w / 2 - m) / s, ys = [];
        for (let y = 0; y < m * 2; y++) if (campo(u, (y + .5 - m) / s) > 1) ys.push(y);
        if (!ys.length) return;
        const y0 = cuelga ? Math.max(ys[0], Math.round(m + s * (-.95 + b * .12))) : ys[0], y1 = cuelga ? ys.at(-1) + 1 : Math.min(ys.at(-1) + 1, Math.round(m + s * (.5 + b * .14)));
        for (let y = y0; y < y1; y++) {
          const p = (y - y0 + .5) / (y1 - y0), v = (y + .5 - m) / s;
          const hundido = limitar(cuelga ? (-.42 - v) / .5 : (v - .02) / .56, 0, 1);      // hacia la roca se enfría y se deshace
          const z = .34 + .34 * Math.exp(-(((u - .08) / .5) ** 2) - ((v - .06) / .46) ** 2) + (franja(f, p * 410) - .45) * .2 - .1 * limitar(u, -1, 1) - .12 * p + (y - y0 < Math.max(1, s * .1) ? .16 * (.5 + b) : 0);
          g.fillStyle = color(AMBAR, (viva ? z * 1.1 + .1 : z * .82) + (gran ? .16 : 0) - hundido * .3, 1 - Math.round(suave(hundido) * (.55 + .7 * franja(f, y * 9)) * 6) / 6);
          g.fillRect(x, y, w, 1);
        }
      });
      return c;
    };
    const t = Math.ceil(gran ? 68 : s * 2.4), [halo, k] = lona(t * 2, t * 2);
    partir(0, t * 2, 5, .1).forEach(([x, w]) => { for (let y = 0; y < t * 2; y += 6) { const q = Math.hypot((x + w / 2 - t) / t, (y + 3 - t) / t); if (q < 1) { k.fillStyle = `rgba(251,150,74,${(1 - q) ** 2 * .42})`; k.fillRect(x, y, w, 6); } } });
    return { ...a, gran, m, apagado: capa(false), encendido: capa(true), halo, t, fase: r() * TAU, ritmo: 6 + r() * 6 };
  };

  const crear = () => {
    const [lienzo, g] = lona(ANCHO, ALTO), [fondo, gf] = lona(ANCHO, ALTO), datos = gf.createImageData(ANCHO, ALTO), d = datos.data;
    const cols = partir(0, ANCHO, 0, .17), puntas = [[70, 30, 12], [124, 18, 9], [184, 34, 13], [226, 18, 9], [360, 16, 9], [438, 38, 14], [482, 20, 9], [540, 30, 12]];
    const punto = (x, w, y, v) => { const q = (limitar(v, 0, 1) * 255 | 0) * 3; for (let k = x; k < x + w; k++) { const o = (y * ANCHO + k) * 4; d[o] = ROCA[q]; d[o + 1] = ROCA[q + 1]; d[o + 2] = ROCA[q + 2]; d[o + 3] = 255; } };
    /* Techo en arco y piso en escalinata */
    const hueco = cols.map(([x, w], i) => {
      const u = x + w / 2, l = Math.abs(u - CX);
      const techo = 226 + (l / 300) ** 2 * 104 + puntas.reduce((t, [px, alto, a]) => t + alto * Math.max(0, 1 - Math.abs(u - px) / a) ** 1.1, 0) + (azar(i, 10) - .5) * 3;
      const escalon = [[25, 374], [48, 387], [76, 401], [110, 417], [154, 433], [186, 449], [214, 436], [250, 412], [999, 396]].find(([a]) => l < a)[1];
      const piso = escalon + (azar(i, 15) - .5) * 2;
      return [Math.round(techo), Math.round(piso)];
    });
    const libre = (i, y) => hueco[i] && y >= hueco[i][0] && y < hueco[i][1];
    const filas = [0]; for (let c = 0; filas.at(-1) < ALTO; c++) filas.push(filas.at(-1) + 14 + (azar(c, 10) * 12 | 0));
    cols.forEach(([x, w], i) => {
      const u = x + w / 2, a = azar(i, 9), b = azar(i, 31);
      for (let y = 0, c = 0; y < ALTO; y++) {
        if (y >= filas[c + 1]) c++;
        if (libre(i, y)) {      // aire: recuadros de un solo tono
          const my = (filas[c] + filas[c + 1]) / 2, n = azar(i * 5, c), brillo = .46 * Math.exp(-(((u - CX) / 82) ** 2) - ((my - CY + 6) / 74) ** 2);
          punto(x, w, y, (.05 + n * .05 + Math.min(luz(u, my), 1) * .2) * .87 + brillo * (.86 + n * .28));
          continue;
        }
        const piso = y >= hueco[i][1];
        let lejos = piso ? y - hueco[i][1] : hueco[i][0] - 1 - y;
        for (let j = 1; j < 5; j++) { if (libre(i - j, y)) lejos = Math.min(lejos, x - cols[i - j][0] - cols[i - j][1] + 4); if (libre(i + j, y)) lejos = Math.min(lejos, cols[i + j][0] - x - w + 4); }
        const f = franja(i * 4 % 27, (y + 2266) * 1.9);
        punto(x, w, y, Math.min(.88, (.12 + .27 * f + (piso ? .27 : .17) * Math.exp(-lejos / (2 + 5 * a))) * .675 + Math.min(luz(u, y & ~1), 1) * (.1 + .38 * f + (.18 + .3 * a) * Math.exp(-lejos / (6 + 16 * b)))));
      }
    });
    gf.putImageData(datos, 0, 0);
    /* La última vagoneta, que llegó hasta acá */
    const pieza = (x, y, w, h, v) => { gf.fillStyle = color(ROCA, v + Math.min(luz(x, y), 1) * .2); gf.fillRect(x, y, w, h); };
    pieza(478, 393, 122, 1, .56); pieza(478, 394, 122, 1, .36); for (let x = 480; x < 600; x += 7) pieza(x, 395, 4, 2, .42);
    for (let j = 0; j < 7; j++) pieza(506 + (j / 3 | 0), 383 + j, 18 - (j / 3 | 0) * 2, 1, j ? .5 - j * .02 : .62);
    pieza(509, 390, 4, 3, .3); pieza(517, 390, 4, 3, .3); [[508, 381, 4], [513, 380, 4], [518, 381, 4]].forEach(([x, y, w], j) => pieza(x, y, w, 3, .42 + j * .05));
    pieza(527, 376, 1, 17, .54); gf.fillStyle = "#ffc673"; gf.fillRect(526, 378, 3, 3);

    const gemas = AMBARES.map(tallar).reverse(), r = semilla(1017);
    const rayos = partir(0, ANCHO, 4, .1).filter(([x]) => Math.abs(x - CX) < 50).map(([x, w], i) => [x, w, azar(i, 9) * TAU, .3 + azar(i, 10) * .5, Math.exp(-(((x + w / 2 - CX) / 25) ** 2)) * (.45 + .55 * azar(i, 11))]);
    const polvo = Array.from({ length: 60 }, () => { const i = r() * cols.length | 0; return [cols[i][0] + r() * cols[i][1] | 0, ...hueco[i], r(), r()]; });

    const dibujar = t => {
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      g.drawImage(fondo, 0, 0);
      g.globalCompositeOperation = "lighter";
      rayos.forEach(([x, w, fase, v, k]) => { const alto = 140 * k * (.75 + .25 * Math.sin(t * v + fase)); for (let s = 0; s < 8; s++) { g.fillStyle = `rgba(240,132,70,${.2 * k * (1 - s / 8) ** 1.6})`; g.fillRect(x, Math.round(CY + 7 - alto * (s + 1) / 8), w, Math.ceil(alto / 8)); } });
      gemas.forEach(a => {
        const o = suave(.5 + .5 * Math.sin(t * TAU / a.ritmo + a.fase));
        g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.drawImage(a.apagado, a.x - a.m, a.y - a.m);
        g.globalAlpha = a.gran ? .75 + .25 * o : .1 + .4 * o; g.drawImage(a.encendido, a.x - a.m, a.y - a.m);
        g.globalCompositeOperation = "lighter"; g.globalAlpha *= a.gran ? .75 : .4; g.drawImage(a.halo, a.x - a.t, a.y - a.t);
      });
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      polvo.forEach(([x, techo, piso, v, f]) => { const q = .5 + .5 * Math.sin(t * (.6 + v) + f * 20); g.fillStyle = `rgba(255,186,104,${q * q * .6})`; g.fillRect(x, piso - (t * (2 + v * 5) + f * 999) % (piso - techo) | 0, 1, 1); });
    };

    const quieto = matchMedia("(prefers-reduced-motion: reduce)");
    let reloj = 3, antes = 0, pedido = 0, aLaVista = false;
    const cuadro = ahora => {
      pedido = requestAnimationFrame(cuadro);
      if (ahora - antes < 60) return;
      reloj += Math.min((ahora - antes) / 1000, .1); antes = ahora; dibujar(reloj);
    };
    const decidir = () => {
      const andar = aLaVista && !document.hidden && !quieto.matches;
      if (andar && !pedido) { antes = performance.now(); pedido = requestAnimationFrame(cuadro); }
      if (!andar && pedido) { cancelAnimationFrame(pedido); pedido = 0; }
    };
    dibujar(reloj);
    lugar.append(lienzo);
    new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; decidir(); }).observe(lugar);
    document.addEventListener("visibilitychange", decidir);
    quieto.addEventListener("change", decidir);
  };
  new IntersectionObserver(([e], ojo) => { if (e.isIntersecting) { ojo.disconnect(); M.alCargar(crear); } }, { rootMargin: "900px 0px" }).observe(lugar);
})();
