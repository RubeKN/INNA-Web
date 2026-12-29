/* INNA · recuadro de Inicio: una tienda de muestra, primero como cliente y después como administrador
   Un cursor recorre la web y compra, el pedido cruza al panel y ahí se prepara, se cambian precios y se ven las ventas.
   Productos, precios, pedidos y personas son inventados. No se guarda ni se envía nada.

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
  const EN_PANEL = ["lampara", "taza", "florero", "manta", "banqueta", "reloj", "cuaderno"];
  const COMPRA = { lampara: 1, taza: 1 };
  const SUBTOTAL = PRODUCTOS.lampara.precio + PRODUCTOS.taza.precio;
  const DESCUENTO = SUBTOTAL * .1;
  const TOTAL = SUBTOTAL - DESCUENTO;
  const PEDIDOS = [
    [1047, "2 tazas de cerámica", 19000, "Preparando"],
    [1046, "1 manta tejida", 36000, "Listo"],
    [1045, "1 florero", 21000, "Entregado"]
  ];
  const HOY = TOTAL + PEDIDOS.reduce((suma, p) => suma + p[2], 0);
  const DIAS = [62, 88, 71, 104, 93, 118, 57, 76, 99, 84, 121, 109, 96].map(n => n * 1000).concat(HOY);

  /* ---------- Dibujos ---------- */
  const TRAZOS = {
    lupa: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
    bolsa: "M5 8h14l-1 12H6zM9 8V7a3 3 0 0 1 6 0v1",
    corazon: "M12 20c-5-3.5-8-6.5-8-10.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.5c0 4-3 7-8 10.5z",
    pedidos: "M4 13l3-8h10l3 8v6H4zM4 13h5l1 3h4l1-3h5",
    caja: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
    ventas: "M5 20v-7M12 20V5M19 20v-10",
    persona: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1-4 4-6 8-6s7 2 8 6",
    etiqueta: "M4 4h8l8 8-8 8-8-8zM8.5 8.5h.01",
    ajustes: "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4",
    camion: "M3 6h11v10H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    globo: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
    aviso: "M4 5h16v11H9l-5 4z",
    tilde: "M5 12.5l4.5 4.5L19 7.5",
    vuelta: "M4 9h11a5 5 0 0 1 0 10H8M8 5L4 9l4 4",
    otra: "M20 9H9a5 5 0 0 0 0 10h7M16 5l4 4-4 4",
    candado: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
    mas: "M12 5v14M5 12h14",
    menos: "M5 12h14",
    cerrar: "M6 6l12 12M18 6L6 18",
    ampliar: "M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7",
    lateral: "M4 5h16v14H4zM9.5 5v14",
    capas: "M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4",
    puntos: "M6 6h.01M12 6h.01M18 6h.01M6 12h.01M12 12h.01M18 12h.01M6 18h.01M12 18h.01M18 18h.01",
    subir: "M12 19V5M6 11l6-6 6 6",
    abajo: "M7 10l5 5 5-5",
    antes: "M14 6l-6 6 6 6"
  };
  const icono = n => `<svg class="d-ico" viewBox="0 0 24 24"><path d="${TRAZOS[n]}"/></svg>`;
  const DIBUJOS = {
    lampara: '<path d="M58 40h4v32h-4z" fill="#8b8d96"/><path d="M44 72h32a3 3 0 0 1 3 3v1H41v-1a3 3 0 0 1 3-3z" fill="#6d707c"/><path d="M46 14h28l11 28H35z" fill="#e3b778"/><path d="M60 14h14l11 28H60z" fill="#d3a362"/>',
    taza: '<path d="M78 34h7a11 11 0 0 1 0 22h-7" fill="none" stroke="#7f9389" stroke-width="6"/><path d="M38 24h42v34a12 12 0 0 1-12 12H50a12 12 0 0 1-12-12z" fill="#93a89d"/><path d="M62 24h18v34a12 12 0 0 1-12 12h-6z" fill="#83988d"/><path d="M38 24h42v6H38z" fill="#a9bbb1"/>',
    florero: '<path d="M60 34c-2-10-8-17-15-20M60 34c0-12 2-18 6-26M60 34c3-9 9-13 17-15" fill="none" stroke="#8d9c84" stroke-width="2.5"/><path d="M52 32h16l-2 8c10 5 13 13 11 22-1 7-5 12-9 14H52c-4-2-8-7-9-14-2-9 1-17 11-22z" fill="#c08d78"/><path d="M60 32h8l-2 8c10 5 13 13 11 22-1 7-5 12-9 14h-8z" fill="#b07e6a"/>',
    manta: '<rect x="27" y="56" width="66" height="18" rx="9" fill="#a5a9bb"/><rect x="29" y="38" width="62" height="18" rx="9" fill="#b7bbcb"/><rect x="31" y="20" width="58" height="18" rx="9" fill="#c9ccd9"/><path d="M76 20v54M81 20v54" stroke="#8f94a9" stroke-width="2"/>',
    banqueta: '<path d="M44 32l-8 46M76 32l8 46M41 58h38" fill="none" stroke="#9a7b60" stroke-width="5" stroke-linecap="round"/><rect x="32" y="22" width="56" height="12" rx="6" fill="#bd9c7a"/>',
    cuaderno: '<rect x="38" y="12" width="46" height="64" rx="4" fill="#6f819c"/><path d="M42 12h6v64h-6a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="#586a85"/><rect x="56" y="24" width="20" height="12" rx="2" fill="#e8eaef"/>',
    reloj: '<circle cx="60" cy="45" r="31" fill="#d8d3c9"/><circle cx="60" cy="45" r="25" fill="#f1eee8"/><path d="M60 45V29M60 45l11 7" stroke="#3b3e49" stroke-width="3.5" stroke-linecap="round"/><path d="M60 22v3M60 65v3M37 45h3M80 45h3" stroke="#9b978f" stroke-width="2"/>',
    jarra: '<path d="M76 32c16-2 16 28-2 28" fill="none" stroke="#b6bcc9" stroke-width="5"/><path d="M42 16h34l-3 14c5 8 6 18 5 28-1 10-6 16-9 18H49c-4-2-8-8-9-18-1-10 1-20 6-28z" fill="#cfd4df"/><path d="M60 16h16l-3 14c5 8 6 18 5 28-1 10-6 16-9 18h-9z" fill="#bcc2d0"/>',
    colgante: '<path d="M60 0v26" stroke="#8b8d96" stroke-width="2.5"/><path d="M54 24h12v8H54z" fill="#6d707c"/><path d="M28 62a32 32 0 0 1 64 0z" fill="#b8755d"/><path d="M60 30a32 32 0 0 1 32 32H60z" fill="#a5664f"/><path d="M50 62h20a10 10 0 0 1-20 0z" fill="#f3dca9"/>',
    pie: '<path d="M58.5 34h3v44h-3z" fill="#8b8d96"/><path d="M46 78h28v4H46z" fill="#6d707c"/><path d="M46 8h28l7 26H39z" fill="#ded9cd"/><path d="M60 8h14l7 26H60z" fill="#cbc5b7"/>',
    vela: '<path d="M60 14c6 7 6 13 0 17-6-4-6-10 0-17z" fill="#f0b660"/><path d="M59 30h2v8h-2z" fill="#6d707c"/><rect x="40" y="38" width="40" height="38" rx="5" fill="#c9b8c6"/><path d="M60 38h15a5 5 0 0 1 5 5v28a5 5 0 0 1-5 5H60z" fill="#b9a6b6"/><rect x="47" y="50" width="26" height="14" rx="2" fill="#f1ecf0"/>',
    aplique: '<path d="M32 24h7v42h-7z" fill="#6d707c"/><path d="M39 43h19v5H39z" fill="#8b8d96"/><path d="M52 20h28l8 26H44z" fill="#9fb0a5"/><path d="M66 20h14l8 26H66z" fill="#8c9e93"/><path d="M58 46h16a8 8 0 0 1-16 0z" fill="#f3dca9"/>',
    farol: '<path d="M48 22c0-18 24-18 24 0" fill="none" stroke="#8b8d96" stroke-width="3"/><path d="M42 22h36l4 8H38z" fill="#7c6f63"/><path d="M42 30h36v38H42z" fill="#3a3f4c"/><path d="M53 48h14v20H53z" fill="#ece3d3"/><path d="M60 35c4 5 4 9 0 12-4-3-4-7 0-12z" fill="#f0b660"/><path d="M42 30v38M78 30v38M60 30v3" stroke="#7c6f63" stroke-width="3"/><path d="M38 68h44v7H38z" fill="#7c6f63"/>',
    espejo: '<circle cx="60" cy="45" r="33" fill="#b1906f"/><circle cx="60" cy="45" r="28" fill="#a9bccb"/><path d="M44 58l27-31M55 66l24-28" stroke="#cbd9e3" stroke-width="5" stroke-linecap="round"/>',
    almohadon: '<path d="M32 20c18 5 38 5 56 0-4 17-4 33 0 50-18-5-38-5-56 0 4-17 4-33 0-50z" fill="#7f94a8"/><path d="M60 24c10 0 19-1 28-4-4 17-4 33 0 50-9-3-18-4-28-4z" fill="#70859a"/><path d="M46 24v42M74 24v42" stroke="#93a7ba" stroke-width="2"/>',
    bowl: '<path d="M26 38h68c0 20-12 34-26 34H52C38 72 26 58 26 38z" fill="#c79a5e"/><path d="M60 38h34c0 20-12 34-26 34h-8z" fill="#b58a50"/><ellipse cx="60" cy="38" rx="34" ry="6" fill="#dcb47d"/>'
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
      <div><b>Comprar</b><small>Novedades</small><small>Ofertas</small></div><div><b>Ayuda</b><small>Envíos y retiro</small><small>Cambios</small></div><div><b>Contacto</b><small>WhatsApp</small><small>Instagram</small></div></div>`;

  const portada = () => web(0, "Todo", `
    <div class="d-banner"><div><small>Nueva colección</small><h4>Luz cálida para volver a casa</h4><p>Lámparas y objetos hechos en tandas chicas.</p><span class="d-boton">Ver la colección</span></div>
      <div class="d-destacado">${dibujo("lampara")}<em>12 % OFF<b>${plata(48000)}</b></em></div><u><i></i><i></i><i></i></u></div>
    <ul class="d-ventajas"><li>${icono("camion")}Envíos en 24 a 48 h</li><li>${icono("vuelta")}Cambios sin cargo</li><li>${icono("candado")}Pago seguro</li><li>${icono("aviso")}Te asesoramos</li></ul>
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
        <div class="d-opciones"><span class="es"><i style="background:#c9ad84"></i>Arena</span><span data-color><i style="background:#8b8d96"></i>Gris</span><span><i style="background:#83988d"></i>Verde</span></div>
        <div class="d-agregar"><span class="d-suma">−<u>1</u>+</span><div class="d-boton" data-agregar>Agregar al carrito</div></div>
        <ul class="d-datos"><li>${icono("camion")}Envío gratis desde ${plata(50000)}</li><li>${icono("bolsa")}Retiro sin cargo en el local</li><li>${icono("aviso")}¿Dudas? Escribinos</li></ul>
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

  /* ---------- El paso de un lado al otro ---------- */
  const cruce = () => `
    <div class="d-cruce d-puntos">
      <h4>Tu cliente ya compró. <span>Ahora lo ves vos.</span></h4>
      <div class="d-pareja">
        <div class="d-nodo es"><b>${icono("globo")}Tienda</b><small>Compra confirmada</small></div>
        <i class="d-cable"><i></i></i>
        <div class="d-nodo" data-llega><b>${icono("pedidos")}Tu panel</b><small>Pedido 1048 recibido</small></div>
      </div>
    </div>`;

  /* ---------- El panel, como lo ve el administrador ----------
     Siempre dos partes: a la izquierda lo que va pasando, a la derecha dónde se trabaja */
  const panel = (titulo, izquierda, pestanas, derecha) => `
    <div class="d-panel">
      <div class="d-lado"><p class="d-encabezado">${icono("lateral")}<span>${titulo}</span>${icono("mas")}</p>${izquierda}</div>
      <div class="d-trabajo"><p class="d-pestanas">${pestanas.map((p, i) => `<span${i ? "" : ' class="es"'}>${p}</span>`).join("")}${icono("ampliar")}${icono("cerrar")}</p>${derecha}</div>
    </div>`;
  const chapa = e => `<em class="d-chapa" data-e="${e}">${e}</em>`;
  const paso = (i, t, extra = "") => `<li ${extra}>${icono(i)}${t}</li>`;
  const nodo = (n, i, titulo, sub, estado, volumen = "") => `<div class="d-nodo" data-nodo="${n}"><b>${icono(i)}<span>${titulo}<small>${sub}</small></span></b><small>${estado}</small>${volumen}</div>`;

  const lienzo = `
    <div class="d-lienzo d-puntos">
      <span class="d-mas">${icono("mas")}Agregar</span>
      <div class="d-herramientas"><p>${icono("puntos")}</p><p>${icono("mas")}${icono("menos")}${icono("ampliar")}</p><p>${icono("vuelta")}${icono("otra")}</p><p>${icono("capas")}</p></div>
      <div class="d-mapa">
        <svg viewBox="0 0 340 280"><defs><marker id="d-punta" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0l8 4-8 4z"/></marker></defs>
          <path data-via="1" d="M145 40h50"/><path data-via="2" d="M240 80v42q0 10-10 10H82q-10 0-10 10v16"/><path data-via="3" d="M268 80v78"/></svg>
        ${nodo(0, "globo", "Tienda", "tu negocio", "En línea")}
        ${nodo(1, "pedidos", "Pedido 1048", plata(TOTAL), "Sin confirmar")}
        ${nodo(2, "caja", "Stock", "Lámpara y taza", "Al día", `<p>${icono("capas")}<span data-volumen>Lámpara 6 · Taza 24</span></p>`)}
        ${nodo(3, "camion", "Envío", "A domicilio", "En espera")}
      </div>
    </div>`;

  const pedidos = () => panel("Pedidos", `
    <div class="d-lista">
      <p data-pedido class="es"><b>1048 · Lucía Gómez</b>${chapa("Nuevo")}<small>1 lámpara y 1 taza</small><span>${plata(TOTAL)}</span></p>
      ${PEDIDOS.map(p => `<p><b>${p[0]}</b>${chapa(p[3])}<small>${p[1]}</small><span>${plata(p[2])}</span></p>`).join("")}
    </div>
    <div class="d-charla" hidden>
      <div class="d-globo">Hola, hice un pedido. ¿Llega esta semana?</div>
      <div class="d-tarjeta"><p><b>Pedido 1048</b><span data-chapa>${chapa("Nuevo")}</span></p><p><small>Lámpara de mesa y taza</small><span>${plata(TOTAL)}</span></p><div class="d-boton" data-avanzar>Confirmar pedido</div></div>
      <ul class="d-pasitos">${paso("tilde", "Pago por transferencia recibido", 'data-paso="1"')}${paso("caja", "Stock descontado", 'data-paso="1"')}${paso("camion", "Envío preparado", 'data-paso="2"')}</ul>
      <div class="d-globo d-mio" data-respuesta></div>
    </div>
    <div class="d-escribir"><span data-mensaje>Responder al cliente</span><p>${icono("mas")}<i data-enviar>${icono("subir")}</i></p></div>`,
    ["Recorrido", "Detalle", "Pago", "Historial"], lienzo);

  const productos = () => panel("Actividad", `
    <ul class="d-pasitos d-actividad">${paso("pedidos", "Pedido 1048 enviado", 'class="es"')}${paso("caja", "Lámpara de mesa: quedan 5", 'class="es"')}${paso("caja", "Taza de cerámica: quedan 23", 'class="es"')}</ul>`,
    ["Productos", "Categorías", "Ofertas", "Portada"], `
    <div class="d-area">
      <div class="d-herramienta"><span class="d-buscar">${icono("lupa")}Buscar<span class="d-amplio">en ${Object.keys(PRODUCTOS).length} productos</span></span><span data-aumento>${icono("etiqueta")}Aumentar 10 %</span></div>
      <div class="d-tabla">
        <p class="d-th"><span></span><span>Producto</span><span>Precio</span><span>Stock</span><span>Visible</span></p>
        ${EN_PANEL.map(k => {
          const p = PRODUCTOS[k], stock = p.stock - (COMPRA[k] || 0);
          return `<p data-fila="${k}"><i class="d-caja" data-elegir="${k}">${icono("tilde")}</i><b>${foto(k)}<span>${p.nombre}<small>${p.tipo}</small></span></b><span data-precio="${k}">${plata(p.precio)}</span><span class="d-stock${stock < 5 ? " es" : ""}" data-stock="${k}"><u>${stock}</u><em data-reponer="${k}">+</em></span><i class="d-llave es" data-llave="${k}"></i></p>`;
        }).join("")}
      </div>
    </div>`);

  const maximo = Math.max(...DIAS) * 1.12, suma = DIAS.reduce((a, b) => a + b);
  const ventas = () => panel("Pedidos de hoy", `
    <div class="d-lista"><p class="es"><b>1048</b>${chapa("Enviado")}<small>1 lámpara y 1 taza</small><span>${plata(TOTAL)}</span></p>
      ${PEDIDOS.map(p => `<p><b>${p[0]}</b>${chapa(p[3])}<small>${p[1]}</small><span>${plata(p[2])}</span></p>`).join("")}</div>`,
    ["Ventas", "Productos", "Clientes"], `
    <div class="d-area">
      <div class="d-cifras">
        <p><small>Hoy</small><b>${plata(HOY)}</b><em>4 pedidos</em></p>
        <p><small>Últimos 14 días</small><b>${plata(suma)}</b><em>${plata(suma / 14)} por día</em></p>
        <p><small>Pedido promedio</small><b>${plata(HOY / 4)}</b><em>hoy</em></p>
      </div>
      <div class="d-grafico">${DIAS.map((n, i) => `<i data-dia="${i}" style="--h:${(n / maximo * 100).toFixed(1)}%;--i:${i}"><span>${plata(n)}</span></i>`).join("")}</div>
      <p class="d-eje"><small>Hace 14 días</small><small>Hoy</small></p>
      <div class="d-ranking"><b>Más vendidos</b>
        ${[["taza", 34], ["cuaderno", 27], ["lampara", 15]].map(([k, u]) => `<p><span>${PRODUCTOS[k].nombre}</span><i><i style="width:${u / 34 * 100}%"></i></i><b>${u}</b></p>`).join("")}</div>
    </div>`);

  /* ---------- Acciones ---------- */
  const escena = $(".d-escena"), cursor = $(".d-cursor"), riel = $(".d-riel");
  const texto = (s, t) => { const e = $(s); if (e) e.textContent = t; };
  const prender = s => $$(s).forEach(e => e.classList.add("es"));
  const elegir = s => { const e = $(s); if (e) [...e.parentElement.children].forEach(h => h.classList.toggle("es", h === e)); };

  const ver = (lado, donde, pantalla) => () => {
    demo.dataset.lado = lado;
    texto("[data-miga]", donde);
    texto("[data-lugar]", donde);
    texto("[data-quien]", lado === "cliente" ? "Cliente" : "Administrador");
    [...riel.children].forEach(li => li.classList.toggle("es", li.dataset.riel === (donde.startsWith("Pedido") ? "Pedidos" : donde)));
    escena.innerHTML = pantalla();
    if (!quieto.matches) escena.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "ease-out" });
  };
  const bajar = s => () => {
    const pagina = $(".d-pagina"), destino = $(s);
    pagina.style.transform = `translateY(${-Math.min(destino.offsetTop, pagina.scrollHeight - pagina.parentElement.clientHeight)}px)`;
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
  const escribir = (s, t, desde) => [...t].map((_, i) => [desde + i * .1, () => texto(s, t.slice(0, i + 1))]);
  const anotar = (i, t) => {
    const lista = $(".d-actividad");
    lista.insertAdjacentHTML("beforeend", paso(i, t));
    lista.lastElementChild.offsetWidth;              /* fija el estado inicial para que la entrada se anime */
    lista.lastElementChild.classList.add("es");
  };
  const estadoNodo = (n, t) => { prender(`[data-nodo="${n}"]`); texto(`[data-nodo="${n}"] > small`, t); prender(`[data-via="${n}"]`); };

  /* ---------- Capítulos ---------- */
  const RESPUESTA = "¡Hola, Lucía! Sale hoy a la tarde.";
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
      [10.8, tocar("[data-color]", () => elegir("[data-color]"))],
      [11.8, ir("[data-agregar]")],
      [12.8, tocar("[data-agregar]", () => { texto("[data-cuenta]", 1); texto("[data-toast]", "Agregado al carrito"); prender("[data-toast]"); })],
      [14.4, ir(".d-carrito")],
      [15.4, tocar(".d-carrito", () => { $("[data-toast]").classList.remove("es"); prender(".d-cajon"); })],
      [17, ir("[data-sumar]")],
      [18, tocar("[data-sumar]", () => {
        $("[data-sumado]").hidden = false;
        $("[data-sugerido]").hidden = true;
        $("[data-barra]").style.width = "100%";
        texto("[data-falta]", "Tenés envío gratis");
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
      [4.2, ver("admin", "Pedidos", pedidos)],
      [4.3, () => { prender('[data-nodo="0"]'); prender("[data-campana]"); }],
      [5.2, ir("[data-pedido] b")],
      [6.4, tocar("[data-pedido]", () => {
        $(".d-lista").hidden = true;
        $(".d-charla").hidden = false;
        $("[data-campana]").classList.remove("es");
        texto("[data-miga]", "Pedido 1048");
        prender('[data-via="1"]');
      })],
      [7.8, ir("[data-avanzar]")],
      [9, tocar("[data-avanzar]", () => {
        $("[data-chapa]").innerHTML = chapa("Confirmado");
        texto("[data-avanzar]", "Preparar envío");
        prender('[data-paso="1"]');
        estadoNodo(1, "Confirmado");
        estadoNodo(2, "Descontado");
        texto("[data-volumen]", "Lámpara 5 · Taza 23");
      })],
      [12, tocar("[data-avanzar]", () => {
        $("[data-chapa]").innerHTML = chapa("Enviado");
        texto("[data-avanzar]", "Pedido enviado");
        $("[data-avanzar]").classList.add("hecho");
        prender('[data-paso="2"]');
        estadoNodo(3, "En camino");
      })],
      [14, ir("[data-mensaje]")],
      [15, () => prender(".d-escribir")],
      ...escribir("[data-mensaje]", RESPUESTA, 15.2),
      [19.2, ir("[data-enviar]")],
      [20.2, tocar("[data-enviar]", () => {
        texto("[data-respuesta]", RESPUESTA);
        prender("[data-respuesta]");
        texto("[data-mensaje]", "Responder al cliente");
        $(".d-escribir").classList.remove("es");
      })]
    ] },
    productos: { dura: 13.6, momentos: [
      [0, ver("admin", "Productos", productos)],
      [.9, ir('[data-elegir="taza"]')],
      [1.8, tocar('[data-elegir="taza"]', () => prender('[data-elegir="taza"], [data-aumento]'))],
      [2.3, ir('[data-elegir="florero"]')],
      [3.2, tocar('[data-elegir="florero"]', () => prender('[data-elegir="florero"]'))],
      [3.9, ir("[data-aumento]")],
      [5, tocar("[data-aumento]", () => {
        for (const p of ["taza", "florero"]) texto(`[data-precio="${p}"]`, plata(PRODUCTOS[p].precio * 1.1));
        prender('[data-precio="taza"], [data-precio="florero"]');
        anotar("etiqueta", "2 precios aumentados 10 %");
      })],
      [7, ir('[data-reponer="florero"]')],
      [8, tocar('[data-reponer="florero"]', () => { texto('[data-stock="florero"] u', 13); $('[data-stock="florero"]').classList.remove("es"); anotar("caja", "Florero: entraron 10"); })],
      [9.8, ir('[data-llave="cuaderno"]')],
      [10.8, tocar('[data-llave="cuaderno"]', () => { $('[data-llave="cuaderno"]').classList.remove("es"); anotar("globo", "Cuaderno: oculto en la tienda"); })]
    ] },
    ventas: { dura: 10.5, momentos: [
      [0, ver("admin", "Ventas", ventas)],
      [1.8, ir('[data-dia="10"]')],
      [2.8, () => elegir('[data-dia="10"]')],
      [5, ir('[data-dia="13"]')],
      [6, () => elegir('[data-dia="13"]')]
    ] }
  };
  const ORDEN = Object.keys(CAPITULOS);
  const pasos = $$("[data-ir]");

  const RIEL = [["ventas", "Ventas"], ["pedidos", "Pedidos"], ["caja", "Productos"], ["persona", "Clientes"], ["etiqueta", "Ofertas"], ["camion", "Envíos"], ["ajustes", "Ajustes"], ["vuelta", "Deshacer"], ["lateral", "Lateral"]];
  riel.innerHTML = RIEL.map(([i, n]) => `<li data-riel="${n}">${icono(i)}</li>`).join("");

  let capitulo, reloj = 0, proximo = 0, visible = false;

  const cumplir = () => {
    const { momentos } = CAPITULOS[capitulo];
    while (proximo < momentos.length && reloj >= momentos[proximo][0]) momentos[proximo++][1]();
  };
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
