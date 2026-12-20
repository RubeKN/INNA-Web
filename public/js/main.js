/* INNA · comportamiento común a todas las páginas */
(() => {
  "use strict";

  const datos = window.INNA || {};
  const contacto = datos.contacto;
  const $ = (selector, base = document) => base.querySelector(selector);
  const $$ = (selector, base = document) => [...base.querySelectorAll(selector)];
  const menosMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
  const conMouse = matchMedia("(hover: hover) and (pointer: fine)");
  const escritorio = matchMedia("(min-width: 960px)");


  /* ---------- WhatsApp ----------
     Los enlaces llevan data-wa="clave" y toman número y mensaje de data/contacto.js.
     Sin JavaScript siguen funcionando: el HTML los manda a /contacto. */
  const enlaceWhatsApp = texto =>
    "https://wa.me/" + contacto.whatsapp + (texto ? "?text=" + encodeURIComponent(texto) : "");

  if (contacto) {
    $$("[data-wa]").forEach(a => {
      a.href = enlaceWhatsApp(contacto.mensajes[a.dataset.wa]);
      a.target = "_blank";
      a.rel = "noopener";
    });
    $$("[data-wa-numero]").forEach(el => { el.textContent = contacto.whatsappVisible; });
  }


  /* ---------- Encabezado y flotantes ---------- */
  const nav = $("#nav");
  const boton = $(".nav-toggle");
  const flotante = $(".wa-float");
  const subir = $(".to-top-btn");

  /* En el celular "volver arriba" aparece sólo al subir: así no tapa el contenido */
  const angosto = matchMedia("(max-width: 959.98px)");
  let ultimo = 0;
  const alBajar = () => {
    const y = scrollY;
    nav.classList.toggle("is-scrolled", y > 24);
    if (subir && Math.abs(y - ultimo) > 6) {
      subir.classList.toggle("is-visible", y > innerHeight * .8 && (!angosto.matches || y < ultimo));
      ultimo = y;
    }
  };
  addEventListener("scroll", alBajar, { passive: true });
  alBajar();

  /* El WhatsApp flotante se esconde donde la sección ya ofrece escribirnos */
  if (flotante) {
    const aLaVista = new Set();
    const vigia = new IntersectionObserver(entradas => {
      entradas.forEach(e => aLaVista[e.isIntersecting ? "add" : "delete"](e.target));
      flotante.classList.toggle("is-hidden", aLaVista.size > 0);
      flotante.classList.add("is-ready");
      if (subir) subir.classList.toggle("solo", aLaVista.size > 0);
    }, { rootMargin: "-35% 0px -35% 0px" });
    $$("[data-sin-flotante]").forEach(el => vigia.observe(el));
  }

  /* Menú del celular */
  const menuAbierto = () => nav.classList.contains("is-open");
  const abrirMenu = abrir => {
    nav.classList.toggle("is-open", abrir);
    boton.setAttribute("aria-expanded", String(abrir));
    boton.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
  };
  boton.addEventListener("click", () => abrirMenu(!menuAbierto()));
  $$(".nav-links a").forEach(a => a.addEventListener("click", () => abrirMenu(false)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menuAbierto()) { abrirMenu(false); boton.focus(); }
  });
  document.addEventListener("pointerdown", e => {
    if (menuAbierto() && !nav.contains(e.target)) abrirMenu(false);
  });
  nav.addEventListener("focusout", e => {
    if (menuAbierto() && e.relatedTarget && !nav.contains(e.relatedTarget)) abrirMenu(false);
  });


  /* ---------- Equipo ----------
     Se arma desde data/equipo.js en cada [data-equipo]. */
  $$("[data-equipo]").forEach(lugar => {
    const visibles = (datos.equipo || []).filter(p => p.publicado);
    if (!visibles.length) return;
    lugar.replaceChildren(...visibles.map(persona => {
      const ficha = document.createElement("figure");
      const marco = document.createElement("div");
      const imagen = new Image();
      const nombre = document.createElement("figcaption");
      ficha.className = "member";
      marco.className = "member-photo";
      imagen.src = persona.foto || persona.silueta;
      imagen.alt = persona.foto ? "Foto de " + persona.nombre : "";
      imagen.width = 640;
      imagen.height = 760;
      nombre.textContent = persona.nombre;
      if (persona.rol) {
        const rol = document.createElement("small");
        rol.textContent = persona.rol;
        nombre.append(rol);
      }
      marco.append(imagen);
      ficha.append(marco, nombre);
      return ficha;
    }));
  });


  /* ---------- Apariciones al bajar ---------- */
  const apariciones = $$(".reveal, [data-heat]");
  if ("IntersectionObserver" in window) {
    const vigia = new IntersectionObserver(entradas => {
      entradas.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        vigia.unobserve(e.target);
      });
    }, { threshold: .12, rootMargin: "0px 0px -6% 0px" });
    apariciones.forEach(el => vigia.observe(el));
  } else {
    apariciones.forEach(el => el.classList.add("is-in"));
  }


  /* ---------- Resortes ----------
     El calor sigue al puntero con inercia. Hay un solo bucle de cuadros
     y se detiene cuando todo está quieto. */
  const enMarcha = new Set();
  let bucle = 0, antes = 0;
  const cuadro = ahora => {
    const dt = antes ? Math.min((ahora - antes) / 1000, .032) : .016;
    antes = ahora;
    enMarcha.forEach(actor => { if (!actor(dt)) enMarcha.delete(actor); });
    bucle = enMarcha.size ? requestAnimationFrame(cuadro) : 0;
  };
  const animar = actor => {
    enMarcha.add(actor);
    if (!bucle) { antes = 0; bucle = requestAnimationFrame(cuadro); }
  };

  const resorte = (rigidez, freno) => ({
    x: 0, y: 0, vx: 0, vy: 0, a: 0, b: 0,
    ir(a, b) { this.a = a; this.b = b; },
    saltar(a, b) { this.x = this.a = a; this.y = this.b = b; this.vx = this.vy = 0; },
    avanzar(dt) {
      this.vx += ((this.a - this.x) * rigidez - this.vx * freno) * dt;
      this.vy += ((this.b - this.y) * rigidez - this.vy * freno) * dt;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      const quieto = Math.hypot(this.vx, this.vy) < 1 && Math.hypot(this.a - this.x, this.b - this.y) < .2;
      if (quieto) this.saltar(this.a, this.b);
      return !quieto;
    }
  });
  const mover = (el, x, y) => { el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`; };
  const puntoEn = (el, e) => {
    const caja = el.getBoundingClientRect();
    return [e.clientX - caja.left, e.clientY - caja.top, caja.width, caja.height];
  };
  const limitar = (n, min, max) => Math.min(Math.max(n, min), max);

  if (conMouse.matches && !menosMovimiento.matches) {

    /* Tarjetas: la brasa sigue al puntero */
    $$(".card").forEach(tarjeta => {
      const capa = document.createElement("span");
      const brasa = document.createElement("i");
      capa.className = "warm";
      capa.setAttribute("aria-hidden", "true");
      capa.append(brasa);
      tarjeta.append(capa);
      const r = resorte(190, 24);
      const actor = dt => { const sigue = r.avanzar(dt); mover(brasa, r.x, r.y); return sigue; };
      tarjeta.addEventListener("pointerenter", e => {
        const [x, y] = puntoEn(tarjeta, e);
        r.saltar(x, y);
        mover(brasa, x, y);
      });
      tarjeta.addEventListener("pointermove", e => {
        const [x, y] = puntoEn(tarjeta, e);
        r.ir(x, y);
        animar(actor);
      });
    });

    /* Portadas con paisaje: el sol se mueve detrás de las sierras */
    $$(".hero").forEach(portada => {
      const sol = $(".sun", portada);
      if (!sol) return;
      const r = resorte(38, 10);
      let visible = false;
      const actor = dt => { const sigue = r.avanzar(dt); mover(sol, r.x, r.y); return sigue; };
      portada.addEventListener("pointermove", e => {
        const [x, y, ancho, alto] = puntoEn(portada, e);
        const destino = [limitar(x, ancho * .46, ancho * .97), limitar(y, alto * .16, alto * .5)];
        if (!visible) { r.saltar(...destino); visible = true; sol.classList.add("is-on"); }
        r.ir(...destino);
        animar(actor);
      });
      portada.addEventListener("pointerleave", () => { visible = false; sol.classList.remove("is-on"); });
    });

    /* Cierre: el sol se agranda a medida que te acercás */
    $$(".closing").forEach(cierre => {
      const calor = $(".heat", cierre);
      if (!calor) return;
      const r = resorte(90, 15);
      const actor = dt => {
        const sigue = r.avanzar(dt);
        calor.style.transform = `scale(${(1 + r.x / 1000).toFixed(4)})`;
        return sigue;
      };
      const ir = n => { r.ir(n, 0); animar(actor); };
      cierre.addEventListener("pointermove", e => {
        const caja = calor.getBoundingClientRect();
        const lejos = Math.hypot(e.clientX - caja.left, e.clientY - caja.top) / (innerWidth * .5);
        ir(limitar(1 - lejos, 0, 1) * 160);
      });
      cierre.addEventListener("pointerleave", () => ir(0));
    });
  }


  /* ---------- Foco de "Cómo trabajamos" ----------
     Es la interacción que propone la maqueta: un revelado cromático al mover el cursor.
     El foco sigue al puntero y, dentro del anillo, el texto cambia a granito para leerse
     sobre el calor. Con pantalla táctil o menos movimiento, queda quieto como en el diseño. */
  const proceso = $(".hero-process");
  if (proceso) {
    const calor = $(".heat", proceso);
    const discos = $$("i[class^='heat-']:not(.heat-ring)", calor);
    const anillo = $(".heat-ring", calor);
    const flecha = $(".heat-arrow", calor);
    /* Lugar de cada pieza en la maqueta, sobre 1440 x 900: violeta, terracota, ámbar y anillo */
    const casa = [[1230, 340], [1219, 346], [1232.5, 332.5], [1230, 330]];
    const resortes = [resorte(34, 10.5), resorte(70, 15), resorte(150, 22), resorte(190, 25)];
    let lupa, pagina, copias, flechaLupa, u = 1, corrimiento = 0;

    const pintar = () => {
      resortes.slice(0, 3).forEach((r, i) => mover(discos[i], r.x, r.y));
      const centro = resortes[3];
      if (!lupa) { mover(anillo, centro.x, centro.y); mover(flecha, centro.x, centro.y); return; }
      const radio = 140 * u, x = centro.x - radio, y = centro.y - radio;
      mover(lupa, x, y);
      mover(pagina, -x, -y);
      resortes.slice(0, 3).forEach((r, i) => mover(copias[i], r.x - x, r.y - y));
      const lejos = Math.hypot(centro.x - casa[3][0] * u - corrimiento, centro.y - casa[3][1] * u);
      flechaLupa.style.opacity = limitar(1 - lejos / (70 * u), 0, 1).toFixed(3);
    };
    const actor = dt => {
      const siguen = resortes.map(r => r.avanzar(dt));
      pintar();
      return siguen.some(Boolean);
    };
    const enCasa = (metodo) => resortes.forEach((r, i) => r[metodo](casa[i][0] * u + corrimiento, casa[i][1] * u));

    const armarLupa = () => {
      lupa = document.createElement("div");
      lupa.className = "lens";
      lupa.setAttribute("aria-hidden", "true");
      lupa.inert = true;
      const adentro = calor.cloneNode(true);
      adentro.removeAttribute("style");
      $$(".heat-ring", adentro).forEach(n => n.remove());
      copias = $$("i", adentro);
      flechaLupa = $(".heat-arrow", adentro);
      flechaLupa.style.left = flechaLupa.style.top = "calc(140 * var(--u))";
      pagina = document.createElement("div");
      pagina.className = "lens-page";
      [$(".hero-inner", proceso), $(".hero-foot", proceso)].forEach(n => pagina.append(n.cloneNode(true)));
      $$("[id]", pagina).forEach(n => n.removeAttribute("id"));
      $$(".heat-space", pagina).forEach(n => n.remove());
      lupa.append(adentro, pagina);
      proceso.append(lupa);
      proceso.classList.add("has-lens");
      flecha.remove();
    };

    const medir = () => {
      if (!escritorio.matches) {
        [...discos, anillo, flecha].forEach(n => { n.style.transform = ""; });
        calor.style.left = calor.style.top = "";
        return;
      }
      calor.style.left = calor.style.top = "0";
      u = (lupa || anillo).offsetWidth / 280 || u;
      const interior = $(".hero-inner", proceso);
      const estilo = getComputedStyle(interior);
      const derecha = interior.getBoundingClientRect().right - proceso.getBoundingClientRect().left - parseFloat(estilo.paddingRight);
      corrimiento = derecha - 1368 * u;      /* 1368 es el borde derecho del contenido en la maqueta */
      if (lupa) {
        pagina.style.width = proceso.clientWidth + "px";
        pagina.style.height = proceso.clientHeight + "px";
      }
      enCasa("saltar");
      pintar();
    };

    if (conMouse.matches && !menosMovimiento.matches && escritorio.matches) {
      armarLupa();
      proceso.addEventListener("pointermove", e => {
        const [x, y] = puntoEn(proceso, e);
        const [cx, cy] = casa[3];
        resortes.forEach((r, i) => r.ir(x + (casa[i][0] - cx) * u, y + (casa[i][1] - cy) * u));
        animar(actor);
      });
      proceso.addEventListener("pointerleave", () => { enCasa("ir"); animar(actor); });
    }
    medir();
    new ResizeObserver(medir).observe(proceso);
    if (document.fonts) document.fonts.ready.then(medir);
  }


  /* ---------- Formulario: arma el mensaje y abre WhatsApp ---------- */
  const formulario = $("#form-contacto");
  if (formulario && contacto) {
    const tema = $(".form-topic", formulario);
    const estado = $(".form-status", formulario);
    let servicio = contacto.servicios[new URLSearchParams(location.search).get("servicio")] || "";

    if (servicio) {
      $("span", tema).textContent = "Consulta por: " + servicio;
      tema.hidden = false;
      $("button", tema).addEventListener("click", () => {
        servicio = "";
        tema.hidden = true;
        formulario.elements.nombre.focus();
      });
    }

    const revisar = campo => {
      const bien = campo.value.trim() !== "" && campo.checkValidity();
      campo.closest(".field").classList.toggle("has-error", !bien);
      campo.setAttribute("aria-invalid", String(!bien));
      return bien;
    };

    formulario.addEventListener("input", e => {
      estado.hidden = true;
      if (e.target.closest(".has-error")) revisar(e.target);
    });

    formulario.addEventListener("submit", e => {
      e.preventDefault();
      const conError = $$("[required]", formulario).filter(campo => !revisar(campo));
      if (conError.length) { conError[0].focus(); return; }

      const campos = new FormData(formulario);
      const texto =
        "Hola INNA! Soy " + campos.get("nombre").trim() + " (" + campos.get("email").trim() + ").\n" +
        (servicio ? "Necesito: " + servicio + ".\n\n" : "\n") +
        campos.get("proyecto").trim();

      const enlace = enlaceWhatsApp(texto);
      window.open(enlace, "_blank", "noopener");
      $("a", estado).href = enlace;
      estado.hidden = false;
      estado.scrollIntoView({ block: "nearest" });
    });
  }


  /* ---------- Detalles ---------- */
  const anio = $("#anio");
  if (anio) anio.textContent = new Date().getFullYear();

  if (document.documentElement.classList.contains("amanece")) {
    setTimeout(() => document.documentElement.classList.remove("amanece"), 2800);
  }
})();
