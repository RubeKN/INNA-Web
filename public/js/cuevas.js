/* INNA · el paisaje de fondo de Inicio
   Detrás de las secciones está siempre la sierra por dentro, cada vez más hondo, hasta el tesoro del cierre (js/tesoro.js).
   El fondo queda fijo en la pantalla (lo hace el CSS) y las secciones le pasan por encima; cambia de escena tapado por ellas.
   Mismas reglas que la portada: columnas desparejas, franjas ordenadas y aire en recuadros (window.MOSAICO).
   - La roca es siempre la misma y se oscurece hacia abajo.
   - El color va sólo en el agua, el vapor y la luz que dejan cerca. El ámbar es la excepción: uno chico, y no en todas.
   Cada escena mide 480 x 460 y el CSS la agranda sin suavizar. Lo importante va al medio: arriba y abajo hay roca
   de más para las pantallas altas, y a los costados para las anchas.
   Se dibuja al acercarse, se mueve sólo a la vista y queda quieta con "menos movimiento".
   Sale del estudio de docs/inna-web/cuevas/. */
(() => {
  "use strict";
  const M = window.MOSAICO;
  if (!M) return;
  const W = 480, H = 460, DY = 115, TAU = Math.PI * 2, LARGO = 512, ANCHOS = M.ANCHOS;
  const franja = (n, y) => { y = Math.abs(y | 0) % (LARGO * 2); return M.franja(n, y < LARGO ? y : LARGO * 2 - 1 - y); };
  const lim = (n, a, b) => n < a ? a : n > b ? b : n, mez = (a, b, t) => a + (b - a) * t, sua = t => t * t * (3 - 2 * t);
  const semilla = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const h2 = (a, b) => { let n = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
  const hex = c => [1, 3, 5].map(k => parseInt(c.substr(k, 2), 16));
  const rampa = l => { const p = l.map(([v, c]) => [v, hex(c)]), r = new Uint8Array(768); for (let n = 0, i = 0; n < 256; n++) { const v = n / 255; while (i < p.length - 2 && v > p[i + 1][0]) i++; const f = lim((v - p[i][0]) / (p[i + 1][0] - p[i][0]), 0, 1); for (let k = 0; k < 3; k++) r[n * 3 + k] = mez(p[i][1][k], p[i + 1][1][k], f); } return r; };
  const ROCA = rampa([[0, "#06080e"], [.13, "#0c1018"], [.26, "#161620"], [.38, "#241f2c"], [.5, "#3a2a38"], [.6, "#613c42"], [.7, "#9c5142"], [.82, "#dc8449"], [.92, "#f4ad5c"], [1, "#ffd290"]]);
  const TONOS = {
    campo: rampa([[0, "#080d14"], [.22, "#0f1f2a"], [.45, "#1a3b4b"], [.68, "#2f6c82"], [.86, "#64a5b5"], [1, "#bfe3e4"]]),
    penumbra: rampa([[0, "#090a13"], [.22, "#171425"], [.45, "#302741"], [.68, "#56477a"], [.86, "#8a7cb0"], [1, "#d2c8ea"]]),
    violeta: rampa([[0, "#0a0912"], [.22, "#1b1322"], [.45, "#3d2342"], [.68, "#744173"], [.86, "#ab73a6"], [1, "#e6c0dc"]]),
    ciruela: rampa([[0, "#0a0910"], [.22, "#1f131d"], [.45, "#492638"], [.68, "#87475d"], [.86, "#bf7c89"], [1, "#efc6c2"]]),
    terracota: rampa([[0, "#0b090e"], [.22, "#231518"], [.45, "#522a2b"], [.68, "#944a42"], [.86, "#d08060"], [1, "#f8cba4"]]),
  };
  const AMBAR = rampa([[0, "#1c1218"], [.2, "#46262b"], [.38, "#7e3c37"], [.54, "#b9563f"], [.68, "#e07c43"], [.82, "#f8a950"], [.92, "#ffc673"], [1, "#ffe6b4"]]);
  const lona = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; return [c, g]; };
  const partir = (x0, x1, n, k) => { const l = []; for (let x = x0; x < x1;) { const w = Math.min(Math.max(2, Math.round(ANCHOS[n++ % 27] * k)), x1 - x); l.push([x, w]); x += w; } return l; };
  /* Las columnas de la pared son una sola lista para toda la bajada: por eso los tramos encastran */
  const COLS = partir(0, W, 0, .19);
  const perfil = (p, x) => { if (typeof p === "function") return p(x); if (typeof p === "number") return p; let i = 0; while (i < p.length - 2 && x > p[i + 1][0]) i++; const [a, b] = p[i], [c, d] = p[i + 1]; return mez(b, d, sua(lim((x - a) / (c - a), 0, 1))); };

  /* ---------- Piedras: ámbar (resina redondeada) y piedras de color. Se arman en columnas y la roca les tapa un borde ---------- */
  const FORMAS = {
    canto: r => [[0, 0, .6], ...Array.from({ length: 3 + (r() * 2 | 0) }, () => { const a = r() * TAU, l = .4 + r() * .24; return [Math.cos(a) * l * 1.15, Math.sin(a) * l * .75, .28 + r() * .18]; })],
    gota: r => [[0, -1.1, .2], [(r() - .5) * .1, -.75, .24], [(r() - .5) * .12, -.36, .32], [0, .14, .5], [(r() - .5) * .3, .36, .4]]
  };
  const tallar = ({ s, forma = "canto", n = 1, fuerte = 0, cuelga = forma === "gota", suelta }, R = AMBAR) => {
    const r = semilla(n * 7919 + 13), bolas = FORMAS[forma](r), m = Math.ceil(s * 1.7), capas = [], cols = [];
    for (let x = 0; x < m * 2;) { const w = Math.min(Math.max(s > 7 ? 2 : 1, Math.round(s * (.08 + .16 * r()))), m * 2 - x); cols.push([x, w, 54 + (r() * 24 | 0), r()]); x += w; }
    const campo = (u, v) => bolas.reduce((f, [a, b, c]) => { const q = c * c / ((u - a) ** 2 + (v - b) ** 2 + 1e-4); return f + q * q; }, 0);
    const tramos = cols.map(([x, w, f, a]) => { const ys = []; for (let y = 0; y < m * 2; y++) if (campo((x + w / 2 - m) / s, (y + .5 - m) / s) > 1) ys.push(y); return ys.length ? [ys[0], ys.at(-1) + 1] : [0, 0]; });
    /* Borde de roca: come el pie (o la punta, si cuelga) a distinta altura en cada columna */
    tramos.forEach((t, i) => { const a = cols[i][3]; if (suelta || t[1] <= t[0]) return; if (cuelga) t[0] = Math.max(t[0], Math.round(m + s * (-.95 + a * .12))); else t[1] = Math.min(t[1], Math.round(m + s * (.5 + a * .14))); });
    for (const viva of [0, 1]) {
      const [c, g] = lona(m * 2, m * 2);
      cols.forEach(([x, w, f, a], i) => {
        const [y0, y1] = tramos[i], u = (x + w / 2 - m) / s;
        for (let y = y0; y < y1; y++) {
          const p = (y - y0 + .5) / (y1 - y0), v = (y + .5 - m) / s, dentro = Math.exp(-(((u - .08) / .5) ** 2) - ((v - .06) / .46) ** 2);
          let z = .34 + .34 * dentro + (franja(f, p * LARGO * .8) - .45) * .2 - .1 * lim(u, -1, 1) - .12 * p + (y - y0 < Math.max(1, s * .1) ? .16 * (.5 + a) : 0);
          z = viva ? z * 1.1 + .1 + fuerte * .16 : z * .82 + fuerte * .16;
          /* Hacia la roca se enfría y se va deshaciendo en franjas */
          const hundido = suelta ? 0 : lim(cuelga ? (-.42 - v) / .5 : (v - .02) / .56, 0, 1); z -= hundido * .3;
          const q = (lim(z, 0, 1) * 255 | 0) * 3; g.fillStyle = `rgba(${R[q]},${R[q + 1]},${R[q + 2]},${1 - Math.round(sua(hundido) * (.55 + .7 * franja(f, y * 9)) * 6) / 6})`; g.fillRect(x, y, w, 1);
        }
      });
      capas.push(c);
    }
    return { capas, m };
  };
  const resplandor = (radio, rgb = "251,150,74") => { const t = Math.ceil(radio), [c, g] = lona(t * 2, t * 2); partir(0, t * 2, 5, .1).forEach(([x, w]) => { for (let y = 0; y < t * 2; y += 6) { const q = Math.hypot((x + w / 2 - t) / t, (y + 3 - t) / t); if (q < 1) { g.fillStyle = `rgba(${rgb},${(1 - q) ** 2 * .42})`; g.fillRect(x, y, w, 6); } } }); return c; };

  /* ---------- Fósil: un pedazo de caparazón de gliptodonte, apenas más claro que la piedra ---------- */
  const caparazon = (x, y, f) => {
    const u = (x - f.x) / f.s, v = (y - f.y) / f.s, q = (u / 1.25) ** 2 + (v / .86) ** 2;
    if (q > 1 || v > 0) return 0;
    const paso = 11, fila = Math.round((y - f.y) / (paso * .84)), cx = f.x + (Math.round((x - f.x) / paso - (fila & 1) * .5) + (fila & 1) * .5) * paso, cy = f.y + fila * paso * .84;
    const d = Math.hypot(x + .5 - cx, y + .5 - cy);
    const roseta = d < 2.4 ? .9 : d < 3.4 ? .25 : d < 5 ? .7 : .08;
    return roseta * (.45 + .55 * lim(1 - q, 0, 1) ** .3) * lim((.95 - u) * 1.1, 0, 1) * lim(-v * 4, 0, 1);
  };

  const PIEDRA = rampa([[0, "#0c0d14"], [.5, "#2b2430"], [1, "#6b5157"]]);      // la carga del tren: roca, no ámbar

  /* Las escenas se escriben contando desde donde empieza lo importante: acá se bajan DY */
  const bajar = P => {
    const l = k => (P[k] || []).map(o => { const n = { ...o }; for (const q of ["y", "y0", "y1"]) if (q in n) n[q] += DY; return n; }), f = q => x => perfil(q, x) + DY, h = (P.huecos || []).map(o => ({ ...o, t: f(o.t), p: f(o.p) }));
    const s = { ...P, huecos: h, lejos: (P.lejos || []).map(o => ({ ...o, ...(o.t !== undefined && { t: f(o.t) }), ...(o.p !== undefined && { p: f(o.p) }) })) };
    for (const k of ["aire", "airefrio", "luces", "frias", "cascadas", "agua", "vapores", "ambares", "piedras", "gotas", "rieles"]) s[k] = l(k);
    if (P.tren) s.tren = { ...P.tren, y: P.tren.y + DY };
    if (P.fosil) s.fosil = { ...P.fosil, y: P.fosil.y + DY };
    return s;
  };

  /* La escena se arma de a ratos cortos: así no traba la página en un celular lento */
  let desde = 0;
  const respiro = () => performance.now() - desde < 10 ? null : new Promise(ok => setTimeout(() => { desde = performance.now(); ok(); }));

  const crear = async (lugar, escena, id) => {
    const P = bajar(escena);
    desde = performance.now();
    const [lienzo, g] = lona(W, H), arriba = id * H;
    const T = TONOS[P.tono], prof = .35 + .65 * P.prof, az = semilla(id * 101 + 7);
    const tono = (v, a = 1, R = T) => { const q = (lim(v, 0, 1) * 255 | 0) * 3; return `rgba(${R[q]},${R[q + 1]},${R[q + 2]},${a})`; };
    const ambares = P.ambares || [], piedras = P.piedras || [];
    const luces = [...(P.luces || []), ...ambares.map(a => ({ x: a.x, y: a.y, r: a.r || 12 + a.s * 2.9, f: a.f ?? .62 }))];
    const frias = [...(P.frias || []), ...piedras.map(a => ({ x: a.x, y: a.y, r: 8 + a.s * 2.4, f: .5 }))];
    const suma = (l, x, y) => { let t = 0; for (const o of l) { const q = ((x - o.x) / o.r) ** 2 + ((y - o.y) / (o.ry || o.r)) ** 2; if (q < 6) t += o.f * Math.exp(-q); } return Math.min(t, 1); };

    /* Huecos de cada columna: [techo, piso]. Lo demás es piedra */
    const rug = P.rug ?? 7;
    const vacio = COLS.map(([x, w], i) => (P.huecos || []).map((o, k) => {
      const u = x + w / 2; if (o.x0 !== undefined && (u < o.x0 || u > o.x1)) return null;
      let t = perfil(o.t, u), p = perfil(o.p, u); const q = o.rug ?? rug;
      for (const [ux, l, a, abajo] of o.puntas || []) { const z = 1 - Math.abs(u - ux) / a; if (z > 0) abajo ? p -= l * z ** 1.1 : t += l * z ** 1.1; }
      t = Math.round(t + (t > 0 ? (h2(i + k * 71, id) - .5) * q : 0)); p = Math.round(p + (h2(i + k * 131, id + 5) - .5) * q * .7);
      return p - t > 3 ? [t, p] : null;
    }).filter(Boolean));
    const enHueco = (i, y) => i >= 0 && i < COLS.length && vacio[i].find(([t, p]) => y >= t && y < p);

    const [atras, ga] = lona(W, H), [frente, gf] = lona(W, H), da = ga.createImageData(W, H), df = gf.createImageData(W, H);
    /* v: calor de la roca. f: cuánto se tiñe con el color de énfasis */
    const punto = (d, x, y, v, f = 0) => {
      const q = (lim(v, 0, 1) * 255 | 0) * 3, o = (y * W + x) * 4, k = lim(f, 0, .85), e = (lim(v * .85 + f * .5, 0, 1) * 255 | 0) * 3;
      for (let c = 0; c < 3; c++) d.data[o + c] = mez(ROCA[q + c], T[e + c], k); d.data[o + 3] = 255;
    };

    /* Aire en recuadros y, si hay, una pared más lejos */
    const filas = [0]; for (let c = 0; filas.at(-1) < H; c++) filas.push(filas.at(-1) + 14 + (h2(c, id) * 12 | 0));
    for (const [i, [x, w]] of COLS.entries()) { await respiro(); filas.slice(0, -1).forEach((y0, c) => {
      const y1 = Math.min(filas[c + 1], H), my = (y0 + y1) / 2, l = suma(P.aire || [], x + w / 2, my), f = suma(P.airefrio || [], x + w / 2, my), a = h2(i * 5, c);
      const v = (.05 + a * .05 + suma(luces, x + w / 2, my) * .2) * (.6 + .4 * prof) + l * (.86 + a * .28);
      for (let y = y0; y < y1; y++) for (let k = 0; k < w; k++) punto(da, x + k, y, v + f * .2, f * (.8 + a * .4));
    }); }
    for (const [n, o] of (P.lejos || []).entries()) for (const [i, [x, w]] of partir(0, W, n * 9 + 5, .12).entries()) {
      await respiro();
      const u = x + w / 2, a = h2(i, id + n), t = o.t !== undefined ? perfil(o.t, u) + (a - .5) * 6 : -9, p = o.p !== undefined ? perfil(o.p, u) + (a - .5) * 6 : H + 9;
      for (let y = 0; y < H; y++) if (y < t || y >= p) { const d = y < t ? t - y : y - p, f = franja((i * 4 + 3) % 27, y * 2 + 40), l = suma(luces, u, y), z = suma(frias, u, y); const v = (.08 + .12 * f + .09 * Math.exp(-d / 5)) * (o.luz ?? 1) * prof + l * (.1 + .24 * f + .2 * Math.exp(-d / 10)); for (let k = 0; k < w; k++) punto(da, x + k, y, v, z * .7 + (o.frio || 0)); }
    }
    ga.putImageData(da, 0, 0);

    /* La roca de adelante: continua de un tramo al otro porque depende de la altura total */
    for (const [i, [x, w]] of COLS.entries()) {
      await respiro();
      const e = h2(i, 9), b = h2(i, 31), u = x + w / 2;
      for (let y = 0; y < H; y++) {
        if (enHueco(i, y)) continue;
        let d = 99, piso = false;
        for (const [t, p] of vacio[i]) { if (y >= p && y - p < d) { d = y - p; piso = true; } if (y < t && t - 1 - y < d) { d = t - 1 - y; piso = false; } }
        for (let j = 1; j < 5; j++) { if (enHueco(i - j, y)) d = Math.min(d, x - COLS[i - j][0] - COLS[i - j][1] + 4); if (enHueco(i + j, y)) d = Math.min(d, COLS[i + j][0] - x - w + 4); }
        const f = franja((i * 4) % 27, (y + arriba) * 1.9), l = suma(luces, u, (y >> 1) * 2), z = suma(frias, u, (y >> 1) * 2);
        const borde = Math.exp(-d / (2 + 5 * e));
        const v = (.12 + .27 * f + (piso ? .27 : .17) * borde) * prof + l * (.1 + .38 * f + (.18 + .3 * e) * Math.exp(-d / (6 + 16 * b)));
        for (let k = 0; k < w; k++) punto(df, x + k, y, Math.min(v, .88), z * (.35 + .6 * f + .3 * borde));
      }
    }
    if (P.fosil) { const F = P.fosil; for (let x = F.x - F.s * 1.4 | 0; x < F.x + F.s * 1.4; x++) for (let y = F.y - F.s | 0; y < F.y + 4; y++) { const k = caparazon(x, y, F), o = (y * W + x) * 4; if (k) [118, 100, 96].forEach((c, n) => df.data[o + n] = mez(df.data[o + n], c * (.6 + .5 * franja(40, x * 5)), k * .5)); } }
    gf.putImageData(df, 0, 0);

    /* ---------- Madera, rieles y tren ---------- */
    const caja = (c, x, y, w, h, v, cal = 0) => { const l = suma(luces, x + w / 2, y + h / 2); c.fillStyle = tono((v * .62 + cal * .06) * (.6 + .4 * prof) + l * .24, 1, ROCA); c.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); };
    (P.rieles || []).forEach(({ y, x0, x1, postes }) => {
      caja(ga, x0, y, x1 - x0, 1, .85); caja(ga, x0, y + 1, x1 - x0, 1, .35); for (let x = Math.ceil(x0 / 7) * 7; x < x1; x += 7) caja(ga, x, y + 2, 4, 2, .5, .6);
      (postes || []).forEach(([x, h]) => { caja(ga, x, y - h, 3, h, .6, .5); caja(ga, x + 34, y - h, 3, h, .6, .5); caja(ga, x - 3, y - h - 3, 43, 3, .72, .5); });
    });
    const humos = [], cargas = [1, 2, 3].map(n => tallar({ s: 5, n: n * 3 + 1, suelta: true }, PIEDRA));
    /* Vapor suelto: tres franjas cortas, siempre sobre la grilla */
    const humo = (x, y, vx, sube, w, vida, a) => humos.length < 60 && humos.push({ x, y, vx, sube, w, vida, a, v: 0 });
    const tren = (c, t, dt) => {
      const o = P.tren, e = o.e, y = o.y, n = o.vagones || 3, largo = (34 + n * 25) * e, via = o.x1 - o.x0 + largo * 2 + (o.pausa || 120), cab = Math.round(o.x0 - largo * .2 + (t * o.v + (o.desde || 0)) % via);
      if (cab - largo > o.x1) return;
      const R = (x, yy, w, h, v, cal) => caja(c, cab + x * e, y + yy * e, w * e, h * e, v, cal), rueda = (x, k) => { R(x, -5, 5, 5, .25); R(x + 1, -4, 3, 3, .7); const f = (Math.floor(-cab / 2) + k) & 3; R(x + 1 + [1, 2, 1, 0][f], -4 + [0, 1, 2, 1][f], 1, 1, .1); };
      R(-30, -22, 15, 2, .8, .6); R(-28, -20, 11, 15, .5, .5); c.fillStyle = "#e99a4c"; c.fillRect(cab - Math.round(25 * e), y - Math.round(17 * e), Math.round(4 * e), Math.round(3 * e));
      R(-17, -14, 16, 9, .55, .6); R(-17, -14, 16, 1, .95, .5); R(-7, -20, 4, 6, .5, .4); R(-8, -21, 6, 2, .8, .4); R(-30, -6, 32, 2, .35); [-28, -19, -10, -4].forEach(rueda);
      if (cab > o.x0 && cab < o.x1 && Math.random() < dt * 5) humo(cab - 5 * e, y - 24 * e, -o.v * .3, 8, 9 * e, 2.4, .3);
      for (let k = 0; k < n; k++) {
        const x = -58 - k * 25; R(x + 21, -6, 5, 1, .5);
        cargas.forEach((q, j) => { const xx = cab + Math.round((x + 5 + j * 5) * e), yy = y - Math.round((13 + (j === 1 ? 2 : 0)) * e); c.drawImage(q.capas[0], xx - q.m, yy - q.m); });
        for (let j = 0; j < 8; j++) R(x + (j / 3 | 0), -13 + j, 21 - (j / 3 | 0) * 2, 1.4, j ? .5 - j * .03 : .92, .6);
        rueda(x + 3, k); rueda(x + 13, k + 1);
      }
      c.globalCompositeOperation = "lighter";
      for (let k = 0; k < 9; k++) { c.fillStyle = `rgba(255,176,96,${.15 * (1 - k / 9) ** 1.3})`; const h = (4 + k * 4) * e; c.fillRect(cab + 2 + k * 9 * e, Math.round(y - 11 * e - h / 2), Math.ceil(9 * e), Math.round(h)); }
      c.globalCompositeOperation = "source-over"; c.fillStyle = "#ffe6b4"; c.fillRect(cab, y - Math.round(12 * e), 2, 2);
    };

    await respiro();
    const alistar = (l, R, halo) => l.map((a, n) => ({ ...a, ...tallar({ ...a, n: a.n ?? id * 20 + n }, R), halo: resplandor(a.halo || a.s * 2.4, halo), fase: az() * TAU, ritmo: 6 + az() * 6 }));
    const claro = [T[230 * 3], T[230 * 3 + 1], T[230 * 3 + 2]].join(), gemas = [...alistar(piedras, T, claro).map(a => ({ ...a, nimbo: .25 })), ...alistar(ambares, AMBAR)];
    const poner = (a, t) => {
      const o = sua(.5 + .5 * Math.sin(t * TAU / a.ritmo + a.fase)), x = Math.round(a.x), y = Math.round(a.y);
      g.drawImage(a.capas[0], x - a.m, y - a.m); g.globalAlpha = mez(.1 + .4 * o, .75 + .25 * o, a.vivo ?? 0); g.drawImage(a.capas[1], x - a.m, y - a.m);
      g.globalCompositeOperation = "lighter"; g.globalAlpha *= a.nimbo ?? .4; g.drawImage(a.halo, x - a.halo.width / 2, y - a.halo.height / 2); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
    };

    /* ---------- Agua y vapor: columnas con franjas que corren ---------- */
    const cinta = (cols, y0, h) => { const [c, k] = lona(cols.length, h), d = k.createImageData(cols.length, h); return { cols, y0, h, c, pintar(valor) { for (let i = 0; i < cols.length; i++) for (let y = 0; y < h; y++) { const [v, a] = valor(i, y), q = (lim(v, 0, 1) * 255 | 0) * 3, o = (y * cols.length + i) * 4; d.data[o] = T[q]; d.data[o + 1] = T[q + 1]; d.data[o + 2] = T[q + 2]; d.data[o + 3] = 255 * lim(a, 0, 1); } k.putImageData(d, 0, 0); cols.forEach(([x, w], i) => g.drawImage(c, i, 0, 1, h, x, y0, w, h)); } }; };
    const caidas = (P.cascadas || []).map((o, n) => ({ ...o, k: cinta(partir(o.x0, o.x1, n * 7 + 3, .055), o.y0, o.y1 - o.y0) }));
    const plumas = (P.vapores || []).map((o, n) => ({ ...o, k: cinta(partir(o.x - o.ancho / 2 | 0, o.x + o.ancho / 2 | 0, n * 5 + 8, .075), o.y - o.alto, o.alto) }));
    const charcos = (P.agua || []).map(o => { const cols = []; COLS.forEach(([x, w], i) => { const u = x + w / 2, v = enHueco(i, o.y); if (v && u >= (o.x0 ?? 0) && u <= (o.x1 ?? W)) cols.push([x, w, v[1] - o.y, i]); }); const h = Math.max(...cols.map(c => c[2])); return { ...o, k: cinta(cols, o.y, h), cols, hh: h }; });
    const agua = (o, t) => {
      o.cols.forEach(([x, w, h, i]) => {      // cada columna refleja lo suyo, corrida un poco para arriba o para abajo
        const b = Math.round(Math.sin(t * (.5 + h2(i, 3) * .5) + i * 2.1) * 2.5 + (h2(i, 4) - .5) * 5), n = Math.min(h, o.y - 6); g.fillStyle = tono(.12); g.fillRect(x, o.y, w, h);
        g.save(); g.beginPath(); g.rect(x, o.y, w, n); g.clip(); g.globalAlpha = o.espejo ?? .55; g.translate(0, o.y * 2 + b); g.scale(1, -1); g.drawImage(lienzo, x, Math.max(0, o.y - n), w, Math.min(n, o.y), x, Math.max(0, o.y - n), w, Math.min(n, o.y)); g.restore();
      });
      o.k.pintar((i, y) => { if (y >= o.cols[i][2]) return [0, 0]; const f = franja(27 + o.cols[i][3] * 5 % 27, (y >> 1) * 13 + Math.floor(t * 5 + h2(i, 8) * 9) * 3), c = Math.exp(-y / 26); return [y < 1 ? .92 : .3 + f * .42 + c * .12, y < 1 ? .75 : .22 + .4 * f * (.5 + .5 * c)]; });
    };

    const gotas = (P.gotas || []).map(o => ({ ...o, espera: az() * o.cada, y: o.y0, v: 0 })), ondas = [], salpica = [];
    const polvo = Array.from({ length: P.polvo || 0 }, () => { const i = az() * COLS.length | 0, h = vacio[i][0]; return h && [COLS[i][0] + az() * COLS[i][1], h, az(), az()]; }).filter(Boolean);

    let previo = 0;
    const cuadro = t => {
      const dt = lim(t - previo, 0, .1); previo = t;
      g.drawImage(atras, 0, 0);
      if (P.tren) tren(g, t, dt);
      const vaho = () => { for (let i = humos.length; i--;) { const o = humos[i]; o.v += dt; const p = o.v / o.vida; if (p >= 1) { humos.splice(i, 1); continue; } o.x += o.vx * dt; o.y -= o.sube * dt; const w = o.w * (1 + p); for (let k = 0; k < 3; k++) { g.fillStyle = tono(.78 - k * .1, o.a * Math.round(Math.sin(p * Math.PI) * 5) / 5 * (1 - k * .25)); g.fillRect(Math.round((o.x - w / 2 + k * 2) / 3) * 3, Math.round(o.y / 3) * 3 + k * 3, Math.round(w - k * 3), 3); } } };
      vaho();
      const caer = c => c.k.pintar((i, y) => { const v0 = c.v * (.8 + .4 * h2(i, 4)), f = franja(27 + i * 7 % 27, Math.max(0, 4000 + (y >> 1) * 2 * 2.4 - t * v0) % 1024), n = c.k.cols.length, b = n > 2 ? Math.min(i + .6, n - i - .4) / n * 2 : 1; return [.36 + f * .6 + y / c.k.h * .1, (.3 + f * .7) * (.55 + b * .6) * (c.a ?? 1)]; });
      caidas.filter(c => !c.delante).forEach(caer);
      g.drawImage(frente, 0, 0);
      caidas.filter(c => c.delante).forEach(caer);
      gemas.forEach(a => poner(a, t));
      charcos.forEach(o => agua(o, t));
      caidas.filter(c => c.espuma).forEach(c => { for (let k = 0; k < 7; k++) { g.fillStyle = tono(.95, .3 + .3 * h2(k, t * 9)); g.fillRect(c.x0 - 6 + h2(k, t * 7 + 40) * (c.x1 - c.x0 + 8) | 0, c.y1 - 1 + (k & 1) * 2, 3 + h2(k, 6) * 6 | 0, 1); } if (Math.random() < dt * 1.2) ondas.push({ x: (c.x0 + c.x1) / 2, y: c.y1 + 3, r: 12, v: 0, max: 60 }); });
      plumas.forEach((o, n) => o.k.pintar((i, y) => {
        const N = o.k.cols.length, c = 1 - Math.abs((i + .5) / N * 2 - 1) ** 1.6, p = 1 - y / o.alto, tope = (.45 + .55 * c) * (.82 + .18 * Math.sin(t * .6 + i * 1.9 + n)), f = franja((i * 5 + n * 3) % 27, 60 + (y / 3 | 0) * 9 + t * (16 + 8 * h2(i, n)));
        return p > tope ? [0, 0] : [.5 + f * .4, Math.round((.25 + c * .75) * (1 - p / tope) ** .9 * (.25 + f) * 6) / 6 * (o.a ?? .5) * Math.min(1, (p * o.alto + 2) / 8)];
      }));
      for (const o of gotas) {
        const col = o.resina ? "#f8a950" : tono(.95), w = o.resina ? 2 : 1;
        if (!o.cae) { o.espera -= dt; const p = lim(1 - o.espera / 1.4, 0, 1); if (p > 0) { g.fillStyle = col; g.fillRect(o.x, o.y0, w, 1 + Math.round(p * 3)); } if (o.espera <= 0) { o.cae = true; o.y = o.y0 + 2; o.v = 0; } continue; }
        o.v += dt * (o.resina ? 60 : 240); o.y += o.v * dt; g.fillStyle = col; g.fillRect(o.x, Math.round(o.y), w, 3);
        if (o.y >= o.y1) { o.cae = false; o.espera = o.cada * (.7 + Math.random() * .6); if (!o.seco) ondas.push({ x: o.x, y: o.y1, r: 1, v: 0, max: 30 }); for (let k = 0; k < 4; k++) salpica.push({ x: o.x, y: o.y1, vx: (Math.random() - .5) * 30, vy: -16 - Math.random() * 24, v: 0, col }); }
      }
      /* Ondas en tramos rectos, por columna */
      for (let i = ondas.length; i--;) { const o = ondas[i]; o.v += dt; const p = o.v / 2.8; if (p >= 1) { ondas.splice(i, 1); continue; } for (const q of [0, .35]) { const r = o.r + (p - q * .5) * o.max; if (r < 2 || p < q * .5) continue; g.fillStyle = tono(.9, (1 - p) * (.55 - q)); for (const [x, w] of COLS) { const u = (x + w / 2 - o.x) / r; if (Math.abs(u) < 1) { const a = Math.round(Math.sqrt(1 - u * u) * r * .22); g.fillRect(x, o.y + a, w, 1); g.fillRect(x, o.y - a, w, 1); } } } }
      for (let i = salpica.length; i--;) { const o = salpica[i]; o.v += dt; o.vy += 150 * dt; o.x += o.vx * dt; o.y += o.vy * dt; if (o.v > .4) { salpica.splice(i, 1); continue; } g.fillStyle = o.col; g.fillRect(o.x | 0, o.y | 0, 1, 1); }
      polvo.forEach(([x, [a, b], v, f]) => { const y = b - (t * (2 + v * 5) + f * 999) % (b - a), q = .5 + .5 * Math.sin(t * (.6 + v) + f * 20); g.fillStyle = `rgba(255,186,104,${q * q * .6})`; g.fillRect(x | 0, y | 0, 1, 1); });
    };

    const quieto = matchMedia("(prefers-reduced-motion: reduce)");
    let marca = 0, reloj = 0, ped = 0, visto = false;
    /* Si una sección ocupa toda la pantalla, el paisaje descansa */
    const tapado = () => TRAMOS.some(t => { const c = t.getBoundingClientRect(); return c.top < 80 && c.bottom > innerHeight - 8; });
    const paso = ms => { ped = requestAnimationFrame(paso); if (ms - marca < (innerWidth < 960 ? 80 : 60)) return; if (tapado()) { marca = ms; return; } reloj += Math.min((ms - marca) / 1000, .1); marca = ms; cuadro(reloj); };
    const decidir = () => { const si = visto && !document.hidden && !quieto.matches; if (si && !ped) { marca = performance.now(); ped = requestAnimationFrame(paso); } if (!si && ped) { cancelAnimationFrame(ped); ped = 0; } };
    await respiro();
    cuadro(reloj = 3);
    lugar.append(lienzo);
    new IntersectionObserver(([e]) => { visto = e.isIntersecting; decidir(); }).observe(lugar.parentElement);
    document.addEventListener("visibilitychange", decidir); quieto.addEventListener("change", decidir);
  };

  /* ---------- Los ambientes, de arriba hacia abajo ---------- */
  const A = (x, y, s, o = {}) => ({ x, y, s, ...o });
  const ESCENAS = {
    /* La boca: entra la última luz de la portada y cae un hilo de agua */
    pozo: { tono: "campo", prof: 1.1,
      huecos: [{ t: x => x > 184 && x < 306 ? -200 : 92 + ((x - 245) / 200) ** 2 * 46, p: x => x < 44 || x > 446 ? 0 : x < 92 ? 160 : x < 132 ? 172 : x < 372 ? 250 : x < 410 ? 170 : 154, rug: 10, puntas: [[150, 24, 12], [342, 30, 14], [384, 14, 10]] }],
      aire: [{ x: 246, y: -40, r: 74, ry: 120, f: .5 }, { x: 246, y: 120, r: 60, ry: 60, f: .1 }], airefrio: [{ x: 250, y: 160, r: 130, ry: 46, f: .5 }],
      luces: [{ x: 246, y: -40, r: 92, ry: 100, f: .7 }], frias: [{ x: 254, y: 182, r: 130, ry: 34, f: .5 }],
      cascadas: [{ x0: 248, x1: 268, y0: -DY, y1: 182, v: 200, espuma: true }], agua: [{ y: 182 }],
      vapores: [{ x: 258, y: 184, alto: 34, ancho: 70, a: .45 }] },
    /* El lago: quieto, con la pared de enfrente reflejada */
    lago: { tono: "campo", prof: .92,
      huecos: [{ t: [[0, 66], [120, 48], [250, 28], [380, 44], [480, 62]], p: [[0, 160], [50, 188], [120, 290], [400, 290], [446, 186], [480, 160]], puntas: [[112, 24, 16], [186, 16, 9], [332, 20, 11], [396, 30, 18]] }],
      lejos: [{ p: x => 118 - 22 * Math.exp(-(((x - 292) / 26) ** 2)) - 9 * Math.exp(-(((x - 150) / 50) ** 2)), luz: 1.1 }],
      airefrio: [{ x: 250, y: 104, r: 190, ry: 44, f: .5 }], frias: [{ x: 240, y: 146, r: 240, ry: 30, f: .34 }], agua: [{ y: 126, espejo: .7 }],
      ambares: [A(292, 102, 6, { r: 26, n: 6 })],
      gotas: [{ x: 232, y0: 34, y1: 160, cada: 2.4 }, { x: 112, y0: 78, y1: 178, cada: 3.4 }, { x: 396, y0: 80, y1: 184, cada: 4 }] },
    /* El abismo: un puente de rieles sobre la niebla */
    abismo: { tono: "penumbra", prof: .86,
      huecos: [{ t: [[0, 72], [110, 40], [240, 24], [380, 42], [480, 78]], p: x => x < 70 ? 134 : x > 172 && x < 196 ? 136 : x > 318 && x < 338 ? 136 : x > 424 ? 134 : 400, rug: 5, puntas: [[136, 22, 12], [270, 16, 9]] }],
      lejos: [{ p: x => [[92, 124, 176], [216, 240, 158], [262, 296, 190], [352, 370, 164], [384, 404, 188]].reduce((m, [a, b, y]) => x > a && x < b ? y : m, 500), luz: .9, frio: .14 }],
      airefrio: [{ x: 250, y: 214, r: 230, ry: 84, f: .72 }], frias: [{ x: 250, y: 222, r: 230, ry: 66, f: .42 }],
      rieles: [{ y: 130, x0: 0, x1: W }], tren: { y: 130, e: 1, v: 26, x0: 0, x1: W, vagones: 3, desde: 250 },
      vapores: [{ x: 122, y: 262, alto: 66, ancho: 100, a: .4 }, { x: 258, y: 262, alto: 80, ancho: 116, a: .42 }, { x: 380, y: 262, alto: 60, ancho: 80, a: .4 }] },
    /* La sala: pilares, y en la roca el caparazón de un gliptodonte que hay que descubrir */
    sala: { tono: "violeta", prof: .82,
      huecos: [{ t: [[0, 58], [130, 34], [300, 28], [480, 64]], p: x => x > 92 && x < 112 || x > 186 && x < 200 || x > 392 && x < 418 ? -99 : x < 92 ? 170 : x < 214 ? 184 : x < 236 ? 160 : x < 322 ? 138 : x < 346 ? 158 : 178, rug: 6, puntas: [[60, 30, 12], [150, 34, 12], [240, 22, 10], [296, 40, 13], [360, 26, 11], [448, 20, 10], [150, 18, 10, 1], [366, 22, 10, 1]] }],
      lejos: [{ t: [[0, 70], [240, 52], [480, 74]], p: x => [[126, 138], [222, 232], [268, 286], [340, 350]].some(([a, b]) => x > a && x < b) ? 40 : 164, luz: .9 }],
      airefrio: [{ x: 246, y: 100, r: 120, ry: 60, f: .74 }], frias: [{ x: 250, y: 112, r: 110, ry: 60, f: .5 }], luces: [{ x: 276, y: 150, r: 60, f: .1 }],
      fosil: { x: 284, y: 192, s: 42 }, vapores: [{ x: 160, y: 186, alto: 26, ancho: 60, a: .3 }],
      gotas: [{ x: 240, y0: 52, y1: 158, cada: 3, seco: true }], ambares: [A(364, 180, 6, { n: 14, f: .4 })] },
    /* Las terrazas: agua caliente que baja de pileta en pileta. Ya se siente el calor del tesoro */
    terrazas: { tono: "ciruela", prof: .78,
      huecos: [{ t: [[0, 66], [160, 36], [330, 30], [480, 84]], p: x => x < 40 ? 92 : x < 128 ? 118 : x < 226 ? 144 : x < 326 ? 172 : x < 436 ? 200 : 134, rug: 0, puntas: [[96, 20, 10], [206, 26, 12], [302, 18, 9], [398, 24, 12]] }],
      airefrio: [{ x: 250, y: 130, r: 190, ry: 62, f: .62 }],
      frias: [{ x: 84, y: 120, r: 46, f: .5 }, { x: 176, y: 146, r: 48, f: .5 }, { x: 276, y: 174, r: 48, f: .55 }, { x: 380, y: 200, r: 50, f: .6 }],
      agua: [{ y: 110, x0: 40, x1: 128, espejo: .2 }, { y: 136, x0: 128, x1: 226, espejo: .2 }, { y: 164, x0: 226, x1: 326, espejo: .2 }, { y: 190, x0: 326, x1: 436, espejo: .2 }],
      cascadas: [{ x0: 129, x1: 143, y0: 110, y1: 137, v: 90, a: .9, delante: true }, { x0: 227, x1: 243, y0: 136, y1: 165, v: 90, a: .9, delante: true }, { x0: 327, x1: 341, y0: 164, y1: 191, v: 90, a: .9, delante: true }],
      vapores: [{ x: 84, y: 110, alto: 46, ancho: 46, a: .4 }, { x: 186, y: 136, alto: 66, ancho: 60, a: .45 }, { x: 286, y: 164, alto: 84, ancho: 56, a: .45 }, { x: 386, y: 190, alto: 70, ancho: 60, a: .4 }],
      ambares: [A(452, 140, 6, { n: 18, f: .36 })] }
  };

  /* De a una: la siguiente espera a que termine la anterior */
  const TRAMOS = [...document.querySelectorAll(".tramo")];
  let turno = Promise.resolve();
  Object.keys(ESCENAS).forEach((nombre, i) => {
    const lugar = document.querySelector(`[data-cueva="${nombre}"]`);
    if (lugar) new IntersectionObserver(([e], ojo) => { if (e.isIntersecting) { ojo.disconnect(); M.alCargar(() => { turno = turno.then(() => crear(lugar, ESCENAS[nombre], i + 1)); }); } }, { rootMargin: "700px 0px" }).observe(lugar.parentElement);
  });
})();
