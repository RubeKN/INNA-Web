/* INNA · relieve térmico
   Dibuja la sierra de la maqueta en cada [data-relieve] y la hace respirar muy despacio.

   - El color se pinta en un lienzo diminuto y el navegador lo agranda: ese estirado es el
     desenfoque de la maqueta, sin filter: blur().
   - Las curvas de nivel van aparte, nítidas. Cada tanto un pulso de calor recorre una.
   - Sólo trabaja si se ve en pantalla. Con "menos movimiento" dibuja un cuadro y se queda quieto. */
(() => {
  "use strict";

  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const mezcla = (a, b, t) => a + (b - a) * t;
  const suave = t => t * t * (3 - 2 * t);

  /* Perfil de la sierra: [x, y] de 0 a 1. A la izquierda queda baja para que el texto respire */
  const PERFILES = {
    sierra: [[-.2, 1], [0, .98], [.22, .97], [.4, .92], [.6, .6], [.74, .69], [.89, .46], [1.05, .55], [1.3, .7]],
    horizonte: [[-.2, .86], [0, .83], [.22, .79], [.42, .83], [.62, .73], [.82, .6], [1.02, .7], [1.3, .78]]
  };

  /* Temperatura según la distancia a la cresta: cielo, ámbar, terracota, violeta, granito */
  const ESCALA = [
    [-.17, null], [-.075, [186, 143, 96]], [-.005, [190, 86, 62]], [.055, [150, 66, 62]],
    [.125, [88, 52, 86]], [.2, [58, 46, 70]], [.29, [34, 42, 53]]
  ];
  const CIELOS = {
    sierra: { izq: [84, 78, 104], der: [124, 98, 100], alto: [68, 61, 84] },
    horizonte: { izq: [34, 42, 53], der: [52, 44, 62], alto: [34, 42, 53] }
  };

  const altura = (perfil, x) => {
    let i = 0;
    while (i < perfil.length - 2 && x > perfil[i + 1][0]) i++;
    const [x0, y0] = perfil[i], [x1, y1] = perfil[i + 1];
    return mezcla(y0, y1, suave(Math.min(Math.max((x - x0) / (x1 - x0), 0), 1)));
  };

  const crear = lugar => {
    const tipo = lugar.dataset.relieve || "sierra";
    const perfil = PERFILES[tipo], cielo = CIELOS[tipo];
    const color = document.createElement("canvas"), lineas = document.createElement("canvas");
    const c = color.getContext("2d"), l = lineas.getContext("2d");
    if (!c || !l) return;
    lugar.append(color, lineas);

    let ancho = 0, alto = 0, vertical = false, W = 0, H = 0, pixeles;

    /* En el celular se mira de cerca la cumbre de la derecha, apoyada abajo */
    const cresta = (x, t) => {
      const px = vertical ? .42 + x * .6 : x;
      let y = altura(perfil, px);
      if (vertical) y = (tipo === "sierra" ? .75 : .8) + (y - .5) * .42;
      return y
        + Math.sin(px * 5.2 + t * .21) * .013
        + Math.sin(px * 9.1 - t * .16 + 1.7) * .007;
    };

    const pintarColor = t => {
      const d = pixeles.data, grosor = vertical ? .72 : 1;
      for (let x = 0; x < W; x++) {
        const u = x / (W - 1), h = cresta(u, t);
        const calor = 1 + Math.sin(u * 4 - t * .3) * .05;
        for (let y = 0; y < H; y++) {
          const v = y / (H - 1), k = (v - h) / grosor;
          const baja = suave(Math.min(v / .5, 1)), lado = suave(u);
          let r = mezcla(cielo.alto[0], mezcla(cielo.izq[0], cielo.der[0], lado), baja);
          let g = mezcla(cielo.alto[1], mezcla(cielo.izq[1], cielo.der[1], lado), baja);
          let b = mezcla(cielo.alto[2], mezcla(cielo.izq[2], cielo.der[2], lado), baja);
          if (k > ESCALA[0][0]) {
            let i = 0;
            while (i < ESCALA.length - 1 && k > ESCALA[i + 1][0]) i++;
            if (i === ESCALA.length - 1) [r, g, b] = ESCALA[i][1];
            else {
              const f = suave((k - ESCALA[i][0]) / (ESCALA[i + 1][0] - ESCALA[i][0]));
              const de = ESCALA[i][1] || [r, g, b], a = ESCALA[i + 1][1];
              const brillo = i < 3 ? calor : 1;
              r = mezcla(de[0], a[0], f) * brillo;
              g = mezcla(de[1], a[1], f) * brillo;
              b = mezcla(de[2], a[2], f);
            }
          }
          const n = (y * W + x) * 4;
          d[n] = r; d[n + 1] = g; d[n + 2] = b; d[n + 3] = 255;
        }
      }
      c.putImageData(pixeles, 0, 0);
    };

    const CURVAS = 6, CADA = 9, DURA = 5.5;     // un pulso cada 9 s, que tarda 5,5 en cruzar
    const pintarLineas = t => {
      l.clearRect(0, 0, ancho, alto);
      const paso = 10, separacion = vertical ? .024 : .032;
      const yDe = (x, n) => (cresta(x / ancho, t) + .115 + n * separacion + Math.sin(x / ancho * 7 + n * .5 + t * .12) * .004) * alto;
      l.lineWidth = 1;
      for (let n = 0; n < CURVAS; n++) {
        l.strokeStyle = `rgba(255, 229, 183, ${.24 - n * .03})`;
        l.beginPath();
        for (let x = 0; x <= ancho + paso; x += paso) l.lineTo(x, yDe(x, n));
        l.stroke();
      }
      const ciclo = t % CADA;
      if (quieto.matches || ciclo > DURA) return;
      const n = Math.floor(t / CADA) * 2 % CURVAS;
      const cola = ancho * .2, punta = suave(ciclo / DURA) * (ancho + cola);
      const luz = l.createLinearGradient(punta - cola, 0, punta, 0);
      luz.addColorStop(0, "rgba(232, 102, 73, 0)");
      luz.addColorStop(.7, "rgba(255, 182, 83, .7)");
      luz.addColorStop(1, "rgba(255, 229, 183, 1)");
      l.strokeStyle = luz;
      l.lineWidth = 1.75;
      l.beginPath();
      for (let x = Math.max(punta - cola, 0); x < punta; x += 6) l.lineTo(x, yDe(x, n));
      l.lineTo(punta, yDe(punta, n));
      l.stroke();
      l.fillStyle = "#ffe5b7";
      l.beginPath();
      l.arc(punta, yDe(punta, n), 2.75, 0, 7);
      l.fill();
    };

    let reloj = 0, antes = 0, pedido = 0, aLaVista = false;
    const pintar = () => { pintarColor(reloj); pintarLineas(reloj); };
    const cuadro = ahora => {
      pedido = requestAnimationFrame(cuadro);
      if (ahora - antes < 32) return;           // 30 cuadros por segundo alcanzan
      reloj += Math.min((ahora - antes) / 1000, .1);
      antes = ahora;
      pintar();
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
      vertical = ancho < 960 && alto > ancho * .8;
      W = vertical ? 90 : 200;
      H = vertical ? 160 : 125;
      color.width = W; color.height = H;
      pixeles = c.createImageData(W, H);
      const dpr = Math.min(devicePixelRatio || 1, 2);
      lineas.width = Math.round(ancho * dpr);
      lineas.height = Math.round(alto * dpr);
      l.setTransform(dpr, 0, 0, dpr, 0, 0);
      pintar();
    };

    medir();
    new ResizeObserver(medir).observe(lugar);
    new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; decidir(); }).observe(lugar);
    document.addEventListener("visibilitychange", decidir);
    quieto.addEventListener("change", () => { decidir(); pintar(); });
  };

  document.querySelectorAll("[data-relieve]").forEach(crear);
})();
