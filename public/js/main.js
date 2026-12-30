/* INNA · comportamiento común a todas las páginas */
(() => {
  "use strict";

  const datos = window.INNA || {};
  const contacto = datos.contacto;
  const $ = (selector, base = document) => base.querySelector(selector);
  const $$ = (selector, base = document) => [...base.querySelectorAll(selector)];
  const menosMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
  const conMouse = matchMedia("(hover: hover) and (pointer: fine)");


  /* ---------- WhatsApp y datos de contacto ----------
     Los enlaces llevan data-wa="clave" y toman número y mensaje de data/contacto.js.
     data-wa-linea="0|1" elige cuál de los dos teléfonos. Sin JavaScript el HTML ya trae los enlaces. */
  const telefonos = contacto && contacto.telefonos && contacto.telefonos.length
    ? contacto.telefonos
    : contacto ? [{ whatsapp: contacto.whatsapp, tel: "+" + contacto.whatsapp, visible: contacto.whatsappVisible }] : [];

  const lineaWhatsApp = indice => telefonos[indice] || telefonos[0];

  const enlaceWhatsApp = (texto, indice = 0) => {
    const linea = lineaWhatsApp(indice);
    return "https://wa.me/" + linea.whatsapp + (texto ? "?text=" + encodeURIComponent(texto) : "");
  };

  if (contacto) {
    $$("[data-wa]").forEach(a => {
      const indice = a.dataset.waLinea != null ? Number(a.dataset.waLinea) : 0;
      a.href = enlaceWhatsApp(contacto.mensajes[a.dataset.wa], indice);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
    $$("[data-wa-numero]").forEach(el => {
      const indice = el.dataset.waLinea != null ? Number(el.dataset.waLinea) : 0;
      const linea = lineaWhatsApp(indice);
      if (linea) el.textContent = linea.visible;
    });
    $$("[data-tel-nombre]").forEach(el => {
      const linea = lineaWhatsApp(Number(el.dataset.telNombre));
      if (linea.nombre) el.textContent = linea.nombre;
    });
    $$("[data-tel]").forEach(a => {
      const indice = a.dataset.tel != null && a.dataset.tel !== "" ? Number(a.dataset.tel) : 0;
      const linea = lineaWhatsApp(indice);
      if (!linea) return;
      a.href = "tel:" + linea.tel;
      if (a.hasAttribute("data-tel-visible")) a.textContent = linea.visible;
    });
    $$("[data-email]").forEach(a => {
      a.href = "mailto:" + contacto.email;
      if (a.hasAttribute("data-email-visible")) a.textContent = contacto.email;
    });
    $$("[data-instagram]").forEach(a => {
      a.href = contacto.instagram.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      if (a.hasAttribute("data-instagram-visible")) a.textContent = contacto.instagram.usuario;
    });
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

  /* En la última fila del pie ya están "Volver arriba" y los contactos: los dos flotantes sobran */
  const fin = $(".footer-bottom");
  if (fin) new IntersectionObserver(([e]) => document.body.classList.toggle("en-el-pie", e.isIntersecting)).observe(fin);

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
  /* Panel de Servicios (escritorio): se abre con CSS; Escape lo cierra hasta volver a entrar */
  const grupo = $(".nav-grupo");
  document.addEventListener("keydown", e => { if (e.key === "Escape") grupo.classList.add("is-cerrado"); });
  ["pointerenter", "focusin"].forEach(tipo => grupo.addEventListener(tipo, () => grupo.classList.remove("is-cerrado")));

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
      imagen.alt = persona.foto ? (persona.alt || persona.nombre + ", cofundador de INNA") : "";
      imagen.width = persona.ancho || 640;
      imagen.height = persona.alto || 760;
      if (persona.encuadre) imagen.style.objectPosition = persona.encuadre;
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

  /* ---------- Colaboradores ----------
     Equipo ampliado de /quienes-somos. Sale de data/equipo.js (colaboradores).
     Inicio no lee esta lista: ahí siguen solo los fundadores. */
  $$("[data-colaboradores]").forEach(lugar => {
    const visibles = (datos.colaboradores || []).filter(p => p.publicado);
    const seccion = lugar.closest("section");
    if (!visibles.length) {
      if (seccion) seccion.hidden = true;
      return;
    }
    lugar.replaceChildren(...visibles.map(persona => {
      const ficha = document.createElement("article");
      const marco = document.createElement("div");
      const imagen = new Image();
      const copy = document.createElement("div");
      const nombre = document.createElement("h3");
      ficha.className = "colaborador";
      marco.className = "colaborador-foto";
      copy.className = "colaborador-copy";
      imagen.src = persona.foto;
      imagen.alt = persona.alt || persona.nombre;
      imagen.width = persona.ancho || 1001;
      imagen.height = persona.alto || 988;
      imagen.loading = "lazy";
      imagen.decoding = "async";
      if (persona.encuadre) imagen.style.objectPosition = persona.encuadre;
      nombre.textContent = persona.nombre;
      copy.append(nombre);
      if (persona.rol) {
        const rol = document.createElement("p");
        rol.className = "colaborador-rol";
        rol.textContent = persona.rol;
        copy.append(rol);
      }
      if (persona.texto) {
        const texto = document.createElement("p");
        texto.textContent = persona.texto;
        copy.append(texto);
      }
      marco.append(imagen);
      ficha.append(marco, copy);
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

    /* Cierre: el destello se agranda a medida que te acercás. No sigue al puntero */
    $$(".closing").forEach(cierre => {
      const calor = $(".destello", cierre);
      if (!calor) return;
      const r = resorte(90, 15);
      const actor = dt => {
        const sigue = r.avanzar(dt);
        calor.style.transform = `translate(-50%, -50%) scale(${(1 + r.x / 1000).toFixed(4)})`;
        return sigue;
      };
      const ir = n => { r.ir(n, 0); animar(actor); };
      cierre.addEventListener("pointermove", e => {
        const caja = calor.getBoundingClientRect();
        const lejos = Math.hypot(e.clientX - (caja.left + caja.width / 2), e.clientY - (caja.top + caja.height / 2)) / (innerWidth * .5);
        ir(limitar(1 - lejos, 0, 1) * 160);
      });
      cierre.addEventListener("pointerleave", () => ir(0));
    });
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

      const elegido = formulario.elements.wa ? Number(formulario.elements.wa.value) : 1;
      const enlace = enlaceWhatsApp(texto, elegido);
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
