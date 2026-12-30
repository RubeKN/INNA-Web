/* INNA · el recorrido
   1. Las gotas: una chispa baja por cada hilo del fondo mientras se recorre la página. Donde los hilos se
      juntan, las chispas se unen en una sola, más grande, que termina en la puerta.
   2. El lago: cada compra de prueba mueve el agua.
   3. Trabajos: la sección aparece sola cuando haya proyectos reales (js/data/trabajos.js). */
(() => {
  "use strict";

  const datos = window.INNA || {};
  const $ = (selector, base = document) => base.querySelector(selector);
  const $$ = (selector, base = document) => [...base.querySelectorAll(selector)];
  const menosMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
  const angosto = matchMedia("(max-width: 959.98px)");
  const main = $("main.recorrido");
  if (!main) return;


  /* ---------- 1. La gota ----------
     datos.hilos trae los puntos de cada hilo como [tramo, alto, ancho], con alto y ancho de 0 a 1:
     así sigue al dibujo aunque la sección se estire. Se mueve solo con transform. */
  const hilos = datos.hilos && datos.hilos[main.dataset.recorrido];
  if (hilos && !menosMovimiento.matches) {
    const PLACAS = ".card, .panel, .form, .member-photo, .viewer-frame, .viewer-controls, .colaborador, .option span, .piedra, .ventana-vidrio";
    let gotas = [], placas = [], fin = 0, cuadro = 0, antes = 0;

    const medir = () => {
      const tramos = {};
      $$(".tramo").forEach(t => {
        const nombre = t.dataset.tramo, seccion = t.parentElement;
        if (nombre && seccion.offsetHeight) tramos[nombre] = [seccion.offsetTop, seccion.offsetHeight];
      });
      const ancho = main.clientWidth;
      const arriba = main.getBoundingClientRect().top;
      placas = $$(PLACAS, main).filter(e => e.offsetHeight).map(e => {
        const r = e.getBoundingClientRect();
        return [r.left - 6, r.top - arriba - 6, r.right + 6, r.bottom - arriba + 6];
      });
      const formato = angosto.matches ? "cel" : "esc";
      (hilos[formato] || []).forEach((puntos, i) => {
        const p = puntos.filter(q => tramos[q[0]]).map(([t, y, x]) => [x * ancho, tramos[t][0] + y * tramos[t][1]]);
        const largo = [0];
        for (let k = 1; k < p.length; k++) largo[k] = largo[k - 1] + Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]);
        gotas[i] = Object.assign(gotas[i] || { s: 0, luz: 0, talla: 1 }, { p, largo });
      });
      /* un hilo es afluente si termina antes que el primero: ahí su gota se suma a la principal */
      const ultima = g => g.p.length ? g.p[g.p.length - 1][1] : 0;
      gotas.forEach((g, i) => { g.union = i && ultima(g) < ultima(gotas[0]) - 40 ? ultima(g) : 0; });
      fin = main.offsetHeight;
    };

    /* cuánto avanzó el hilo cuando llega a una altura de la página */
    const avance = (g, y) => {
      const p = g.p;
      if (y <= p[0][1]) return 0;
      let a = 0, b = p.length - 1;
      if (y >= p[b][1]) return g.largo[b];
      while (b - a > 1) { const m = (a + b) >> 1; if (p[m][1] <= y) a = m; else b = m; }
      const tramo = p[b][1] - p[a][1] || 1;
      return g.largo[a] + (g.largo[b] - g.largo[a]) * (y - p[a][1]) / tramo;
    };
    const lugar = (g, s) => {
      let a = 0, b = g.largo.length - 1;
      while (b - a > 1) { const m = (a + b) >> 1; if (g.largo[m] <= s) a = m; else b = m; }
      const u = (s - g.largo[a]) / (g.largo[b] - g.largo[a] || 1);
      return [g.p[a][0] + (g.p[b][0] - g.p[a][0]) * u, g.p[a][1] + (g.p[b][1] - g.p[a][1]) * u];
    };

    const mover = ahora => {
      const dt = antes ? Math.min((ahora - antes) / 1000, .05) : .016;
      antes = ahora;
      /* la gota mira un poco más abajo del centro y llega al final junto con el scroll */
      const tope = Math.max(fin - innerHeight * .4, 1);
      const y = scrollY + innerHeight * (.42 + .30 * Math.min(scrollY / tope, 1));
      let quieta = true;
      const alturaPrimera = gotas[0].p.length > 1 ? lugar(gotas[0], gotas[0].s)[1] : 0;
      gotas.forEach(g => {
        if (!g.p || g.p.length < 2) return;
        const meta = avance(g, y), total = g.largo[g.largo.length - 1];
        const falta = meta - g.s;
        g.s += Math.abs(falta) > 2600 ? falta : falta * (1 - Math.exp(-dt * 7));
        const [x, alto] = lugar(g, g.s);
        const tapada = placas.some(r => x > r[0] && x < r[2] && alto > r[1] && alto < r[3]);
        const luz = g.s < 4 || g.s > total - 6 || tapada ? 0 : 1;
        g.luz += (luz - g.luz) * (1 - Math.exp(-dt * 9));
        const talla = g === gotas[0] ? 1 + .28 * gotas.filter(o => o.union && alturaPrimera >= o.union - 3).length : 1;
        g.talla += (talla - g.talla) * (1 - Math.exp(-dt * 6));
        g.el.style.transform = `translate3d(${x.toFixed(1)}px, ${alto.toFixed(1)}px, 0) scale(${g.talla.toFixed(3)})`;
        g.el.style.opacity = g.luz.toFixed(3);
        if (Math.abs(falta) > .4 || Math.abs(luz - g.luz) > .01 || Math.abs(talla - g.talla) > .004) quieta = false;
      });
      cuadro = quieta ? 0 : requestAnimationFrame(mover);
    };
    const despertar = () => { if (!cuadro) { antes = 0; cuadro = requestAnimationFrame(mover); } };

    medir();
    /* las gotas van en una capa que recorta: el halo pegado al borde ensanchaba la página en el celular */
    const capa = document.createElement("div");
    capa.className = "gotas";
    capa.setAttribute("aria-hidden", "true");
    main.append(capa);
    gotas.forEach(g => {
      g.el = document.createElement("i");
      g.el.className = "gota";
      capa.append(g.el);
    });
    new ResizeObserver(() => { medir(); despertar(); }).observe(main);
    addEventListener("scroll", despertar, { passive: true });
    despertar();
  }


  /* ---------- 2. El lago ---------- */
  const comprar = $("[data-comprar]");
  const lago = comprar && $(".tramo", comprar.closest(".section-circuit"));
  if (lago && !menosMovimiento.matches) {
    comprar.addEventListener("click", () => {
      if (comprar.getAttribute("aria-disabled") === "true") return;
      const b = comprar.getBoundingClientRect(), l = lago.getBoundingClientRect();
      for (let i = 0; i < 3; i++) {
        const onda = document.createElement("i");
        onda.className = "onda";
        onda.style.left = b.left + b.width / 2 - l.left + "px";
        onda.style.top = b.top + b.height / 2 - l.top + "px";
        lago.append(onda);
        onda.animate(
          [{ transform: "translate(-50%, -50%) scale(.12)", opacity: 0 }, { opacity: .95 - i * .22, offset: .18 }, { transform: "translate(-50%, -50%) scale(1)", opacity: 0 }],
          { duration: 2600, delay: i * 240, easing: "cubic-bezier(.16, .6, .3, 1)", fill: "both" }
        ).finished.then(() => onda.remove(), () => onda.remove());
      }
    });
  }


  /* ---------- 3. Trabajos ----------
     Con `visible: false` no aparece en ningún lado. Agregando ?ver=borrador a la dirección
     se puede mirar cómo queda, con las ventanas apagadas. */
  const trabajos = datos.trabajos;
  if (trabajos) {
    const borrador = new URLSearchParams(location.search).get("ver") === "borrador";
    const lista = (trabajos.lista || []).filter(t => t.publicado);
    const abierto = trabajos.visible && lista.length > 0;

    $$("[data-ventanas]").forEach(lugar => {
      const cupo = Number(lugar.dataset.ventanas) || 0;
      const items = cupo ? lista.slice(0, cupo) : lista;
      const vacias = borrador ? Math.max((cupo || 6) - items.length, 0) : 0;
      const armar = trabajo => {
        const ficha = document.createElement(trabajo && trabajo.enlace ? "a" : "div");
        const vidrio = document.createElement("span");
        ficha.className = trabajo ? "ventana is-on" : "ventana";
        vidrio.className = "ventana-vidrio";
        if (trabajo && trabajo.enlace) { ficha.href = trabajo.enlace; ficha.target = "_blank"; ficha.rel = "noopener noreferrer"; }
        if (trabajo && trabajo.imagen) {
          const img = new Image();
          img.src = trabajo.imagen; img.alt = trabajo.alt || ""; img.loading = "lazy";
          img.width = trabajo.ancho || 800; img.height = trabajo.alto || 1000;
          vidrio.append(img);
        }
        const nombre = document.createElement("strong"), texto = document.createElement("small");
        nombre.textContent = trabajo ? trabajo.nombre : "Lugar para un proyecto";
        texto.textContent = trabajo ? trabajo.texto : "Se enciende cuando cargues uno real.";
        ficha.append(vidrio, nombre, texto);
        /* con enlace: la dirección del sitio y la flecha, para que se vea que se puede abrir */
        if (trabajo && trabajo.enlace) {
          let sitio = trabajo.enlace;
          try { sitio = new URL(trabajo.enlace).host.replace(/^www\./, ""); } catch (e) { /* queda la dirección tal cual */ }
          const ir = document.createElement("span"), dir = document.createElement("span"), aviso = document.createElement("span");
          ir.className = "ventana-enlace";
          dir.textContent = sitio;
          aviso.className = "sr-only";
          aviso.textContent = " (abre en otra pestaña)";
          const ns = "http://www.w3.org/2000/svg", flecha = document.createElementNS(ns, "svg"), uso = document.createElementNS(ns, "use");
          const molde = $('use[href*="#flecha"]');
          flecha.setAttribute("class", "icon icon-arrow");
          flecha.setAttribute("aria-hidden", "true");
          uso.setAttribute("href", molde ? molde.getAttribute("href") : "/img/iconos.svg#flecha");
          flecha.append(uso);
          ir.append(dir, flecha, aviso);
          ficha.append(ir);
        }
        return ficha;
      };
      lugar.replaceChildren(...items.map(armar), ...Array.from({ length: vacias }, () => armar(null)));
    });

    if (abierto || borrador) {
      $$("[data-trabajos]").forEach(s => { s.hidden = false; });
      const sufijo = abierto ? "" : "?ver=borrador";
      $$('.nav-links a[href="/servicios"], .footer-links a[href="/servicios"]').forEach(a => {
        const enlace = a.cloneNode(false);
        enlace.href = "/trabajos" + sufijo;
        enlace.textContent = "Trabajos";
        enlace.removeAttribute("aria-current");
        if (main.dataset.recorrido === "trabajos" && a.closest(".nav-links")) enlace.setAttribute("aria-current", "page");
        a.after(enlace);
      });
      $$('[data-trabajos] a[href="/trabajos"]').forEach(a => { a.href = "/trabajos" + sufijo; });
    }
  }
})();
