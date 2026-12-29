/* INNA · ejemplos interactivos (Inicio y Servicios)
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

  const poner = (el, texto) => {
    if (el.textContent === texto) return;
    el.textContent = texto;
    el.animate([{ color: "#e86649" }, {}], { duration: 900, easing: "ease" });
  };


  /* ---------- Inicio: tienda, sistema y avisos conectados ---------- */
  const circuito = $("[data-circuito]");
  if (circuito) {
    const INICIO = { precio: 18500, stock: 4, ventas: 0, total: 0 };
    let hoy = { ...INICIO };

    const panel = nombre => $(`[data-panel="${nombre}"]`, circuito);
    const [tienda, sistema, aviso] = ["tienda", "sistema", "aviso"].map(panel);
    const [cable1, cable2] = $$(".wire", circuito);
    const comprar = $("[data-comprar]", tienda);
    const lista = $("[data-avisos]", aviso);
    const primero = lista.innerHTML;
    const pasos = $$("[data-accion]", circuito);

    const quedan = n => n === 0 ? "Sin stock" : n === 1 ? "Queda 1" : "Quedan " + n;

    const pintarTienda = e => {
      poner($("[data-precio]", tienda), plata(e.precio));
      poner($("[data-quedan]", tienda), quedan(e.stock));
      comprar.setAttribute("aria-disabled", String(e.stock === 0));
      $("span", comprar).textContent = e.stock === 0 ? "Sin stock" : "Comprar";
      $("svg", comprar).style.visibility = e.stock === 0 ? "hidden" : "";
      pasos[0].setAttribute("aria-disabled", String(e.stock === 0));
    };
    const pintarSistema = e => {
      poner($("[data-precio]", sistema), plata(e.precio));
      poner($("[data-stock]", sistema), String(e.stock));
      poner($("[data-ventas]", sistema), String(e.ventas));
      poner($("[data-total]", sistema), plata(e.total));
    };
    const avisar = (texto, alerta) => {
      const item = document.createElement("li");
      item.className = "notice" + (alerta ? " notice-alert" : "");
      item.textContent = texto;

      /* Los avisos que ya estaban se corren desde donde se los ve, aunque vengan en movimiento */
      const antes = $$("li", lista).map(el => [el, el.getBoundingClientRect().top]);
      lista.prepend(item);
      $$("li", lista).slice(4).forEach(viejo => viejo.remove());
      if (!menosMovimiento.matches) {
        antes.forEach(([el, y]) => el.isConnected && el.getAnimations().forEach(a => a.cancel()));
        antes.forEach(([el, y]) => {
          if (!el.isConnected) return;
          const corrido = y - el.getBoundingClientRect().top;
          el.animate([{ transform: `translateY(${corrido}px)` }, { transform: "none" }], { duration: 260, easing: SALIDA });
        });
      }
      item.animate(
        menosMovimiento.matches
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [{ opacity: 0, transform: "translateY(-10px) scale(.97)" }, { opacity: 1, transform: "none" }],
        { duration: 260, easing: SALIDA }
      );
    };

    let tanda = 0;                         /* "Empezar de nuevo" descarta lo que venga en camino */
    const vender = () => {
      if (hoy.stock === 0) return;
      const esta = tanda;
      hoy.stock -= 1;
      hoy.ventas += 1;
      hoy.total += hoy.precio;
      const foto = { ...hoy };             /* lo que viaja por el cable */
      pintarTienda(foto);
      calentar(tienda);
      pulso(cable1, false, () => {
        if (esta !== tanda) return;
        pintarSistema(foto);
        calentar(sistema);
        pulso(cable2, false, () => {
          if (esta !== tanda) return;
          calentar(aviso);
          avisar(`Venta ${foto.ventas}: mate de calabaza, ${plata(foto.precio)}.`);
          if (foto.stock === 0) avisar("Se agotó el mate de calabaza. Sumá stock desde tu sistema.", true);
          else if (foto.stock <= 2) avisar(`${quedan(foto.stock)}. Conviene reponer.`, true);
        });
      });
    };
    comprar.addEventListener("click", vender);

    const cambiar = (clave, paso, minimo, contar) => {
      const nuevo = Math.max(minimo, hoy[clave] + paso);
      if (nuevo === hoy[clave]) return;
      hoy[clave] = nuevo;
      const foto = { ...hoy };
      const esta = tanda;
      pintarSistema(foto);
      calentar(sistema);
      pulso(cable1, true, () => {
        if (esta !== tanda) return;
        pintarTienda(foto);
        calentar(tienda);
        if (contar) pulso(cable2, false, () => { if (esta === tanda) { calentar(aviso); avisar(contar(foto)); } });
      });
    };
    $$("[data-cambiar]", sistema).forEach(b => b.addEventListener("click", () => {
      const suma = Number(b.dataset.paso);
      if (b.dataset.cambiar === "precio") cambiar("precio", suma * 500, 500);
      else cambiar("stock", suma, 0);
    }));

    /* Barra debajo de la ventana: cada botón dispara una acción del circuito */
    const ACCIONES = {
      vender,
      precio: () => cambiar("precio", 500, 500, e => `Precio nuevo en la tienda: ${plata(e.precio)}.`),
      stock: () => cambiar("stock", 1, 0, e => `Entró mercadería. ${quedan(e.stock)}.`)
    };
    const marcar = elegido => pasos.forEach(b => b.classList.toggle("is-on", b === elegido));
    pasos.forEach(b => b.addEventListener("click", () => { marcar(b); ACCIONES[b.dataset.accion](); }));

    $("[data-reiniciar]", circuito).addEventListener("click", () => {
      tanda += 1;
      hoy = { ...INICIO };
      marcar(null);
      pintarTienda(hoy);
      pintarSistema(hoy);
      lista.innerHTML = primero;
    });

    /* La primera vez que se ve recorre las tres acciones, una sola vez. Si la tocan, se detiene */
    const DURA = 4200;
    let tocada = false, turno = 0;
    const soltar = () => {
      clearTimeout(turno);
      pasos.forEach(b => b.classList.remove("is-auto"));
      lista.removeAttribute("aria-live");
    };
    ["pointerdown", "keydown"].forEach(tipo => circuito.addEventListener(tipo, () => { tocada = true; soltar(); }, { once: true }));
    if (!menosMovimiento.matches) {
      const seguir = n => {
        soltar();
        if (tocada || n === pasos.length) { marcar(null); return; }
        lista.setAttribute("aria-live", "off");          /* nadie la pidió: el lector de pantalla no la anuncia */
        marcar(pasos[n]);
        pasos[n].classList.add("is-auto");
        ACCIONES[pasos[n].dataset.accion]();
        turno = setTimeout(() => seguir(n + 1), DURA);
      };
      let espera = 0;
      const espia = new IntersectionObserver(([e]) => {
        clearTimeout(espera);
        if (!e.isIntersecting) return;
        espera = setTimeout(() => { espia.disconnect(); if (!tocada) seguir(0); }, 800);
      }, { threshold: .75 });
      espia.observe(sistema);
    }
  }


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
