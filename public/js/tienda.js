/* INNA · recuadro de Inicio: una tienda de muestra, primero como cliente y después como administrador
   A la izquierda se cuenta qué va pasando y qué se resuelve solo; a la derecha un cursor lo hace.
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
    bajar: "M12 4v11M7 10l5 5 5-5M5 20h14",
    imprimir: "M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z",
    corazon: "M12 20c-5-3.5-8-6.5-8-10.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.5c0 4-3 7-8 10.5z",
    local: "M4 10l1.5-5h13L20 10M4 10v10h16V10M4 10h16M10 20v-5h4v5",
    banco: "M4 9l8-5 8 5zM6 9v8M10 9v8M14 9v8M18 9v8M4 20h16",
    abajo: "M7 10l5 5 5-5",
    casa: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
    lateral: "M4 5h16v14H4zM9.5 5v14",
    mas: "M12 5v14M5 12h14",
    cerrar: "M6 6l12 12M18 6L6 18",
    ampliar: "M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7",
    vuelta: "M4 9h11a5 5 0 0 1 0 10H8M8 5L4 9l4 4",
    alerta: "M12 4l9 16H3zM12 10v4M12 17h.01",
    campana: "M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4",
    lapiz: "M4 20l1-4L16 5l3 3L8 19z",
    tilde: "M5 12.5l4.5 4.5L19 7.5"
  };
  const icono = n => `<svg class="d-ico" viewBox="0 0 24 24"><path d="${TRAZOS[n]}"/></svg>`;
  /* Cada producto es una silueta lisa, en Brasa o Terracota sobre Penumbra */
  const DIBUJOS = {
    lampara: '<path d="M44 14h32l12 30H32zM57 44h6v24h-6zM44 68h32v7H44z"/>',
    taza: '<path d="M36 24h42v36a12 12 0 0 1-12 12H48a12 12 0 0 1-12-12z"/><path d="M78 35h6a10 10 0 0 1 0 20h-6" fill="none" stroke="currentColor" stroke-width="7"/>',
    florero: '<path d="M50 12h20v10l-4 8c12 5 16 14 13 26-2 9-7 16-12 20H53c-5-4-10-11-12-20-3-12 1-21 13-26l-4-8z"/>',
    manta: '<rect x="28" y="18" width="64" height="15" rx="7.5"/><rect x="28" y="38" width="64" height="15" rx="7.5"/><rect x="28" y="58" width="64" height="15" rx="7.5"/>',
    banqueta: '<rect x="30" y="20" width="60" height="13" rx="6.5"/><path d="M42 33h8l-6 43h-8zM70 33h8l6 43h-8z"/>',
    cuaderno: '<path fill-rule="evenodd" d="M42 12h38a5 5 0 0 1 5 5v56a5 5 0 0 1-5 5H42a5 5 0 0 1-5-5V17a5 5 0 0 1 5-5zM52 26v12h23V26z"/>',
    reloj: '<circle cx="60" cy="45" r="31"/><path d="M60 27v18l12 8" fill="none" stroke="var(--d-producto)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
    jarra: '<path d="M40 14h36v14c4 8 6 18 4 30-1 8-4 14-8 18H46c-4-4-7-10-8-18-2-12 0-22 4-30z"/><path d="M78 32c17 0 17 27 1 27" fill="none" stroke="currentColor" stroke-width="7"/>'
  };
  const foto = (p, elegido) => `<span class="d-foto${elegido ? " es" : ""}" data-f="${p}"><svg viewBox="0 0 120 90">${DIBUJOS[p]}</svg></span>`;

  /* ---------- La vista: a la derecha, siempre con pestañas arriba ---------- */
  const TIENDA = ["Tienda", "Producto", "Carrito", "Pago"], PANEL = ["Pedidos", "Productos", "Ventas", "Clientes"];
  const pestanas = (lista, activa) => `
    <p class="d-pestanas">${lista.map(p => `<span data-pestana="${p}"${p === activa ? ' class="es"' : ""}>${p}</span>`).join("")}${icono("ampliar")}${icono("cerrar")}</p>`;
  const sub = lista => `<p class="d-sub">${lista.map((p, i) => `<span${i ? "" : ' class="es"'}>${p}</span>`).join("")}</p>`;
  const chapa = e => `<em class="d-chapa" data-e="${e}">${e}</em>`;

  /* Tu cliente */
  const cabeza = cuenta => `
    <div class="d-cabeza"><b>tu negocio</b><span class="d-buscar">${icono("lupa")}Buscar productos</span>${icono("corazon")}<span class="d-carrito">${icono("bolsa")}<u data-cuenta>${cuenta}</u></span></div>`;

  const catalogo = () => `${pestanas(TIENDA, "Tienda")}
    <div class="d-area">${cabeza(0)}${sub(["Todo", "Cocina", "Deco", "Iluminación", "Textiles"])}
      <div class="d-grilla">${Object.entries(PRODUCTOS).map(([k, p]) => `
        <div class="d-producto" data-p="${k}">${foto(k)}${p.antes ? "<em>Oferta</em>" : p.nuevo ? "<em>Nuevo</em>" : ""}<b>${p.nombre}</b><span>${plata(p.precio)}</span><u>+</u></div>`).join("")}</div>
    </div>`;

  const ficha = () => `${pestanas(TIENDA, "Producto")}
    <div class="d-area">${cabeza(0)}
      <div class="d-ficha">${foto("lampara")}
        <div>
          <small>Iluminación</small><h4>Lámpara de mesa</h4><strong>${plata(48000)} <s>${plata(54500)}</s></strong>
          <p>Pantalla de lino y base de metal. Luz cálida para el escritorio.</p>
          <small>Color</small>
          <div class="d-opciones"><span class="es"><i></i>Brasa</span><span data-color><i></i>Terracota</span></div>
          <div class="d-boton" data-agregar>Agregar al carrito</div>
          <ul class="d-datos"><li>${icono("camion")}<b>Envío a domicilio<small>Llega en 24 a 48 horas</small></b></li><li>${icono("local")}<b>Retiro en el local<small>Sin cargo</small></b></li></ul>
        </div>
      </div>
      <div class="d-cajon">
        <h4>Tu carrito</h4>
        <div class="d-envio"><span data-falta>Te faltan ${plata(2000)} para el envío gratis</span><i><i data-barra style="width:96%"></i></i></div>
        <div class="d-linea">${foto("lampara", true)}<b>Lámpara de mesa<small>Terracota · 1 unidad</small></b><span>${plata(48000)}</span></div>
        <div class="d-linea" data-sumado hidden>${foto("taza")}<b>Taza de cerámica<small>1 unidad</small></b><span>${plata(9500)}</span></div>
        <div class="d-sugerido" data-sugerido><small>Queda bien con</small><div class="d-linea">${foto("taza")}<b>Taza de cerámica<small>${plata(9500)}</small></b><em data-sumar>Sumar</em></div></div>
        <p class="d-total"><span>Subtotal</span><b data-subtotal>${plata(48000)}</b></p>
        <div class="d-boton" data-finalizar>Finalizar compra</div>
      </div>
    </div>`;

  const checkout = () => `${pestanas(TIENDA, "Pago")}
    <div class="d-area">
      <div class="d-pago">
        <div>
          <h4>Tus datos</h4>
          <div class="d-campos"><p><small>Nombre</small><span data-nombre></span></p><p><small>Dirección</small><span data-direccion></span></p></div>
          <h4>Entrega</h4>
          <div class="d-radios"><p class="es"><i></i><b>Envío a domicilio<small>Llega en 24 a 48 h</small></b></p><p><i></i><b>Retiro en el local<small>Te avisamos</small></b></p></div>
          <h4>Pago</h4>
          <div class="d-radios"><p class="es"><i></i><b>Tarjeta<small>Crédito o débito</small></b></p><p data-transferencia><i></i><b>Transferencia<small>10 % de descuento</small></b></p></div>
        </div>
        <div class="d-caja-datos d-resumen">
          <div class="d-linea">${foto("lampara", true)}<b>Lámpara de mesa<small>Terracota · 1 unidad</small></b><span>${plata(48000)}</span></div>
          <div class="d-linea">${foto("taza")}<b>Taza de cerámica<small>1 unidad</small></b><span>${plata(9500)}</span></div>
          <p data-descuento hidden><span>Descuento</span><span>−${plata(DESCUENTO)}</span></p>
          <p class="d-total"><span>Total</span><b data-total>${plata(SUBTOTAL)}</b></p>
          <div class="d-boton" data-confirmar>Confirmar compra</div>
        </div>
      </div>
      <div class="d-gracias"><span>${icono("tilde")}</span><h4>¡Gracias por tu compra!</h4><p>Pedido 1048 · ${plata(TOTAL)}</p></div>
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
  const COLUMNAS = ["Nuevo", "Preparando", "Listo"];
  const ficha1048 = `<div class="d-tarjeta es" data-pedido><p>${foto("lampara", true)}${foto("taza")}</p><b>1048 · Lucía</b><small>1 lámpara y 1 taza</small><span>${plata(TOTAL)}</span></div>`;
  const pedidos = () => `${pestanas(PANEL, "Pedidos")}
    <div class="d-area">${sub(["Tablero", "Lista", "Entregados"])}
      <div class="d-alerta">${icono("campana")}<b>Entró un pedido nuevo<small>Lucía Gómez · ${plata(TOTAL)} · ya está pago</small></b>${icono("cerrar")}</div>
      <div class="d-tablero">${COLUMNAS.map(c => `
        <div data-columna="${c}"><p>${chapa(c)}<u>1</u></p>${c === "Nuevo" ? ficha1048 : PEDIDOS.filter(p => p[3] === c).map(p => `<div class="d-tarjeta"><p>${foto(p[5])}</p><b>${p[0]}</b><small>${p[1]}</small><span>${plata(p[2])}</span></div>`).join("")}</div>`).join("")}
      </div>
    </div>`;

  const productos = () => `${pestanas(PANEL, "Productos")}
    <div class="d-area">${sub(["Todos", "Categorías", "Ofertas"])}
      <div class="d-herramienta"><span class="d-buscar">${icono("lupa")}Buscar en 8 productos</span><span data-aumento>Aumentar 10 %</span></div>
      <div class="d-caja-datos d-tabla d-tabla-productos">
        ${Object.entries(PRODUCTOS).map(([k, p]) => {
          const stock = p.stock - (k === "lampara" || k === "taza" ? 1 : 0);
          return `<p><i class="d-caja" data-elegir="${k}">${icono("tilde")}</i><b>${foto(k)}${p.nombre}</b><span data-precio="${k}">${plata(p.precio)}</span><span class="d-stock${stock < 5 ? " es" : ""}" data-stock="${k}"><u>${stock}</u><em data-reponer="${k}">+</em></span><i class="d-llave es" data-llave="${k}"></i></p>`;
        }).join("")}
      </div>
    </div>`;

  /* Gráfico: 14 días sobre un alto de 150 mil */
  const TOPE = 150000, x = i => (i / (DIAS.length - 1) * 100).toFixed(2), y = n => (100 - n / TOPE * 100).toFixed(2);
  const linea = DIAS.map((n, i) => `${x(i)} ${y(n)}`).join("L");
  const total = DIAS.reduce((a, b) => a + b);
  const ventas = () => `${pestanas(PANEL, "Ventas")}
    <div class="d-area">${sub(["Resumen", "Por producto", "Por mes"])}
      <div class="d-alerta d-bien">${icono("tilde")}<b>Tu mejor día en dos semanas<small>4 pedidos · ${plata(HOY / 4)} en promedio</small></b>${icono("cerrar")}</div>
      <div class="d-caja-datos">
        <div class="d-titulo"><h4>Ventas por día<small>Últimos 14 días · ${plata(total)}</small></h4><span class="d-valores"><b class="d-valor" data-valor>${plata(HOY)}</b><em data-bajar>${icono("bajar")}<span>Descargar</span></em></span></div>
        <div class="d-grafico">
          <p><small>150 mil</small><small>75 mil</small><small>0</small></p>
          <div><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="d-relleno" d="M0 100L${linea}L100 100z"/><path class="d-trazo" d="M${linea}"/></svg>${DIAS.map((n, i) => `<i data-dia="${i}" style="left:${x(i)}%;--y:${y(n)}%"></i>`).join("")}</div>
        </div>
      </div>
      <div class="d-caja-datos d-mas">${[["taza", 34], ["cuaderno", 27], ["lampara", 15]].map(([k, u]) => `<p>${foto(k)}<span>${PRODUCTOS[k].nombre}</span><i><i style="width:${u / 34 * 100}%"></i></i><b>${u}</b></p>`).join("")}</div>
    </div>`;

  /* ---------- Acciones ---------- */
  const escena = $(".d-escena"), cursor = $(".d-cursor"), riel = $(".d-riel");
  const texto = (s, t) => { const e = $(s); if (e) e.textContent = t; };
  const prender = s => $$(s).forEach(e => e.classList.add("es"));
  const elegir = s => { const e = $(s); if (e) [...e.parentElement.children].forEach(h => h.classList.toggle("es", h === e)); };
  const anima = (e, pasos, duracion) => { if (!quieto.matches) e.animate(pasos, { duration: duracion, easing: "ease-out" }); };

  /* Riel de íconos: los primeros cambian según quién mira */
  const RIEL = {
    cliente: [["casa", "Tienda"], ["lupa", ""], ["corazon", ""], ["bolsa", "Pago"], ["persona", ""]],
    admin: [["pedidos", "Pedido"], ["caja", "Productos"], ["ventas", "Ventas"], ["persona", ""], ["ajustes", ""]]
  };
  const ubicar = (lado, donde) => {
    demo.dataset.lado = lado;
    texto("[data-quien]", lado === "cliente" ? "Tu cliente" : "Vos");
    texto("[data-miga]", donde);
    riel.innerHTML = RIEL[lado === "cliente" ? lado : "admin"].map(([i, n]) => `<li${n && donde.startsWith(n) || donde === "Lámpara de mesa" && i === "casa" ? ' class="es"' : ""}>${icono(i)}</li>`).join("") + `<li>${icono("vuelta")}</li><li>${icono("lateral")}</li>`;
  };

  /* Arranca un capítulo con la columna que cuenta vacía */
  const abrir = (lado, donde, pantalla) => () => {
    escena.innerHTML = `<div class="d-lado"><p class="d-encabezado">${icono("lateral")}<span>${lado === "cliente" ? "Tu cliente" : "Tu negocio"}</span>${icono("mas")}</p>
      <div class="d-charla"><div></div></div>
      <div class="d-resto">${lado === "cliente" ? `<p><small>Carrito</small><small data-unidades>Vacío</small></p><b data-lleva>${plata(0)}</b>` : `<p><small>Vendido hoy</small><small>4 pedidos</small></p><b>${plata(HOY)}</b>`}</div></div><div class="d-vista"></div>`;
    ver(lado, donde, pantalla)();
  };
  const ver = (lado, donde, pantalla) => () => {
    ubicar(lado, donde);
    const vista = $(".d-vista");
    vista.innerHTML = pantalla();
    anima(vista, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], 320);
  };
  const cruzar = () => { ubicar("cruce", "Pedido 1048"); escena.innerHTML = cruce(); anima(escena.firstElementChild, [{ opacity: 0 }, { opacity: 1 }], 320); };

  /* La columna que cuenta */
  const decir = html => {
    const charla = $(".d-charla > div");
    charla.insertAdjacentHTML("beforeend", html);
    anima(charla.lastElementChild, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], 300);
  };
  const contar = t => decir(`<p>${t}</p>`);
  const lleva = (unidades, monto) => { texto("[data-unidades]", unidades); texto("[data-lleva]", plata(monto)); };
  const paso = (i, t) => {
    let lista = $(".d-pasitos");
    if (!lista) { decir('<ul class="d-pasitos"><li></li></ul>'); lista = $(".d-pasitos"); }
    lista.insertAdjacentHTML("beforeend", `<li>${icono(i)}${t}</li>`);
    const n = lista.children.length - 1;
    lista.firstElementChild.innerHTML = `${icono("abajo")}${n} ${n === 1 ? "paso" : "pasos"}`;
    anima(lista.lastElementChild, [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], 260);
  };
  const logro = (t, estado, extra = "") => decir(`<div class="d-logro"><p><i>${icono("tilde")}</i><b>${t}</b>${chapa(estado)}</p>${extra}</div>`);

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

  /* Lleva la tarjeta del pedido a otra columna: la tarjeta y el cursor viajan juntos */
  const mover = columna => () => {
    const tarjeta = $("[data-pedido]"), antes = tarjeta.getBoundingClientRect(), vieja = tarjeta.parentElement, nueva = $(`[data-columna="${columna}"]`);
    nueva.children[0].after(tarjeta);
    for (const c of [vieja, nueva]) c.querySelector("u").textContent = c.children.length - 1;
    ir("[data-pedido]")();
    const ya = tarjeta.getBoundingClientRect(), escala = demo.getBoundingClientRect().width / demo.offsetWidth || 1;
    const desde = `translate(${(antes.left - ya.left) / escala}px, ${(antes.top - ya.top) / escala}px)`;
    if (!quieto.matches) tarjeta.animate([{ transform: `${desde} rotate(2deg)` }, { transform: "rotate(2deg)", offset: .85 }, { transform: "none" }], { duration: 850, easing: "cubic-bezier(.65, 0, .35, 1)" });
    tarjeta.classList.toggle("ya", columna === "Listo");
  };
  const dia = i => () => { elegir(`[data-dia="${i}"]`); texto("[data-valor]", plata(DIAS[i])); };

  /* ---------- Capítulos ---------- */
  const CAPITULOS = {
    elegir: { dura: 16.4, momentos: [
      [0, abrir("cliente", "Tienda", catalogo)],
      [.4, () => contar("Tu cliente entra a la tienda cuando quiere, también con el local cerrado.")],
      [1.8, ir('[data-p="lampara"] .d-foto')],
      [3, tocar('[data-p="lampara"]', ver("cliente", "Lámpara de mesa", ficha))],
      [3.4, () => paso("lupa", "Abrió la lámpara de mesa")],
      [4.2, ir("[data-color]")],
      [5.2, tocar("[data-color]", () => { elegir("[data-color]"); prender(".d-ficha > .d-foto"); paso("lapiz", "Eligió el color terracota"); })],
      [6.2, ir("[data-agregar]")],
      [7.2, tocar("[data-agregar]", () => { texto("[data-cuenta]", 1); lleva("1 producto", 48000); paso("bolsa", "La sumó al carrito"); })],
      [8.2, ir(".d-carrito")],
      [9.2, tocar(".d-carrito", () => { prender(".d-cajon"); elegir('[data-pestana="Carrito"]'); texto("[data-miga]", "Carrito"); })],
      [10.4, ir("[data-sumar]")],
      [11.4, tocar("[data-sumar]", () => {
        $("[data-sumado]").hidden = false;
        $("[data-sugerido]").hidden = true;
        $("[data-barra]").style.width = "100%";
        prender(".d-envio");
        texto("[data-falta]", "Tenés envío gratis");
        texto("[data-subtotal]", plata(SUBTOTAL));
        texto("[data-cuenta]", 2);
        lleva("2 productos", SUBTOTAL);
        paso("mas", "Agregó una taza");
      })],
      [12.6, () => logro("Carrito armado", "2 productos", `<p><small>Llegó al envío gratis</small><small>${plata(SUBTOTAL)}</small></p>`)],
      [14, ir("[data-finalizar]")],
      [15.8, tocar("[data-finalizar]", () => {})]
    ] },
    comprar: { dura: 13.4, momentos: [
      [0, abrir("cliente", "Pago", checkout)],
      [.1, () => lleva("2 productos", SUBTOTAL)],
      [.4, () => contar("Paga en una sola pantalla, sin crear una cuenta.")],
      [.6, ir("[data-nombre]")],
      ...escribir("[data-nombre]", "Lucía Gómez", 1.4),
      [2.8, ir("[data-direccion]")],
      ...escribir("[data-direccion]", "Belgrano 450", 3.8),
      [5.2, () => paso("lapiz", "Completó sus datos")],
      [5.6, ir("[data-transferencia]")],
      [6.6, tocar("[data-transferencia]", () => { elegir("[data-transferencia]"); $("[data-descuento]").hidden = false; texto("[data-total]", plata(TOTAL)); lleva("2 productos", TOTAL); paso("banco", "Eligió transferencia"); })],
      [7.8, ir("[data-confirmar]")],
      [9, tocar("[data-confirmar]", () => { prender(".d-gracias"); paso("tilde", "Confirmó la compra"); })],
      [10, () => logro("Pedido 1048", "Pagado", `<p><small>1 lámpara y 1 taza</small><small>${plata(TOTAL)}</small></p>`)]
    ] },
    pedidos: { dura: 22, momentos: [
      [0, cruzar],
      [1, () => prender(".d-cruce .d-cable")],
      [1.9, () => { prender("[data-llega]"); prender("[data-campana]"); }],
      [4.2, abrir("admin", "Pedidos", pedidos)],
      [4.8, () => contar("Todos los pedidos en un tablero. Los movés y el resto se hace solo.")],
      [5.6, ir("[data-pedido]")],
      [7.4, mover("Preparando")],
      [8.4, () => { paso("caja", "Stock descontado"); $("[data-campana]").classList.remove("es"); }],
      [9.2, () => paso("imprimir", "Etiqueta de envío lista")],
      [10, () => decir(`<div class="d-logro"><p>${foto("lampara", true)}<b>Lámpara de mesa</b><small>Quedan 5</small></p><p>${foto("taza")}<b>Taza de cerámica</b><small>Quedan 23</small></p></div>`)],
      [13, mover("Listo")],
      [13.9, () => { const a = $(".d-alerta"); a.classList.add("d-bien"); a.innerHTML = `${icono("tilde")}<b>Pedido listo para salir<small>Lucía Gómez · ${plata(TOTAL)}</small></b>${icono("cerrar")}`; }],
      [14, () => paso("camion", "Retiro del correo pedido")],
      [14.8, () => paso("ventas", "Sumado a las ventas de hoy")],
      [16, () => logro("Pedido 1048", "Listo")]
    ] },
    productos: { dura: 14.4, momentos: [
      [0, abrir("admin", "Productos", productos)],
      [.3, () => contar("Lo que cambiás acá se ve al instante en tu tienda.")],
      [.6, () => decir(`<div class="d-espejo"><p><small>Tu tienda</small>${chapa("En línea")}</p><div>${["taza", "florero", "cuaderno"].map(k => `<div data-espejo="${k}">${foto(k)}<b>${PRODUCTOS[k].nombre.split(" ")[0]}</b><small>${plata(PRODUCTOS[k].precio)}</small></div>`).join("")}</div></div>`)],
      [1.4, ir('[data-elegir="taza"]')],
      [2.4, tocar('[data-elegir="taza"]', () => prender('[data-elegir="taza"], [data-aumento]'))],
      [3, ir('[data-elegir="florero"]')],
      [4, tocar('[data-elegir="florero"]', () => prender('[data-elegir="florero"]'))],
      [4.8, ir("[data-aumento]")],
      [5.8, tocar("[data-aumento]", () => {
        for (const p of ["taza", "florero"]) for (const s of [`[data-precio="${p}"]`, `[data-espejo="${p}"] small`]) { texto(s, plata(PRODUCTOS[p].precio * 1.1)); prender(s); }
        paso("etiqueta", "Dos precios subieron 10 %");
      })],
      [7.6, ir('[data-reponer="florero"]')],
      [8.6, tocar('[data-reponer="florero"]', () => { texto('[data-stock="florero"] u', 13); $('[data-stock="florero"]').classList.remove("es"); paso("caja", "Entraron 10 floreros"); })],
      [10, ir('[data-llave="cuaderno"]')],
      [11, tocar('[data-llave="cuaderno"]', () => { $('[data-llave="cuaderno"]').classList.remove("es"); prender('[data-espejo="cuaderno"]'); paso("globo", "El cuaderno ya no se muestra"); })]
    ] },
    ventas: { dura: 13, momentos: [
      [0, abrir("admin", "Ventas", ventas)],
      [.1, dia(13)],
      [.5, () => contar("Y sabés cómo viene el negocio sin hacer cuentas.")],
      [1.6, ir('[data-dia="6"]')],
      [2.6, dia(6)],
      [2.9, () => paso("ventas", `El día más flojo: ${plata(DIAS[6])}`)],
      [4.6, ir('[data-dia="13"]')],
      [5.6, dia(13)],
      [5.9, () => paso("ventas", `El mejor, hoy: ${plata(HOY)}`)],
      [7.2, ir("[data-bajar]")],
      [8.4, tocar("[data-bajar]", () => { prender("[data-bajar]"); $("[data-bajar]").innerHTML = icono("tilde") + "<span>Descargado</span>"; paso("bajar", "Descargaste el resumen"); })],
      [9.4, () => logro("Resumen de ventas", "Listo", `<p><small>Para tu contador</small><small>Excel</small></p>`)]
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
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sincronizar(); }, { rootMargin: "0px 0px 100% 0px" }).observe($(".d-ventana"));

  empezar(ORDEN[0]);
  sincronizar();
})();
