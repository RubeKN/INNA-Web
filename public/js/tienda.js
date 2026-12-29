/* INNA · recuadro de Inicio: una compra de muestra, vista por el cliente y por el negocio
   El cursor compra en la tienda y después abre el panel, donde está ese mismo pedido.
   Productos, precios y pedidos son inventados. No se guarda ni se envía nada.

   Cada escena es una lista de momentos (segundos, acción). Un reloj propio los va cumpliendo:
   se detiene con el botón de pausa, fuera de la pantalla y con la pestaña del navegador oculta. */
(() => {
  "use strict";

  const demo = document.querySelector("[data-tienda]");
  if (!demo) return;

  const $ = selector => demo.querySelector(selector);
  const $$ = selector => [...demo.querySelectorAll(selector)];
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const plata = n => "$\u00a0" + n.toLocaleString("es-AR");

  const PRECIOS = { termo: 42000, bombilla: 12000 };
  const STOCK = { termo: 8, bombilla: 24 };
  const VENTAS = 84500, PEDIDOS = 3;

  const pantalla = $(".tienda-pantalla");
  const cursor = $(".tienda-cursor");
  const pausa = $(".tienda-pausa");
  const pestanas = $$("[data-ir]");

  let estado, escena = "tienda", reloj = 0, proximo = 0, pausado = quieto.matches, visible = false;

  const vacio = () => ({ termo: 0, bombilla: 0, abierto: false, comprado: false, llego: false, preparando: false });
  const total = () => estado.termo * PRECIOS.termo + estado.bombilla * PRECIOS.bombilla;

  const pintar = () => {
    demo.dataset.escena = escena;
    demo.toggleAttribute("data-abierto", estado.abierto);
    demo.toggleAttribute("data-comprado", estado.comprado);
    demo.toggleAttribute("data-llego", estado.llego);
    demo.toggleAttribute("data-preparando", estado.preparando);
    pestanas.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.ir === escena)));

    $("[data-cuenta]").textContent = estado.termo + estado.bombilla;
    $("[data-total]").textContent = plata(total());
    for (const p of ["termo", "bombilla"]) {
      $(`[data-linea="${p}"]`).hidden = !estado[p];
      $(`[data-cantidad="${p}"]`).textContent = estado[p];
      $(`[data-subtotal="${p}"]`).textContent = plata(estado[p] * PRECIOS[p]);
      const boton = $(`[data-agregar="${p}"]`);
      boton.textContent = estado[p] ? "Agregado" : "Agregar";
      boton.toggleAttribute("data-listo", estado[p] > 0);
      $(`[data-stock="${p}"]`).textContent = STOCK[p] - (estado.llego ? estado[p] : 0);
    }
    $("[data-ventas]").textContent = plata(VENTAS + (estado.llego ? total() : 0));
    $("[data-pedidos]").textContent = PEDIDOS + (estado.llego ? 1 : 0);
    $("[data-estado-nuevo]").textContent = estado.preparando ? "Preparando" : "Nuevo";
  };

  const cambiar = cambios => () => { Object.assign(estado, cambios); pintar(); };

  /* El recuadro crece al bajar: las medidas en pantalla se dividen por esa escala */
  const ir = selector => () => {
    const base = demo.getBoundingClientRect(), destino = $(selector).getBoundingClientRect();
    const escala = base.width / demo.offsetWidth || 1;
    const x = (destino.left - base.left + destino.width * .6) / escala;
    const y = (destino.top - base.top + destino.height * .6) / escala;
    cursor.style.transform = `translate(${x}px, ${y}px)`;
  };

  const tocar = (selector, accion) => () => {
    const boton = $(selector);
    if (!quieto.matches) {
      boton.animate([{ transform: "none" }, { transform: "scale(.94)" }, { transform: "none" }], { duration: 260, easing: "ease-out" });
      cursor.firstElementChild.animate([{ transform: "scale(.3)", opacity: .7 }, { transform: "scale(1)", opacity: 0 }], { duration: 480, easing: "ease-out" });
    }
    if (accion) accion();
  };

  const ESCENAS = {
    tienda: {
      inicio: vacio,
      final: () => ({ ...vacio(), termo: 1, bombilla: 2, abierto: true }),
      momentos: [
        [.8, ir('[data-agregar="termo"]')],
        [1.9, tocar('[data-agregar="termo"]', cambiar({ termo: 1 }))],
        [2.8, ir('[data-agregar="bombilla"]')],
        [3.8, tocar('[data-agregar="bombilla"]', cambiar({ bombilla: 1 }))],
        [4.7, ir(".tienda-carrito")],
        [5.7, tocar(".tienda-carrito", cambiar({ abierto: true }))],
        [6.9, ir('[data-sumar="bombilla"]')],
        [7.9, tocar('[data-sumar="bombilla"]', cambiar({ bombilla: 2 }))],
        [9, ir(".tienda-comprar")],
        [10, tocar(".tienda-comprar", cambiar({ comprado: true }))],
        [12.4, ir('[data-ir="panel"]')],
        [13.4, tocar('[data-ir="panel"]', () => empezar("panel"))]
      ]
    },
    panel: {
      inicio: () => ({ ...vacio(), termo: 1, bombilla: 2 }),
      final: () => ({ ...vacio(), termo: 1, bombilla: 2, llego: true }),
      momentos: [
        [1.1, cambiar({ llego: true })],
        [3, ir("[data-estado-nuevo]")],
        [4.1, tocar("[data-estado-nuevo]", cambiar({ preparando: true }))],
        [8, ir('[data-ir="tienda"]')],
        [9, tocar('[data-ir="tienda"]', () => empezar("tienda"))]
      ]
    }
  };

  function empezar(cual) {
    escena = cual;
    reloj = proximo = 0;
    estado = quieto.matches ? ESCENAS[cual].final() : ESCENAS[cual].inicio();
    pintar();
  }

  const PASO = 100;
  let latido = 0;
  const avanzar = () => {
    reloj += PASO / 1000;
    const momento = ESCENAS[escena].momentos[proximo];
    if (momento && reloj >= momento[0]) { proximo++; momento[1](); }
  };
  const sincronizar = () => {
    const anda = visible && !pausado && !document.hidden;
    clearInterval(latido);
    if (anda) latido = setInterval(avanzar, PASO);
    demo.toggleAttribute("data-pausado", pausado);
    pausa.setAttribute("aria-label", pausado ? "Reproducir el ejemplo" : "Pausar el ejemplo");
  };

  pestanas.forEach(b => b.addEventListener("click", () => empezar(b.dataset.ir)));
  pausa.addEventListener("click", () => { pausado = !pausado; sincronizar(); });
  document.addEventListener("visibilitychange", sincronizar);
  quieto.addEventListener("change", () => { pausado = quieto.matches; empezar(escena); sincronizar(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sincronizar(); }, { threshold: .55 }).observe(pantalla);

  empezar("tienda");
  sincronizar();
})();
