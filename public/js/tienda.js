/* INNA · recuadro de Inicio: una tienda de muestra, primero como cliente y después como administrador
   Un cursor recorre la web y compra; el pedido cruza al panel y ahí se prepara, se cambian precios y se ven las ventas.
   Productos, precios y pedidos son inventados. No se guarda ni se envía nada.

   Cada capítulo dibuja su primera pantalla y sigue una lista de momentos (segundos, acción). Un reloj propio
   los va cumpliendo: arranca al cargar la página y se detiene cuando el recuadro quedó arriba, con la pestaña oculta y con menos movimiento. */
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
    manta: { nombre: "Manta tejida", tipo: "Textiles", precio: 36000, nuevo: true, stock: 12 },
    banqueta: { nombre: "Banqueta", tipo: "Muebles", precio: 64000, stock: 8 },
    reloj: { nombre: "Reloj de pared", tipo: "Deco", precio: 27500, antes: 32500, stock: 9 },
    cuaderno: { nombre: "Cuaderno", tipo: "Papelería", precio: 7200, stock: 40 },
    jarra: { nombre: "Jarra", tipo: "Cocina", precio: 18900, stock: 15 },
    colgante: { nombre: "Lámpara colgante", tipo: "Iluminación", precio: 59000, nuevo: true, stock: 7 },
    pie: { nombre: "Lámpara de pie", tipo: "Iluminación", precio: 86000, stock: 4 },
    vela: { nombre: "Vela aromática", tipo: "Iluminación", precio: 8400, stock: 30 },
    aplique: { nombre: "Aplique de pared", tipo: "Iluminación", precio: 32000, stock: 11 },
    farol: { nombre: "Farol", tipo: "Iluminación", precio: 26500, nuevo: true, stock: 9 },
    espejo: { nombre: "Espejo redondo", tipo: "Deco", precio: 42000, stock: 6 },
    almohadon: { nombre: "Almohadón", tipo: "Textiles", precio: 14800, stock: 18 },
    bowl: { nombre: "Bowl", tipo: "Cocina", precio: 11200, stock: 22 }
  };
  const VENDIDOS = ["lampara", "taza", "manta", "reloj", "florero", "banqueta", "jarra", "cuaderno"];
  const LUCES = ["lampara", "colgante", "pie", "aplique", "vela", "farol"];
  const EN_PANEL = ["lampara", "taza", "florero", "manta", "banqueta", "reloj", "cuaderno", "jarra"];
  const COMPRA = { lampara: 1, taza: 1 };
  const SUBTOTAL = PRODUCTOS.lampara.precio + PRODUCTOS.taza.precio;
  const DESCUENTO = SUBTOTAL * .1;
  const TOTAL = SUBTOTAL - DESCUENTO;
  const PEDIDOS = [
    [1048, "Lucía Gómez", "1 lámpara y 1 taza", TOTAL, "Sin confirmar", "Recién"],
    [1047, "Martín Ruiz", "2 tazas de cerámica", 19000, "Preparando", "Hace 2 h"],
    [1046, "Carla Sosa", "1 manta tejida", 36000, "Listo", "Hace 4 h"],
    [1045, "Julián Paz", "1 florero", 21000, "Entregado", "Hace 6 h"],
    [1044, "Ana Ferro", "1 banqueta", 64000, "Entregado", "Ayer"],
    [1043, "Pablo Luna", "2 cuadernos y 1 jarra", 33300, "Entregado", "Ayer"]
  ];
  const HOY = PEDIDOS.slice(0, 4).reduce((suma, p) => suma + p[3], 0);
  const DIAS = [62, 88, 71, 104, 93, 118, 57, 76, 99, 84, 121, 109, 96].map(n => n * 1000).concat(HOY);

  /* ---------- Dibujos ---------- */
  const TRAZOS = {
    lupa: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
    bolsa: "M5 8h14l-1 12H6zM9 8V7a3 3 0 0 1 6 0v1",
    pedidos: "M4 13l3-8h10l3 8v6H4zM4 13h5l1 3h4l1-3h5",
    caja: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
    ventas: "M5 20v-7M12 20V5M19 20v-10",
    persona: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1-4 4-6 8-6s7 2 8 6",
    etiqueta: "M4 4h8l8 8-8 8-8-8zM8.5 8.5h.01",
    ajustes: "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4",
    camion: "M3 6h11v10H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    bajar: "M12 4v11M7 10l5 5 5-5M5 20h14",
    corazon: "M12 20c-5-3.5-8-6.5-8-10.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.5c0 4-3 7-8 10.5z",
    local: "M4 10l1.5-5h13L20 10M4 10v10h16V10M4 10h16M10 20v-5h4v5",
    abajo: "M7 10l5 5 5-5",
    candado: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
    cerrar: "M6 6l12 12M18 6L6 18",
    vuelta: "M4 9h11a5 5 0 0 1 0 10H8M8 5L4 9l4 4",
    tilde: "M5 12.5l4.5 4.5L19 7.5"
  };
  const icono = n => `<svg class="d-ico" viewBox="0 0 24 24"><path d="${TRAZOS[n]}"/></svg>`;
  /* Dibujos en tres tonos: ámbar apagado, arena y gris */
  const DIBUJOS = {
    lampara: '<g class="d-soporte"><path d="M58 40h4v32h-4z"/><path d="M44 72h32a3 3 0 0 1 3 3v1H41v-1a3 3 0 0 1 3-3z"/></g><path d="M46 14h28l11 28H35z" fill="#bb9a6c"/><path d="M60 14h14l11 28H60z" fill="#a58557"/>',
    taza: '<path d="M78 34h7a11 11 0 0 1 0 22h-7" fill="none" stroke="#93897b" stroke-width="6"/><path d="M38 24h42v34a12 12 0 0 1-12 12H50a12 12 0 0 1-12-12z" fill="#b3a897"/><path d="M62 24h18v34a12 12 0 0 1-12 12h-6z" fill="#9f9484"/><path d="M38 24h42v6H38z" fill="#c4baaa"/>',
    florero: '<path d="M60 34c-2-10-8-17-15-20M60 34c0-12 2-18 6-26M60 34c3-9 9-13 17-15" fill="none" stroke="#7f8390" stroke-width="2.5"/><path d="M52 32h16l-2 8c10 5 13 13 11 22-1 7-5 12-9 14H52c-4-2-8-7-9-14-2-9 1-17 11-22z" fill="#bb9a6c"/><path d="M60 32h8l-2 8c10 5 13 13 11 22-1 7-5 12-9 14h-8z" fill="#a58557"/>',
    manta: '<rect x="27" y="56" width="66" height="18" rx="9" fill="#7f8390"/><rect x="29" y="38" width="62" height="18" rx="9" fill="#9599a6"/><rect x="31" y="20" width="58" height="18" rx="9" fill="#adb0bb"/><path d="M76 20v54M81 20v54" stroke="#6d707c" stroke-width="2"/>',
    banqueta: '<path d="M44 32l-8 46M76 32l8 46M41 58h38" fill="none" stroke="#8f7650" stroke-width="5" stroke-linecap="round"/><rect x="32" y="22" width="56" height="12" rx="6" fill="#bb9a6c"/>',
    cuaderno: '<rect x="38" y="12" width="46" height="64" rx="4" fill="#8b8f9c"/><path d="M42 12h6v64h-6a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="#6d707c"/><rect x="56" y="24" width="20" height="12" rx="2" fill="#d9dbe1"/>',
    reloj: '<circle cx="60" cy="45" r="31" fill="#a69b8a"/><circle cx="60" cy="45" r="25" fill="#d8d1c4"/><path d="M60 45V29M60 45l11 7" stroke="#3b3e49" stroke-width="3.5" stroke-linecap="round"/><path d="M60 22v3M60 65v3M37 45h3M80 45h3" stroke="#93897b" stroke-width="2"/>',
    jarra: '<path d="M76 32c16-2 16 28-2 28" fill="none" stroke="#8b8f9c" stroke-width="5"/><path d="M42 16h34l-3 14c5 8 6 18 5 28-1 10-6 16-9 18H49c-4-2-8-8-9-18-1-10 1-20 6-28z" fill="#adb0bb"/><path d="M60 16h16l-3 14c5 8 6 18 5 28-1 10-6 16-9 18h-9z" fill="#9599a6"/>',
    colgante: '<path d="M60 0v26" stroke="#8b8d96" stroke-width="2.5"/><path d="M54 24h12v8H54z" fill="#666a77"/><path d="M28 62a32 32 0 0 1 64 0z" fill="#bb9a6c"/><path d="M60 30a32 32 0 0 1 32 32H60z" fill="#a58557"/><path d="M50 62h20a10 10 0 0 1-20 0z" fill="#d9c9a8"/>',
    pie: '<path d="M58.5 34h3v44h-3z" fill="#8b8d96"/><path d="M46 78h28v4H46z" fill="#666a77"/><path d="M46 8h28l7 26H39z" fill="#c4baaa"/><path d="M60 8h14l7 26H60z" fill="#aea392"/>',
    vela: '<path d="M60 14c6 7 6 13 0 17-6-4-6-10 0-17z" fill="#cdaa78"/><path d="M59 30h2v8h-2z" fill="#666a77"/><rect x="40" y="38" width="40" height="38" rx="5" fill="#adb0bb"/><path d="M60 38h15a5 5 0 0 1 5 5v28a5 5 0 0 1-5 5H60z" fill="#9599a6"/><rect x="47" y="50" width="26" height="14" rx="2" fill="#d9dbe1"/>',
    aplique: '<path d="M32 24h7v42h-7z" fill="#666a77"/><path d="M39 43h19v5H39z" fill="#8b8d96"/><path d="M52 20h28l8 26H44z" fill="#b3a897"/><path d="M66 20h14l8 26H66z" fill="#9f9484"/><path d="M58 46h16a8 8 0 0 1-16 0z" fill="#d9c9a8"/>',
    farol: '<path d="M48 22c0-18 24-18 24 0" fill="none" stroke="#8b8d96" stroke-width="3"/><path d="M42 22h36l4 8H38z" fill="#7d6c50"/><path d="M42 30h36v38H42z" fill="#3a3f4c"/><path d="M53 48h14v20H53z" fill="#d8d1c4"/><path d="M60 35c4 5 4 9 0 12-4-3-4-7 0-12z" fill="#cdaa78"/><path d="M42 30v38M78 30v38M60 30v3" stroke="#7d6c50" stroke-width="3"/><path d="M38 68h44v7H38z" fill="#7d6c50"/>',
    espejo: '<circle cx="60" cy="45" r="33" fill="#a58557"/><circle cx="60" cy="45" r="28" fill="#9599a6"/><path d="M44 58l27-31M55 66l24-28" stroke="#bfc2cc" stroke-width="5" stroke-linecap="round"/>',
    almohadon: '<path d="M32 20c18 5 38 5 56 0-4 17-4 33 0 50-18-5-38-5-56 0 4-17 4-33 0-50z" fill="#9599a6"/><path d="M60 24c10 0 19-1 28-4-4 17-4 33 0 50-9-3-18-4-28-4z" fill="#7f8390"/><path d="M46 24v42M74 24v42" stroke="#adb0bb" stroke-width="2"/>',
    bowl: '<path d="M26 38h68c0 20-12 34-26 34H52C38 72 26 58 26 38z" fill="#bb9a6c"/><path d="M60 38h34c0 20-12 34-26 34h-8z" fill="#a58557"/><ellipse cx="60" cy="38" rx="34" ry="6" fill="#ccb288"/>'
  };
  const dibujo = p => `<svg viewBox="0 0 120 90">${DIBUJOS[p]}</svg>`;
  const foto = p => `<span class="d-foto">${dibujo(p)}</span>`;

  /* ---------- La web, como la ve el cliente ---------- */
  const CATEGORIAS = ["Todo", "Iluminación", "Cocina", "Deco", "Textiles", "Muebles", "Papelería", "Ofertas"];
  const web = (cuenta, categoria, contenido) => `
    <div class="d-tienda">
      <p class="d-anuncio"><span>Envío gratis desde ${plata(50000)}</span><span>10 % con transferencia</span><span>Cambios sin cargo</span></p>
      <div class="d-cabeza"><b class="d-marca"><i></i>tu negocio</b><span class="d-buscar">${icono("lupa")}Buscar<span class="d-amplio">productos</span></span>
        <span class="d-contacto">Contacto</span>${icono("corazon")}<span class="d-carrito">${icono("bolsa")}<u data-cuenta>${cuenta}</u></span></div>
      <ul class="d-nav">${CATEGORIAS.map(c => `<li data-cat="${c}"${c === categoria ? ' class="es"' : ""}>${c}</li>`).join("")}</ul>
      <div class="d-hoja"><div class="d-pagina">${contenido}</div></div>
    </div>`;
  const tarjeta = k => {
    const p = PRODUCTOS[k];
    const cinta = p.antes ? `${Math.round((1 - p.precio / p.antes) * 100)} % OFF` : p.nuevo ? "Nuevo" : "";
    return `<div class="d-producto" data-p="${k}">${foto(k)}${cinta ? `<em class="d-cinta">${cinta}</em>` : ""}<small>${p.tipo}</small><b>${p.nombre}</b><p><strong>${plata(p.precio)}</strong>${p.antes ? `<s>${plata(p.antes)}</s>` : ""}</p></div>`;
  };
  const cierre = `
    <div class="d-pie"><div><b class="d-marca"><i></i>tu negocio</b><small>Cosas lindas para todos los días.</small></div>
      <div><b>Comprar</b><small>Novedades</small><small>Ofertas</small></div><div><b>Ayuda</b><small>Envíos y retiro</small><small>Cambios</small></div><div><b>Contacto</b><small>Teléfono</small><small>Dirección</small></div></div>`;

  const portada = () => web(0, "Todo", `
    <div class="d-banner"><div><small>Nueva colección</small><h4>Luz cálida para volver a casa</h4><p>Lámparas y objetos hechos en tandas chicas.</p><span class="d-boton">Ver la colección</span></div>
      <div class="d-destacado">${dibujo("lampara")}<em>12 % OFF<b>${plata(48000)}</b></em></div><u><i></i><i></i><i></i></u></div>
    <ul class="d-ventajas"><li>${icono("camion")}Envíos en 24 a 48 h</li><li>${icono("vuelta")}Cambios sin cargo</li><li>${icono("candado")}Pago seguro</li><li>${icono("local")}Retiro en el local</li></ul>
    <div class="d-seccion" data-vendidos><h4>Más vendidos</h4><span>Ver todo</span></div>
    <div class="d-grilla">${VENDIDOS.map(tarjeta).join("")}</div>${cierre}`);

  const casilla = (t, n, es) => `<li${es ? ' class="es"' : ""}><i>${icono("tilde")}</i>${t}<small>${n}</small></li>`;
  const categoria = () => web(0, "Iluminación", `
    <p class="d-ruta">Inicio <i>/</i> Iluminación</p>
    <div class="d-listado">
      <div class="d-filtros"><b>Tipo</b><ul>${casilla("De mesa", 1)}${casilla("De pie", 1)}${casilla("Colgantes", 1)}${casilla("De pared", 1)}${casilla("Velas y faroles", 2)}</ul><b>Precio</b><div class="d-rango"><i></i></div><p><small>${plata(8000)}</small><small>${plata(90000)}</small></p><ul>${casilla("Con stock", 6, true)}${casilla("En oferta", 1)}</ul></div>
      <div><div class="d-seccion"><h4>Iluminación</h4><small>6 productos</small><span>Destacados ${icono("abajo")}</span></div>
        <div class="d-grilla">${LUCES.map(tarjeta).join("")}</div></div>
    </div>${cierre}`);

  const ficha = () => web(0, "Iluminación", `
    <p class="d-ruta">Inicio <i>/</i> Iluminación <i>/</i> Lámpara de mesa</p>
    <div class="d-ficha">
      <div class="d-galeria">${foto("lampara")}<div><span class="d-foto es">${dibujo("lampara")}</span><span class="d-foto d-cerca">${dibujo("lampara")}</span><span class="d-foto d-base">${dibujo("lampara")}</span></div></div>
      <div>
        <em class="d-cinta">12 % OFF</em><h4>Lámpara de mesa</h4>
        <p class="d-precio"><strong>${plata(48000)}</strong><s>${plata(54500)}</s></p>
        <p class="d-nota"><b>${plata(43200)}</b> pagando con transferencia</p>
        <p class="d-texto">Pantalla de lino y base de metal. Da una luz cálida, ideal para el escritorio o la mesa de luz.</p>
        <small>Color de la base</small>
        <div class="d-opciones"><span class="es"><i style="background:#c9ad84"></i>Arena</span><span data-color><i style="background:#8b8d96"></i>Gris</span><span><i style="background:#7f9a8b"></i>Verde</span></div>
        <div class="d-agregar"><span class="d-suma">−<u>1</u>+</span><div class="d-boton" data-agregar>Agregar al carrito</div></div>
        <ul class="d-datos"><li>${icono("camion")}Envío gratis desde ${plata(50000)}</li><li>${icono("bolsa")}Retiro sin cargo en el local</li><li>${icono("vuelta")}Cambios sin cargo</li></ul>
      </div>
    </div>
    <div class="d-seccion"><h4>También te puede gustar</h4></div><div class="d-grilla">${["colgante", "vela", "florero", "espejo"].map(tarjeta).join("")}</div>`)
    .replace(/<\/div>\s*$/, `
      <div class="d-cajon">
        <div class="d-seccion"><h4>Tu carrito</h4>${icono("cerrar")}</div>
        <div class="d-envio"><span data-falta>Te faltan ${plata(2000)} para el envío gratis</span><i><i data-barra style="width:96%"></i></i></div>
        <div class="d-linea">${foto("lampara")}<b>Lámpara de mesa<small>Gris · 1 unidad</small></b><span>${plata(48000)}</span></div>
        <div class="d-linea" data-sumado hidden>${foto("taza")}<b>Taza de cerámica<small>1 unidad</small></b><span>${plata(9500)}</span></div>
        <div class="d-sugerido" data-sugerido><small>Queda bien con</small><div class="d-linea">${foto("taza")}<b>Taza de cerámica<small>${plata(9500)}</small></b><em data-sumar>Sumar</em></div></div>
        <p class="d-total"><span>Subtotal</span><b data-subtotal>${plata(48000)}</b></p>
        <div class="d-boton" data-finalizar>Finalizar compra</div>
      </div>
      <div class="d-toast" data-toast></div></div>`);

  const checkout = () => `
    <div class="d-tienda">
      <div class="d-cabeza"><b class="d-marca"><i></i>tu negocio</b><ol class="d-hitos"><li>Carrito</li><li class="es">Datos y pago</li><li>Listo</li></ol><span class="d-seguro">${icono("candado")}Compra segura</span></div>
      <div class="d-pago">
        <div>
          <h4>Tus datos</h4>
          <div class="d-campos"><p><small>Nombre y apellido</small><span data-nombre></span></p><p><small>Dirección</small><span data-direccion></span></p></div>
          <h4>Entrega</h4>
          <div class="d-radios"><p class="es"><i></i><b>Envío a domicilio<small>Llega en 24 a 48 h</small></b><span>Gratis</span></p><p><i></i><b>Retiro en el local<small>Te avisamos</small></b><span>Gratis</span></p></div>
          <h4>Pago</h4>
          <div class="d-radios"><p class="es"><i></i><b>Tarjeta<small>Crédito o débito</small></b></p><p data-transferencia><i></i><b>Transferencia<small>10 % de descuento</small></b></p></div>
        </div>
        <div class="d-resumen">
          <h4>Resumen</h4>
          <div class="d-linea">${foto("lampara")}<b>Lámpara de mesa<small>Gris · 1 unidad</small></b><span>${plata(48000)}</span></div>
          <div class="d-linea">${foto("taza")}<b>Taza de cerámica<small>1 unidad</small></b><span>${plata(9500)}</span></div>
          <p><span>Subtotal</span><span>${plata(SUBTOTAL)}</span></p><p><span>Envío</span><span>Gratis</span></p>
          <p data-descuento hidden><span>Descuento</span><span>−${plata(DESCUENTO)}</span></p>
          <p class="d-total"><span>Total</span><b data-total>${plata(SUBTOTAL)}</b></p>
          <div class="d-boton" data-confirmar>Confirmar compra</div>
        </div>
      </div>
      <div class="d-gracias"><span>${icono("tilde")}</span><h4>¡Gracias por tu compra!</h4><p>Pedido 1048 · ${plata(TOTAL)}</p><small>Te avisamos cuando salga.</small></div>
    </div>`;

  /* El paso de un lado al otro */
  const cruce = () => `
    <div class="d-cruce">
      <h4>Tu cliente ya compró. <span>Ahora lo ves vos.</span></h4>
      <div class="d-nodos">
        <div class="d-nodo es"><b>${icono("bolsa")}Tienda</b><small>Compra confirmada</small></div>
        <i class="d-cable"><i></i></i>
        <div class="d-nodo" data-llega><b>${icono("pedidos")}Tu panel</b><small>Pedido 1048 recibido</small></div>
      </div>
    </div>`;

  /* Vos */
  /* En el celular las secciones van arriba; en pantallas grandes, en el riel, y arriba queda el título */
  const encabezado = (titulo, detalle, boton = "") => `<div><p class="d-pestanas">${["Pedidos", "Productos", "Ventas", "Clientes", "Ofertas"].map(p => `<span${p === titulo ? ' class="es"' : ""}>${p}</span>`).join("")}</p>
    <div class="d-encabezado"><h4>${titulo}<small>${detalle}</small></h4>${boton}</div></div>`;
  const sub = lista => `<p class="d-sub">${lista.map((p, i) => `<span${i ? "" : ' class="es"'}>${p}</span>`).join("")}</p>`;
  const filtros = lista => `<p class="d-filtro">${lista.map(([t, n], i) => `<span${i ? "" : ' class="es"'}>${t}<u data-cantidad="${t}">${n}</u></span>`).join("")}</p>`;
  const chapa = e => `<em class="d-chapa" data-e="${e}">${e}</em>`;
  const aviso = '<div class="d-toast" data-toast></div>';

  /* Los pedidos: la lista y, al tocar uno, su recorrido */
  const pedidos = (estado = "Sin confirmar") => () => {
    const lista = PEDIDOS.map((p, i) => i ? p : [...p.slice(0, 4), estado, p[5]]);
    const hay = e => lista.filter(p => p[4] === e).length;
    const atender = lista.length - hay("Entregado");
    return `${encabezado("Pedidos", `${atender} para atender · ${hay("Sin confirmar")} sin confirmar`, `<span class="d-suave">Últimos 30 días${icono("abajo")}</span>`)}
    <div class="d-area">${filtros([["Todos", lista.length], ["Sin confirmar", hay("Sin confirmar")], ["Confirmados", hay("Confirmado")], ["Preparando", hay("Preparando")], ["Listos", hay("Listo")], ["Entregados", hay("Entregado")]])}
      <div class="d-herramienta"><span class="d-buscar">${icono("lupa")}Buscar por número o cliente</span></div>
      <div class="d-caja-datos d-tabla d-tabla-pedidos">
        <p class="d-th"><span>Pedido</span><span>Cliente</span><span>Productos</span><span>Fecha</span><span>Total</span><span>Estado</span></p>
        ${lista.map((p, i) => `<p${i ? "" : ` data-pedido class="${estado === "Entregado" ? "ya" : "es"}"`}><b>${p[0]}</b><span>${p[1]}</span><small>${p[2]}</small><small>${p[5]}</small><span>${plata(p[3])}</span>${chapa(p[4])}</p>`).join("")}
      </div>
    </div>`;
  };

  /* Cada estado, qué botón sigue y qué se resuelve solo */
  const ESTADOS = [
    ["Confirmado", "tilde", "Empezar a preparar", "Stock descontado", "Quedan 5 lámparas y 23 tazas"],
    ["Preparando", "caja", "Marcar como listo", "Etiqueta de envío creada", "Belgrano 450"],
    ["Listo", "bolsa", "Marcar como entregado", "Retiro del correo pedido", "Pasa hoy a la tarde"],
    ["Entregado", "camion", "Pedido entregado", "Sumado a las ventas de hoy", plata(TOTAL)]
  ];
  const detalle = () => `${encabezado("Pedido 1048", "Lucía Gómez · recién", `<span data-chapa>${chapa("Sin confirmar")}</span>`)}
    <div class="d-area d-pedido">
      <ol class="d-recorrido">${ESTADOS.map(([e, i], n) => `<li data-estado="${n}"><i>${icono(i)}</i><b>${e}</b></li>`).join("")}</ol>
      <div class="d-dos">
        <div class="d-caja-datos">
          <h4>Pedido</h4>
          <div class="d-linea">${foto("lampara")}<b>Lámpara de mesa<small>Gris · 1 unidad</small></b><span>${plata(48000)}</span></div>
          <div class="d-linea">${foto("taza")}<b>Taza de cerámica<small>1 unidad</small></b><span>${plata(9500)}</span></div>
          <p class="d-fila"><small>Descuento por transferencia</small><small>−${plata(DESCUENTO)}</small></p>
          <p class="d-total"><span>Total</span><b>${plata(TOTAL)}</b></p>
          <div class="d-boton" data-avanzar>Confirmar pedido</div>
        </div>
        <div class="d-caja-datos">
          <h4>Se hace solo</h4>
          <ul class="d-solo"><li class="es"><i>${icono("tilde")}</i><b>Pago recibido<small>Transferencia</small></b></li>${ESTADOS.map((e, n) => `<li data-solo="${n}"><i>${icono("tilde")}</i><b>${e[3]}<small>${e[4]}</small></b></li>`).join("")}</ul>
        </div>
      </div>
    </div>`;

  const productos = () => `${encabezado("Productos", `${Object.keys(PRODUCTOS).length} productos · todos en la tienda`, '<span class="d-suave">Nuevo producto</span>')}
    <div class="d-area">${filtros([["Todos", 16], ["Poco stock", 2], ["En oferta", 2], ["Ocultos", 0]])}
      <div class="d-herramienta"><span class="d-buscar">${icono("lupa")}Buscar por nombre</span><span data-aumento>Aumentar 10 %</span></div>
      <div class="d-caja-datos d-tabla">
        ${EN_PANEL.map(k => {
          const p = PRODUCTOS[k], stock = p.stock - (COMPRA[k] || 0);
          return `<p><i class="d-caja" data-elegir="${k}">${icono("tilde")}</i><b>${foto(k)}${p.nombre}</b><small>${p.tipo}</small><span data-precio="${k}">${plata(p.precio)}</span><span class="d-stock${stock < 5 ? " es" : ""}" data-stock="${k}"><u>${stock}</u><em data-reponer="${k}">+</em></span><span data-visible="${k}">${chapa("En tienda")}</span><i class="d-llave es" data-llave="${k}"></i></p>`;
        }).join("")}
      </div>${aviso}
    </div>`;

  /* Gráfico: 14 días sobre un alto de 150 mil */
  const TOPE = 150000, x = i => (i / (DIAS.length - 1) * 100).toFixed(2), y = n => (100 - n / TOPE * 100).toFixed(2);
  const linea = DIAS.map((n, i) => `${x(i)} ${y(n)}`).join("L");
  const total = DIAS.reduce((a, b) => a + b);
  const ventas = () => `${encabezado("Ventas", "Cómo viene tu negocio")}
    <div class="d-area">${sub(["Resumen", "Por producto", "Por mes"])}
      <div class="d-cifras">
        <p><small>Hoy</small><b>${plata(HOY)}</b><em>4 pedidos</em></p>
        <p><small>Últimos 14 días</small><b>${plata(total)}</b><em>${plata(total / 14)} por día</em></p>
        <p><small>Pedido promedio</small><b>${plata(HOY / 4)}</b><em>hoy</em></p>
      </div>
      <div class="d-informe">
        <div class="d-caja-datos">
          <div class="d-titulo"><h4>Ventas por día</h4><span class="d-valores"><b class="d-valor" data-valor>${plata(HOY)}</b><em data-bajar>${icono("bajar")}<span>Descargar hoy</span></em></span></div>
          <div class="d-grafico">
            <p><small>150 mil</small><small>75 mil</small><small>0</small></p>
            <div><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="d-relleno" d="M0 100L${linea}L100 100z"/><path class="d-trazo" d="M${linea}"/></svg>${DIAS.map((n, i) => `<i data-dia="${i}" style="left:${x(i)}%;--y:${y(n)}%"></i>`).join("")}</div>
          </div>
        </div>
        <div class="d-caja-datos d-mas"><h4>Más vendidos</h4>${[["taza", 34], ["cuaderno", 27], ["lampara", 15], ["manta", 12]].map(([k, u]) => `<p>${foto(k)}<span>${PRODUCTOS[k].nombre}</span><b>${u}</b><i><i style="width:${u / 34 * 100}%"></i></i></p>`).join("")}</div>
      </div>${aviso}
    </div>`;

  /* ---------- Acciones ---------- */
  const escena = $(".d-escena"), cursor = $(".d-cursor"), riel = $(".d-riel");
  const texto = (s, t) => { const e = $(s); if (e) e.textContent = t; };
  const prender = s => $$(s).forEach(e => e.classList.add("es"));
  const elegir = s => { const e = $(s); if (e) [...e.parentElement.children].forEach(h => h.classList.toggle("es", h === e)); };
  const anima = (e, pasos, duracion) => { if (!quieto.matches) e.animate(pasos, { duration: duracion, easing: "ease-out" }); };

  /* La tienda se ve como una web en el navegador; el panel, con su riel de íconos */
  const RIEL = [["pedidos", "Pedidos"], ["caja", "Productos"], ["ventas", "Ventas"], ["persona", "Clientes"], ["etiqueta", "Ofertas"], ["ajustes", "Ajustes"], ["local", "Ver tienda"]];
  const ver = (lado, donde, pantalla) => () => {
    demo.dataset.lado = lado;
    texto("[data-miga]", donde);
    texto("[data-lugar]", donde);
    riel.innerHTML = RIEL.map(([i, n]) => `<li${n === (donde.startsWith("Pedido") ? "Pedidos" : donde) ? ' class="es"' : ""}>${icono(i)}<span>${n}</span></li>`).join("");
    escena.innerHTML = lado === "admin" ? `<div class="d-vista">${pantalla()}</div>` : pantalla();
    anima(escena.firstElementChild, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], 320);
  };
  const bajar = s => () => {
    const pagina = $(".d-pagina"), destino = $(s);
    pagina.style.transform = `translateY(${-Math.min(destino.offsetTop, pagina.scrollHeight - pagina.parentElement.clientHeight)}px)`;
  };
  const avisar = t => { texto("[data-toast]", t); prender("[data-toast]"); };
  const callar = () => $("[data-toast]").classList.remove("es");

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
    if (boton) {
      anima(boton, [{ transform: "none" }, { transform: "scale(.95)" }, { transform: "none" }], 240);
      anima(cursor.firstElementChild, [{ transform: "scale(.3)", opacity: .5 }, { transform: "scale(1)", opacity: 0 }], 460);
    }
    accion();
  };
  const escribir = (s, t, desde) => [...t].map((_, i) => [desde + i * .1, () => texto(s, t.slice(0, i + 1))]);

  /* Pasa el pedido al estado que sigue */
  const pasar = n => tocar("[data-avanzar]", () => {
    const [estado, , boton] = ESTADOS[n];
    $("[data-chapa]").innerHTML = chapa(estado);
    prender(`[data-estado="${n}"]`);
    texto("[data-avanzar]", boton);
    if (n === 3) $("[data-avanzar]").classList.add("hecho");
  });
  const solo = n => () => prender(`[data-solo="${n}"]`);
  const dia = i => () => { elegir(`[data-dia="${i}"]`); texto("[data-valor]", plata(DIAS[i])); };

  /* ---------- Capítulos ---------- */
  const CAPITULOS = {
    elegir: { dura: 23.2, momentos: [
      [0, ver("cliente", "Inicio", portada)],
      [1.4, ir(".d-destacado")],
      [2.6, bajar("[data-vendidos]")],
      [4, ir('.d-grilla [data-p="manta"]')],
      [5.4, ir('[data-cat="Iluminación"]')],
      [6.4, tocar('[data-cat="Iluminación"]', ver("cliente", "Iluminación", categoria))],
      [7.4, ir('[data-p="lampara"] .d-foto')],
      [8.6, tocar('[data-p="lampara"]', ver("cliente", "Lámpara de mesa", ficha))],
      [9.8, ir("[data-color]")],
      [10.8, tocar("[data-color]", () => { elegir("[data-color]"); prender(".d-ficha"); })],
      [11.8, ir("[data-agregar]")],
      [12.8, tocar("[data-agregar]", () => { texto("[data-cuenta]", 1); avisar("Agregado al carrito"); })],
      [14.4, ir(".d-carrito")],
      [15.4, tocar(".d-carrito", () => { callar(); prender(".d-cajon"); })],
      [17, ir("[data-sumar]")],
      [18, tocar("[data-sumar]", () => {
        $("[data-sumado]").hidden = false;
        $("[data-sugerido]").hidden = true;
        $("[data-barra]").style.width = "100%";
        texto("[data-falta]", "Tenés envío gratis");
        prender(".d-envio");
        texto("[data-subtotal]", plata(SUBTOTAL));
        texto("[data-cuenta]", 2);
      })],
      [20.4, ir("[data-finalizar]")],
      [22.6, tocar("[data-finalizar]", () => {})]
    ] },
    comprar: { dura: 12, momentos: [
      [0, ver("cliente", "Finalizar compra", checkout)],
      [.5, ir("[data-nombre]")],
      ...escribir("[data-nombre]", "Lucía Gómez", 1.3),
      [2.6, ir("[data-direccion]")],
      ...escribir("[data-direccion]", "Belgrano 450", 3.5),
      [5.2, ir("[data-transferencia]")],
      [6.2, tocar("[data-transferencia]", () => { elegir("[data-transferencia]"); $("[data-descuento]").hidden = false; texto("[data-total]", plata(TOTAL)); })],
      [7.6, ir("[data-confirmar]")],
      [8.8, tocar("[data-confirmar]", () => prender(".d-gracias"))]
    ] },
    pedidos: { dura: 25, momentos: [
      [0, ver("cruce", "Pedido 1048", cruce)],
      [1, () => prender(".d-cruce .d-cable")],
      [1.9, () => { prender("[data-llega]"); prender("[data-campana]"); }],
      [4.2, ver("admin", "Pedidos", pedidos())],
      [5.4, ir("[data-pedido] span")],
      [7, tocar("[data-pedido]", () => { ver("admin", "Pedido 1048", detalle)(); $("[data-campana]").classList.remove("es"); })],
      [8, ir("[data-avanzar]")],
      [9.6, pasar(0)], [10.4, solo(0)],
      [12.2, pasar(1)], [13, solo(1)],
      [14.8, pasar(2)], [15.6, solo(2)],
      [17.4, pasar(3)], [18.2, solo(3)],
      [21, ver("admin", "Pedidos", pedidos("Entregado"))]
    ] },
    productos: { dura: 14.4, momentos: [
      [0, ver("admin", "Productos", productos)],
      [1, ir('[data-elegir="taza"]')],
      [2, tocar('[data-elegir="taza"]', () => prender('[data-elegir="taza"], [data-aumento]'))],
      [2.6, ir('[data-elegir="florero"]')],
      [3.6, tocar('[data-elegir="florero"]', () => prender('[data-elegir="florero"]'))],
      [4.4, ir("[data-aumento]")],
      [5.4, tocar("[data-aumento]", () => {
        for (const p of ["taza", "florero"]) texto(`[data-precio="${p}"]`, plata(PRODUCTOS[p].precio * 1.1));
        prender('[data-precio="taza"], [data-precio="florero"]');
        avisar("Precios actualizados en tu tienda");
      })],
      [7.4, ir('[data-reponer="florero"]')],
      [7.8, callar],
      [8.4, tocar('[data-reponer="florero"]', () => { texto('[data-stock="florero"] u', 13); $('[data-stock="florero"]').classList.remove("es"); texto('[data-cantidad="Poco stock"]', 1); })],
      [10, ir('[data-llave="cuaderno"]')],
      [11, tocar('[data-llave="cuaderno"]', () => { $('[data-llave="cuaderno"]').classList.remove("es"); $('[data-visible="cuaderno"]').innerHTML = chapa("Oculto"); texto('[data-cantidad="Ocultos"]', 1); texto(".d-encabezado small", "16 productos · 15 en la tienda"); })]
    ] },
    ventas: { dura: 12, momentos: [
      [0, ver("admin", "Ventas", ventas)],
      [.1, dia(13)],
      [1.4, ir('[data-dia="6"]')],
      [2.4, dia(6)],
      [4.2, ir('[data-dia="13"]')],
      [5.2, dia(13)],
      [6.8, ir("[data-bajar]")],
      [8, tocar("[data-bajar]", () => { prender("[data-bajar]"); $("[data-bajar]").innerHTML = icono("tilde") + "<span>Descargado</span>"; avisar("Ventas de hoy descargadas"); })]
    ] }
  };
  const ORDEN = Object.keys(CAPITULOS);
  const pasos = $$("[data-ir]");

  let capitulo, reloj = 0, proximo = 0, visible = true;

  const empezar = cual => {
    capitulo = cual;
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

  const PASO = 100, RITMO = 1.25;       /* RITMO: más alto, más rápido */
  let latido = 0;
  const avanzar = () => {
    reloj += PASO / 1000 * RITMO;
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
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sincronizar(); }, { rootMargin: "0px 0px 100% 0px" }).observe($(".d-ventana"));

  empezar(ORDEN[0]);
  sincronizar();
})();
