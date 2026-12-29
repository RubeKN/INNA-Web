/* INNA · recuadro de Inicio: una tienda de muestra, primero como cliente y después como administrador
   Un cursor compra, el pedido cruza al panel y ahí se prepara, se cambian precios y se ven las ventas.
   Productos, precios y pedidos son inventados. No se guarda ni se envía nada.

   Cada capítulo dibuja su primera pantalla y sigue una lista de momentos (segundos, acción). Un reloj propio
   los va cumpliendo: se detiene fuera de la pantalla, con la pestaña del navegador oculta y con menos movimiento. */
(() => {
  "use strict";

  const demo = document.querySelector("[data-tienda]");
  if (!demo) return;

  const $ = s => demo.querySelector(s);
  const $$ = s => [...demo.querySelectorAll(s)];
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const plata = n => "$\u00a0" + Math.round(n).toLocaleString("es-AR");

  /* ---------- Datos de muestra ---------- */
  const PRODUCTOS = {
    lampara: { nombre: "Lámpara de mesa", tipo: "Iluminación", precio: 48000, antes: 54500, stock: 6 },
    taza: { nombre: "Taza de cerámica", tipo: "Cocina", precio: 9500, stock: 24 },
    florero: { nombre: "Florero", tipo: "Deco", precio: 21000, stock: 3 },
    manta: { nombre: "Manta tejida", tipo: "Textiles", precio: 36000, stock: 12 },
    banqueta: { nombre: "Banqueta", tipo: "Muebles", precio: 64000, stock: 8 },
    cuaderno: { nombre: "Cuaderno", tipo: "Papelería", precio: 7200, stock: 40 },
    reloj: { nombre: "Reloj de pared", tipo: "Deco", precio: 27500, nuevo: true, stock: 9 },
    jarra: { nombre: "Jarra", tipo: "Cocina", precio: 18900, stock: 15 }
  };
  const SUBTOTAL = PRODUCTOS.lampara.precio + PRODUCTOS.taza.precio;
  const DESCUENTO = SUBTOTAL * .1;
  const TOTAL = SUBTOTAL - DESCUENTO;
  const PEDIDOS = [
    [1047, "2 tazas de cerámica", 19000, "Preparando", "Hace 2 h", "taza"],
    [1046, "1 manta tejida", 36000, "Listo", "Hace 4 h", "manta"],
    [1045, "1 florero", 21000, "Entregado", "Ayer", "florero"]
  ];
  const HOY = TOTAL + PEDIDOS.reduce((suma, p) => suma + p[2], 0);
  const DIAS = [62, 88, 71, 104, 93, 118, 57, 76, 99, 84, 121, 109, 96].map(n => n * 1000).concat(HOY);

  /* ---------- Dibujos ---------- */
  const TRAZOS = {
    lupa: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
    bolsa: "M5 8h14l-1 12H6zM9 8V7a3 3 0 0 1 6 0v1",
    tarjeta: "M3 6h18v12H3zM3 10h18M7 15h3",
    pedidos: "M4 13l3-8h10l3 8v6H4zM4 13h5l1 3h4l1-3h5",
    caja: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
    ventas: "M5 20v-7M12 20V5M19 20v-10",
    persona: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1-4 4-6 8-6s7 2 8 6",
    etiqueta: "M4 4h8l8 8-8 8-8-8zM8.5 8.5h.01",
    ajustes: "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4",
    camion: "M3 6h11v10H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    globo: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
    aviso: "M4 5h16v11H9l-5 4z",
    corazon: "M12 20c-5-3.5-8-6.5-8-10.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.5c0 4-3 7-8 10.5z",
    local: "M4 10l1.5-5h13L20 10M4 10v10h16V10M4 10h16M10 20v-5h4v5",
    banco: "M4 9l8-5 8 5zM6 9v8M10 9v8M14 9v8M18 9v8M4 20h16",
    abajo: "M7 10l5 5 5-5",
    tilde: "M5 12.5l4.5 4.5L19 7.5"
  };
  const icono = n => `<svg class="d-ico" viewBox="0 0 24 24"><path d="${TRAZOS[n]}"/></svg>`;
  /* Cada producto es una silueta lisa: color de fondo, color de la forma (los dos de la paleta) y trazado */
  const DIBUJOS = {
    lampara: ["lila", "crema", '<path d="M44 14h32l12 30H32zM57 44h6v24h-6zM44 68h32v7H44z"/>'],
    taza: ["violeta", "terracota", '<path d="M36 24h42v36a12 12 0 0 1-12 12H48a12 12 0 0 1-12-12z"/><path d="M78 35h6a10 10 0 0 1 0 20h-6" fill="none" stroke="currentColor" stroke-width="7"/>'],
    florero: ["teja", "naranja", '<path d="M50 12h20v10l-4 8c12 5 16 14 13 26-2 9-7 16-12 20H53c-5-4-10-11-12-20-3-12 1-21 13-26l-4-8z"/>'],
    manta: ["penumbra", "rosa", '<rect x="28" y="18" width="64" height="15" rx="7.5"/><rect x="28" y="38" width="64" height="15" rx="7.5"/><rect x="28" y="58" width="64" height="15" rx="7.5"/>'],
    banqueta: ["penumbra", "terracota", '<rect x="30" y="20" width="60" height="13" rx="6.5"/><path d="M42 33h8l-6 43h-8zM70 33h8l6 43h-8z"/>'],
    cuaderno: ["teja", "crema", '<path fill-rule="evenodd" d="M42 12h38a5 5 0 0 1 5 5v56a5 5 0 0 1-5 5H42a5 5 0 0 1-5-5V17a5 5 0 0 1 5-5zM52 26v12h23V26z"/>'],
    reloj: ["violeta", "naranja", '<circle cx="60" cy="45" r="31"/><path d="M60 27v18l12 8" fill="none" stroke="var(--violeta)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'],
    jarra: ["lila", "crema", '<path d="M40 14h36v14c4 8 6 18 4 30-1 8-4 14-8 18H46c-4-4-7-10-8-18-2-12 0-22 4-30z"/><path d="M78 32c17 0 17 27 1 27" fill="none" stroke="currentColor" stroke-width="7"/>']
  };
  const foto = (p, otro) => { const [fondo, color, forma] = DIBUJOS[p]; return `<span class="d-foto" style="background:var(--${fondo});color:var(--${otro || color})"><svg viewBox="0 0 120 90">${forma}</svg></span>`; };

  /* ---------- Pantallas del cliente ---------- */
  const cabeza = cuenta => `
    <p class="d-anuncio"><span>Envío gratis desde ${plata(50000)}</span><span>10 % de descuento con transferencia</span></p>
    <div class="d-cabeza"><b>tu negocio</b><span class="d-buscar">${icono("lupa")}Buscar productos</span>
      <span class="d-iconos">${icono("corazon")}${icono("persona")}</span><span class="d-carrito">${icono("bolsa")}<u data-cuenta>${cuenta}</u></span></div>`;

  const catalogo = () => `
    <div class="d-tienda">${cabeza(0)}
      <div class="d-catalogo">
        <div class="d-costado">
          <ul class="d-filtros">${[["Todo", 8], ["Cocina", 2], ["Deco", 2], ["Iluminación", 1], ["Muebles", 1], ["Papelería", 1], ["Textiles", 1]].map(([n, c], i) => `<li${i ? "" : ' class="es"'}>${n}<small>${c}</small></li>`).join("")}</ul>
          <div class="d-ventaja">${icono("camion")}<b>Envío gratis</b><small>Desde ${plata(50000)}</small></div>
        </div>
        <div class="d-vitrina"><p class="d-orden"><b>Todos los productos</b><span>Destacados ${icono("abajo")}</span></p>
        <div class="d-grilla">${Object.entries(PRODUCTOS).map(([k, p]) => `
          <div class="d-producto" data-p="${k}">${foto(k)}${p.antes ? "<em class='es'>Oferta</em>" : p.nuevo ? "<em>Nuevo</em>" : ""}<small>${p.tipo}</small><b>${p.nombre}</b><span>${plata(p.precio)}${p.antes ? ` <s>${plata(p.antes)}</s>` : ""}</span><u>+</u></div>`).join("")}</div></div>
      </div>
    </div>`;

  const ficha = () => `
    <div class="d-tienda">${cabeza(0)}
      <div class="d-ficha">${foto("lampara")}
        <div>
          <small>Iluminación</small><h4>Lámpara de mesa</h4><strong>${plata(48000)} <s>${plata(54500)}</s></strong>
          <p>Pantalla de lino y base de metal. Luz cálida para el escritorio o la mesa de luz.</p>
          <small>Color</small>
          <div class="d-opciones"><span class="es"><i style="background:var(--crema)"></i>Crema</span><span data-color><i style="background:var(--naranja)"></i>Ámbar</span><span><i style="background:var(--violeta)"></i>Uva</span></div>
          <div class="d-boton" data-agregar>Agregar al carrito</div>
          <ul class="d-datos"><li>${icono("camion")}<b>Envío a domicilio<small>Llega en 24 a 48 horas</small></b></li><li>${icono("local")}<b>Retiro en el local<small>Sin cargo</small></b></li></ul>
        </div>
      </div>
      <div class="d-cajon">
        <h4>Tu carrito</h4>
        <div class="d-envio"><span data-falta>Te faltan ${plata(2000)} para el envío gratis</span><i><i data-barra style="width:96%"></i></i></div>
        <div class="d-linea">${foto("lampara", "naranja")}<b>Lámpara de mesa<small>Ámbar · 1 unidad</small></b><span>${plata(48000)}</span></div>
        <div class="d-linea" data-sumado hidden>${foto("taza")}<b>Taza de cerámica<small>1 unidad</small></b><span>${plata(9500)}</span></div>
        <div class="d-sugerido" data-sugerido><small>Queda bien con</small><div class="d-linea">${foto("taza")}<b>Taza de cerámica<small>${plata(9500)}</small></b><em data-sumar>Sumar</em></div></div>
        <p class="d-total"><span>Subtotal</span><b data-subtotal>${plata(48000)}</b></p>
        <div class="d-boton" data-finalizar>Finalizar compra</div>
      </div>
      <div class="d-toast" data-toast></div>
    </div>`;

  const checkout = () => `
    <div class="d-tienda">${cabeza(2)}
      <div class="d-pago">
        <div>
          <h4>Tus datos</h4>
          <div class="d-campos"><p><small>Nombre</small><span data-nombre></span></p><p><small>Dirección</small><span data-direccion></span></p></div>
          <h4>Entrega</h4>
          <div class="d-radios"><p class="es"><i></i>${icono("camion")}<b>Envío a domicilio<small>Llega en 24 a 48 h</small></b><span>Gratis</span></p><p><i></i>${icono("local")}<b>Retiro en el local<small>Te avisamos</small></b><span>Gratis</span></p></div>
          <h4>Pago</h4>
          <div class="d-radios" data-medios><p class="es"><i></i>${icono("tarjeta")}<b>Tarjeta<small>Crédito o débito</small></b></p><p data-transferencia><i></i>${icono("banco")}<b>Transferencia<small>10 % de descuento</small></b></p></div>
        </div>
        <div class="d-resumen">
          <h4>Resumen</h4>
          <div class="d-linea">${foto("lampara", "naranja")}<b>Lámpara de mesa<small>Ámbar</small></b><span>${plata(48000)}</span></div><div class="d-linea">${foto("taza")}<b>Taza de cerámica<small>1 unidad</small></b><span>${plata(9500)}</span></div>
          <p><span>Envío</span><span>Gratis</span></p><p data-descuento hidden><span>Descuento</span><span>−${plata(DESCUENTO)}</span></p>
          <p class="d-total"><span>Total</span><b data-total>${plata(SUBTOTAL)}</b></p>
          <div class="d-boton" data-confirmar>Confirmar compra</div>
        </div>
      </div>
      <div class="d-gracias"><span>${icono("tilde")}</span><h4>¡Gracias por tu compra!</h4><p>Pedido 1048 · ${plata(TOTAL)}</p><small>Te avisamos cuando esté listo.</small></div>
    </div>`;

  /* ---------- El paso de un lado al otro ---------- */
  const cruce = () => `
    <div class="d-cruce d-puntos">
      <h4>Tu cliente ya compró. <span>Ahora lo ves vos.</span></h4>
      <div class="d-nodos">
        <div class="d-nodo"><b>${icono("bolsa")}Tienda</b><small>Compra confirmada</small></div>
        <i class="d-cable"><i></i></i>
        <div class="d-nodo" data-llega><b>${icono("pedidos")}Tu panel</b><small>Pedido 1048 recibido</small></div>
      </div>
    </div>`;

  /* ---------- Pantallas del administrador ---------- */
  const MENU = [["ventas", "Ventas"], ["pedidos", "Pedidos"], ["caja", "Productos"], ["persona", "Clientes"], ["etiqueta", "Ofertas"], ["camion", "Envíos"], ["ajustes", "Configuración"]];
  const panel = (activo, contenido) => `
    <div class="d-panel">
      <ul class="d-menu">${MENU.map(([i, n]) => `<li${n === activo ? ' class="es"' : ""}>${icono(i)}${n}${n === "Pedidos" && activo === n ? "<u>1</u>" : ""}</li>`).join("")}</ul>
      <div class="d-area">${contenido}<div class="d-toast" data-toast></div></div>
    </div>`;
  const chapa = e => `<em class="d-chapa" data-e="${e}">${e}</em>`;

  const pedidos = () => panel("Pedidos", `
    <div class="d-titulo"><h4>Pedidos</h4><small>1 para atender</small></div>
    <div class="d-cifras d-conteo"><p data-c="Nuevo"><small>Para atender</small><b>1</b></p><p data-c="Preparando"><small>En preparación</small><b>1</b></p><p data-c="Listo"><small>Listos</small><b>1</b></p></div>
    <div class="d-pestanas"><span class="es">Todos</span><span>Nuevos</span><span>Preparando</span><span>Listos</span></div>
    <div class="d-tabla d-tabla-pedidos">
      <p class="d-th"><span>Pedido</span><span>Detalle</span><span>Total</span><span>Estado</span></p>
      <p data-pedido><span>1048</span><b>${foto("lampara", "naranja")}<span>1 lámpara y 1 taza<small>Recién</small></span></b><span>${plata(TOTAL)}</span>${chapa("Nuevo")}</p>
      ${PEDIDOS.map(p => `<p><span>${p[0]}</span><b>${foto(p[5])}<span>${p[1]}<small>${p[4]}</small></span></b><span>${plata(p[2])}</span>${chapa(p[3])}</p>`).join("")}
    </div>`);

  const ETAPAS = ["Nuevo", "Confirmado", "Preparando", "Listo"];
  const nodo = (n, i, titulo, texto) => `<div class="d-nodo" data-nodo="${n}"><b>${icono(i)}${titulo}</b><small>${texto}</small></div>`;
  const detalle = () => panel("Pedidos", `
    <div class="d-detalle">
      <div>
        <div class="d-titulo"><h4>Pedido 1048</h4><span data-chapa>${chapa("Nuevo")}</span></div>
        <ol class="d-etapas">${ETAPAS.map((e, i) => `<li${i ? "" : ' class="es"'}><i>${icono("tilde")}</i>${e}</li>`).join("")}</ol>
        <div class="d-boton" data-avanzar>Confirmar pedido</div>
        <div class="d-bloque">
          <div class="d-linea">${foto("lampara", "naranja")}<b>Lámpara de mesa<small>Ámbar · 1 unidad</small></b><span>${plata(48000)}</span></div>
          <div class="d-linea">${foto("taza")}<b>Taza de cerámica<small>1 unidad</small></b><span>${plata(9500)}</span></div>
          <p class="d-total"><span>Total con descuento</span><b>${plata(TOTAL)}</b></p>
        </div>
        <div class="d-bloque d-pares"><p><small>Cliente</small>Lucía Gómez</p><p><small>Pago</small>Transferencia</p><p><small>Entrega</small>A domicilio</p></div>
      </div>
      <div class="d-lienzo d-puntos">
        ${nodo(0, "globo", "Tienda", "Compra recibida")}<i class="d-cable"><i></i></i>
        ${nodo(1, "caja", "Stock", "Se descuenta al confirmar")}<i class="d-cable"><i></i></i>
        ${nodo(2, "camion", "Preparación", "En espera")}<i class="d-cable"><i></i></i>
        ${nodo(3, "aviso", "Aviso al cliente", "En espera")}
      </div>
    </div>`);

  const productos = () => panel("Productos", `
    <div class="d-titulo"><h4>Productos</h4><small>8 publicados</small><div class="d-acciones"><span data-aumento>${icono("etiqueta")}Aumentar 10 %</span></div></div>
    <div class="d-tabla d-tabla-productos">
      <p class="d-th"><span></span><span>Producto</span><span>Precio</span><span>Stock</span><span>En la tienda</span></p>
      ${Object.entries(PRODUCTOS).map(([k, p]) => {
        const stock = p.stock - (k === "lampara" || k === "taza" ? 1 : 0);
        return `<p data-fila="${k}"><i class="d-caja" data-elegir="${k}">${icono("tilde")}</i><b>${foto(k)}<span>${p.nombre}<small>${p.tipo}</small></span></b><span data-precio="${k}">${plata(p.precio)}</span><span class="d-stock${stock < 5 ? " es" : ""}" data-stock="${k}"><u>${stock}</u><em data-reponer="${k}">+</em></span><i class="d-llave es" data-llave="${k}"></i></p>`;
      }).join("")}
    </div>`);

  const maximo = Math.max(...DIAS) * 1.12;
  const ventas = () => panel("Ventas", `
    <div class="d-titulo"><h4>Ventas</h4><small>Últimos 14 días</small></div>
    <div class="d-cifras">
      <p><small>Hoy</small><b data-hoy>${plata(HOY)}</b><em>4 pedidos</em></p>
      <p><small>14 días</small><b>${plata(DIAS.reduce((a, b) => a + b))}</b><em>${plata(DIAS.reduce((a, b) => a + b) / 14)} por día</em></p>
      <p><small>Promedio de hoy</small><b>${plata(HOY / 4)}</b><em>por pedido</em></p>
    </div>
    <div class="d-grafico">${DIAS.map((n, i) => `<i data-dia="${i}" style="--h:${(n / maximo * 100).toFixed(1)}%;--i:${i}"><span>${plata(n)}</span></i>`).join("")}</div>
    <div class="d-mas"><small>Más vendidos</small>
      ${[["taza", 34], ["cuaderno", 27], ["lampara", 15]].map(([k, u]) => `<p>${foto(k)}<span>${PRODUCTOS[k].nombre}</span><i><i style="width:${u / 34 * 100}%"></i></i><b>${u}</b></p>`).join("")}</div>`);

  /* ---------- Acciones ---------- */
  const escena = $(".d-escena"), cursor = $(".d-cursor"), miga = $("[data-miga]");
  const texto = (s, t) => { const e = $(s); if (e) e.textContent = t; };
  const elegir = s => { const e = $(s); if (!e) return; [...e.parentElement.children].forEach(h => h.classList.toggle("es", h === e)); };

  const ver = (lado, donde, pantalla) => () => {
    demo.dataset.lado = lado;
    miga.textContent = donde;
    escena.innerHTML = pantalla();
    if (!quieto.matches) escena.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "ease-out" });
  };

  /* El recuadro crece al bajar: las medidas en pantalla se dividen por esa escala */
  const ir = s => () => {
    const destino = $(s);
    if (!destino) return;
    const base = demo.getBoundingClientRect(), r = destino.getBoundingClientRect();
    const escala = base.width / demo.offsetWidth || 1;
    cursor.style.transform = `translate(${(r.left - base.left + r.width * .6) / escala}px, ${(r.top - base.top + r.height * .6) / escala}px)`;
  };
  const tocar = (s, accion) => () => {
    const boton = $(s);
    if (boton && !quieto.matches) {
      boton.animate([{ transform: "none" }, { transform: "scale(.95)" }, { transform: "none" }], { duration: 240, easing: "ease-out" });
      cursor.firstElementChild.animate([{ transform: "scale(.3)", opacity: .5 }, { transform: "scale(1)", opacity: 0 }], { duration: 460, easing: "ease-out" });
    }
    accion();
  };
  const avisar = t => { const e = $("[data-toast]"); if (e) { e.innerHTML = icono("tilde") + t; e.classList.add("es"); } };
  const callar = () => { const e = $("[data-toast]"); if (e) e.classList.remove("es"); };
  const escribir = (s, t, desde) => [...t].map((_, i) => [desde + i * .1, () => texto(s, t.slice(0, i + 1))]);

  const etapa = (n, boton, nodoTexto, aviso) => () => {
    $$(".d-etapas li").forEach((li, i) => { li.classList.toggle("ya", i < n || n === 3); li.classList.toggle("es", i === n && n < 3); });
    $(".d-menu u").hidden = true;
    $("[data-chapa]").innerHTML = chapa(ETAPAS[n]);
    $("[data-avanzar]").textContent = boton;
    $("[data-avanzar]").classList.toggle("hecho", n === 3);
    $(`[data-nodo="${n}"]`).classList.add("es");
    $(`[data-nodo="${n}"] small`).textContent = nodoTexto;
    $$(".d-lienzo .d-cable")[n - 1].classList.add("es");
    if (n === 3) $('[data-nodo="2"] small').textContent = "Terminada";
    avisar(aviso);
  };

  /* ---------- Capítulos ---------- */
  const CAPITULOS = {
    elegir: { relato: "Tu cliente elige", dura: 15.2, momentos: [
      [0, ver("cliente", "Tienda", catalogo)],
      [1.1, ir('[data-p="lampara"] .d-foto')],
      [2.2, tocar('[data-p="lampara"]', ver("cliente", "Lámpara de mesa", ficha))],
      [3.2, ir("[data-color]")],
      [4.2, tocar("[data-color]", () => { elegir("[data-color]"); $(".d-ficha .d-foto").style.color = "var(--naranja)"; })],
      [5, ir("[data-agregar]")],
      [6, tocar("[data-agregar]", () => { texto("[data-cuenta]", 1); avisar("Agregado al carrito"); })],
      [7.2, ir(".d-carrito")],
      [8.2, tocar(".d-carrito", () => { callar(); $(".d-cajon").classList.add("es"); })],
      [9.5, ir("[data-sumar]")],
      [10.5, tocar("[data-sumar]", () => {
        $("[data-sumado]").hidden = false;
        $("[data-sugerido]").hidden = true;
        $("[data-barra]").style.width = "100%";
        $(".d-envio").classList.add("es");
        texto("[data-falta]", "Tenés envío gratis");
        texto("[data-subtotal]", plata(SUBTOTAL));
        texto("[data-cuenta]", 2);
      })],
      [12.4, ir("[data-finalizar]")],
      [14.6, tocar("[data-finalizar]", () => {})]
    ] },
    comprar: { relato: "Tu cliente paga", dura: 12.4, momentos: [
      [0, ver("cliente", "Finalizar compra", checkout)],
      [.5, ir("[data-nombre]")],
      ...escribir("[data-nombre]", "Lucía Gómez", 1.3),
      [2.9, ir("[data-direccion]")],
      ...escribir("[data-direccion]", "Belgrano 450", 3.8),
      [5.8, ir("[data-transferencia]")],
      [6.8, tocar("[data-transferencia]", () => { elegir("[data-transferencia]"); $("[data-descuento]").hidden = false; texto("[data-total]", plata(TOTAL)); })],
      [8, ir("[data-confirmar]")],
      [9.2, tocar("[data-confirmar]", () => $(".d-gracias").classList.add("es"))]
    ] },
    pedidos: { relato: "Vos preparás el pedido", dura: 21.5, momentos: [
      [0, ver("cruce", "Pedido 1048", cruce)],
      [1, () => { $(".d-cruce .d-cable").classList.add("es"); }],
      [1.9, () => $("[data-llega]").classList.add("es")],
      [4.2, ver("admin", "Pedidos", pedidos)],
      [5.2, ir("[data-pedido] b")],
      [6.4, tocar("[data-pedido]", () => { ver("admin", "Pedido 1048", detalle)(); $('[data-nodo="0"]').classList.add("es"); })],
      [7.6, ir("[data-avanzar]")],
      [8.8, tocar("[data-avanzar]", etapa(1, "Empezar a preparar", "Lámpara 5 · Taza 23", "Pedido confirmado y stock descontado"))],
      [11.8, tocar("[data-avanzar]", etapa(2, "Marcar como listo", "En curso", "Pedido en preparación"))],
      [14.8, tocar("[data-avanzar]", etapa(3, "Pedido listo", "«Tu pedido está listo»", "Le avisamos al cliente"))],
      [18.4, callar]
    ] },
    productos: { relato: "Vos cambiás precios y stock", dura: 13.4, momentos: [
      [0, ver("admin", "Productos", productos)],
      [.9, ir('[data-elegir="taza"]')],
      [1.8, tocar('[data-elegir="taza"]', () => { $('[data-elegir="taza"]').classList.add("es"); $("[data-aumento]").classList.add("es"); })],
      [2.3, ir('[data-elegir="florero"]')],
      [3.2, tocar('[data-elegir="florero"]', () => $('[data-elegir="florero"]').classList.add("es"))],
      [3.9, ir("[data-aumento]")],
      [5, tocar("[data-aumento]", () => {
        for (const p of ["taza", "florero"]) { texto(`[data-precio="${p}"]`, plata(PRODUCTOS[p].precio * 1.1)); $(`[data-precio="${p}"]`).classList.add("es"); }
        avisar("2 precios actualizados en la tienda");
      })],
      [6.9, ir('[data-reponer="florero"]')],
      [7.9, tocar('[data-reponer="florero"]', () => { texto('[data-stock="florero"] u', 13); $('[data-stock="florero"]').classList.remove("es"); avisar("Florero: sumaste 10 unidades"); })],
      [9.6, ir('[data-llave="cuaderno"]')],
      [10.6, tocar('[data-llave="cuaderno"]', () => { $('[data-llave="cuaderno"]').classList.remove("es"); avisar("Cuaderno: oculto en la tienda"); })]
    ] },
    ventas: { relato: "Vos ves cuánto vendiste", dura: 10.5, momentos: [
      [0, ver("admin", "Ventas", ventas)],
      [1.8, ir('[data-dia="10"]')],
      [2.8, () => elegir('[data-dia="10"]')],
      [5, ir('[data-dia="13"]')],
      [6, () => elegir('[data-dia="13"]')]
    ] }
  };
  const ORDEN = Object.keys(CAPITULOS);
  const pasos = $$("[data-ir]");

  let capitulo, reloj = 0, proximo = 0, visible = false;

  const empezar = cual => {
    capitulo = cual;
    texto("[data-relato]", CAPITULOS[cual].relato);
    reloj = proximo = 0;
    pasos.forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.ir === cual));
      b.style.setProperty("--avance", 0);
    });
    /* Con menos movimiento se ve directamente cómo termina cada capítulo */
    if (quieto.matches) CAPITULOS[cual].momentos.forEach(m => m[1]());
    else cumplir();
  };
  const cumplir = () => {
    const { momentos } = CAPITULOS[capitulo];
    while (proximo < momentos.length && reloj >= momentos[proximo][0]) momentos[proximo++][1]();
  };

  const PASO = 100;
  let latido = 0;
  const avanzar = () => {
    reloj += PASO / 1000;
    const { dura } = CAPITULOS[capitulo];
    if (reloj >= dura) { empezar(ORDEN[(ORDEN.indexOf(capitulo) + 1) % ORDEN.length]); return; }
    $(`[data-ir="${capitulo}"]`).style.setProperty("--avance", (reloj / dura).toFixed(3));
    cumplir();
  };
  const sincronizar = () => {
    clearInterval(latido);
    if (visible && !quieto.matches && !document.hidden) latido = setInterval(avanzar, PASO);
  };

  pasos.forEach(b => b.addEventListener("click", () => empezar(b.dataset.ir)));
  document.addEventListener("visibilitychange", sincronizar);
  quieto.addEventListener("change", () => { empezar(capitulo); sincronizar(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sincronizar(); }, { threshold: .45 }).observe($(".d-ventana"));

  empezar(ORDEN[0]);
  sincronizar();
})();
