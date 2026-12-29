/* INNA · ejemplos interactivos (Servicios)
   Todo lo que se muestra acá es de muestra: productos, pedidos y mensajes inventados
   para explicar cómo funciona un sistema. No se guarda ni se envía nada. */
(() => {
  "use strict";

  const $ = (selector, base = document) => base.querySelector(selector);
  const $$ = (selector, base = document) => [...base.querySelectorAll(selector)];
  const menosMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
  const plata = n => "$\u00a0" + n.toLocaleString("es-AR");

  const EN_CAMINO = "cubic-bezier(.77, 0, .175, 1)";
  const SALIDA = "cubic-bezier(.23, 1, .32, 1)";

  /* Un pulso de calor recorre el cable y avisa al llegar */
  const pulso = (cable, vuelta, alLlegar) => {
    if (menosMovimiento.matches) { alLlegar(); return; }
    const luz = $("i", cable);
    const acostado = luz.offsetWidth > luz.offsetHeight;
    const eje = acostado ? "X" : "Y";
    luz.toggleAttribute("data-vuelta", vuelta);
    const [desde, hasta] = vuelta ? ["150%", "-110%"] : ["-110%", "150%"];
    luz.animate(
      [{ transform: `translate${eje}(${desde})`, opacity: 1 }, { transform: `translate${eje}(${hasta})`, opacity: 1 }],
      { duration: acostado ? 460 : 340, easing: EN_CAMINO }
    );
    setTimeout(alLlegar, acostado ? 300 : 220);
  };

  /* El panel se enciende y se enfría solo */
  const calentar = panel => {
    panel.classList.add("is-hot");
    clearTimeout(panel.enfriar);
    panel.enfriar = setTimeout(() => panel.classList.remove("is-hot"), 260);
  };

  /* ---------- Servicios: el mismo sitio en cada pantalla ---------- */
  const visor = $("[data-visor]");
  if (visor) {
    const MIN = 340, MAX = 1120;
    const escena = $(".viewer-stage", visor);
    const marco = $(".viewer-frame", visor);
    const rango = $("input[type='range']", visor);
    const salida = $("output", visor);
    const botones = $$(".segment", visor);
    let ancho = MAX, cuadro = 0;

    const fijar = w => {
      ancho = w;
      const lugar = escena.clientWidth;
      const lejos = Math.min(1, lugar / MAX);
      const avance = (w - MIN) / (MAX - MIN);
      const escala = Math.min(1 - (1 - lejos) * avance, lugar / w);
      marco.style.width = w + "px";
      marco.style.height = escena.clientHeight / escala + "px";
      marco.style.transform = `translateX(${-w * escala / 2}px) scale(${escala})`;
      rango.value = w;
      salida.textContent = Math.round(w) + " px";
      const cual = w < 560 ? "celular" : w < 880 ? "tablet" : "computadora";
      botones.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.pantalla === cual)));
      rango.setAttribute("aria-valuetext", Math.round(w) + " píxeles, " + cual);
    };
    const ir = destino => {
      cancelAnimationFrame(cuadro);
      if (menosMovimiento.matches) { fijar(destino); return; }
      const desde = ancho, inicio = performance.now();
      const paso = ahora => {
        const p = Math.min((ahora - inicio) / 560, 1);
        const suave = p < .5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2;
        fijar(desde + (destino - desde) * suave);
        if (p < 1) cuadro = requestAnimationFrame(paso);
      };
      cuadro = requestAnimationFrame(paso);
    };

    rango.addEventListener("input", () => { cancelAnimationFrame(cuadro); fijar(Number(rango.value)); });
    botones.forEach(b => b.addEventListener("click", () => ir(Number(b.dataset.ancho))));
    new ResizeObserver(() => fijar(ancho)).observe(escena);
    fijar(matchMedia("(max-width: 959.98px)").matches ? 390 : MAX);
  }


  /* ---------- Servicios: pedidos de muestra ---------- */
  const tablero = $("[data-pedidos]");
  if (tablero) {
    const ESTADOS = ["pendiente", "listo", "entregado"];
    const NOMBRES = { pendiente: "Pendiente", listo: "Listo", entregado: "Entregado" };
    const filas = $$("tbody tr", tablero);
    const filtros = $$("[data-filtro]", tablero);
    let filtro = "todos";

    const estadoDe = fila => $(".status", fila).dataset.estado;
    const actualizar = () => {
      const visibles = filas.filter(fila => {
        const va = filtro === "todos" || estadoDe(fila) === filtro;
        fila.hidden = !va;
        return va;
      });
      filtros.forEach(b => {
        const clave = b.dataset.filtro;
        b.setAttribute("aria-pressed", String(clave === filtro));
        $("span", b).textContent = clave === "todos" ? filas.length : filas.filter(f => estadoDe(f) === clave).length;
      });
      const suma = visibles.reduce((total, fila) => total + Number(fila.dataset.total), 0);
      $("[data-cuenta]", tablero).textContent = visibles.length === 1 ? "1 pedido" : visibles.length + " pedidos";
      $("[data-suma]", tablero).textContent = plata(suma);
    };

    filtros.forEach(b => b.addEventListener("click", () => { filtro = b.dataset.filtro; actualizar(); }));
    filas.forEach(fila => {
      const estado = $(".status", fila);
      estado.addEventListener("click", () => {
        const nuevo = ESTADOS[(ESTADOS.indexOf(estado.dataset.estado) + 1) % ESTADOS.length];
        estado.dataset.estado = nuevo;
        $("span", estado).textContent = NOMBRES[nuevo];
        actualizar();
        if (fila.hidden) (filtros.find(b => b.dataset.filtro === filtro) || estado).focus({ preventScroll: true });
      });
    });
    actualizar();
  }


  /* ---------- Servicios: armá una automatización ---------- */
  const regla = $("[data-regla]");
  if (regla) {
    const RESULTADOS = {
      "pedido-aviso": ["Te llega a vos", "Entró un pedido: 2 mates de calabaza, $\u00a037.000."],
      "pedido-planilla": ["Queda en tu planilla", "Pedido 1048, 2 mates de calabaza, $\u00a037.000, pendiente."],
      "pedido-mensaje": ["Le llega a tu cliente", "¡Gracias por tu compra! Ya estamos preparando tu pedido."],
      "stock-aviso": ["Te llega a vos", "Quedan 2 mates de calabaza. Conviene reponer."],
      "stock-planilla": ["Queda en tu planilla", "Mate de calabaza, quedan 2, reponer."],
      "stock-mensaje": ["Le llega a tu proveedor", "Hola, necesitamos 20 mates de calabaza."],
      "turno-aviso": ["Te llega a vos", "Mañana a las 10:30 tenés un turno con Carla."],
      "turno-planilla": ["Queda en tu planilla", "Turno de mañana, 10:30, Carla, confirmado."],
      "turno-mensaje": ["Le llega a tu cliente", "Hola, Carla. Te esperamos mañana a las 10:30."]
    };
    const salida = $(".outcome", regla);
    const para = $(".outcome-to", regla);
    const texto = $(".outcome-text", regla);
    let vuelta = 0;

    /* En escritorio cada cable va de la opción elegida a la siguiente; en el celular baja derecho */
    const ancho = matchMedia("(min-width: 960px)");
    const cables = $$(".wire", regla).map(cable => {
      const dibujo = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      dibujo.innerHTML = '<path/><path class="spark" pathLength="1"/>';
      cable.append(dibujo);
      cable.classList.add("is-drawn");
      return { cable, trazos: [...dibujo.children], y: null, cuadro: 0 };
    });
    const trazar = ({ cable, trazos }, [a, b]) => {
      const w = cable.clientWidth;
      trazos.forEach(t => t.setAttribute("d", `M0 ${a}C${w / 2} ${a} ${w / 2} ${b} ${w} ${b}`));
    };
    const tender = suave => {
      if (!ancho.matches) return;
      const nodos = [$("[name=cuando]:checked + span", regla), $("[name=entonces]:checked + span", regla), salida];
      const medio = nodos.map(n => { const r = n.getBoundingClientRect(); return r.top + r.height / 2; });
      cables.forEach((c, i) => {
        const arriba = c.cable.getBoundingClientRect().top;
        const meta = [medio[i] - arriba, medio[i + 1] - arriba];
        const inicio = c.y;
        cancelAnimationFrame(c.cuadro);
        if (!suave || !inicio || menosMovimiento.matches) { trazar(c, c.y = meta); return; }
        const t0 = performance.now();
        const paso = t => {
          const k = Math.min(1, Math.max(0, (t - t0) / 220));
          const avance = 1 - (1 - k) ** 3;
          trazar(c, c.y = inicio.map((v, j) => v + (meta[j] - v) * avance));
          if (k < 1) c.cuadro = requestAnimationFrame(paso);
        };
        c.cuadro = requestAnimationFrame(paso);
      });
    };
    new ResizeObserver(() => tender(false)).observe(regla);

    const chispa = (c, alLlegar) => {
      if (!ancho.matches) { pulso(c.cable, false, alLlegar); return; }
      if (menosMovimiento.matches) { alLlegar(); return; }
      c.trazos[1].animate([{ strokeDashoffset: .5 }, { strokeDashoffset: -1 }], { duration: 460, easing: EN_CAMINO });
      setTimeout(alLlegar, 300);
    };

    const mostrar = clave => {
      [para.textContent, texto.textContent] = RESULTADOS[clave];
      calentar(salida);
      if (!menosMovimiento.matches) {
        [para, texto].forEach(el => el.animate(
          [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
          { duration: 260, easing: SALIDA }
        ));
      }
    };
    regla.addEventListener("change", e => {
      const elegido = new FormData(regla);
      const clave = elegido.get("cuando") + "-" + elegido.get("entonces");
      const esta = ++vuelta;
      tender(true);
      const seguir = () => chispa(cables[1], () => { if (esta === vuelta) mostrar(clave); });
      if (e.target.name === "cuando") chispa(cables[0], seguir);
      else seguir();
    });
  }
})();
