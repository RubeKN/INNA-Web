---
name: INNA Web
description: Estudio digital de Tandil. Degradados térmicos sobre granito, con el naranja como señal de acción.
colors:
  naranja: "#ffb653"
  ambar: "#ffcd86"
  terracota: "#e86649"
  violeta: "#733f67"
  lila: "#9485aa"
  granito: "#222a35"
  noche: "#191f29"
  placa: "#242b37"
  campo: "#303746"
  crema: "#ffe5b7"
  papel: "#f8f1e6"
  ceniza: "#c4b9bd"
typography:
  portada:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "118px"
    fontWeight: 700
    lineHeight: 1.276
    letterSpacing: "-0.05em"
  titulo:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "86px"
    fontWeight: 700
    lineHeight: 1.276
    letterSpacing: "-0.05em"
  seccion:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "62px"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.045em"
  subtitulo:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.276
    letterSpacing: "-0.03em"
  bajada:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "25px"
    fontWeight: 400
    lineHeight: 1.3
  texto:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.5
  rotulo:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.276
    letterSpacing: "0.08em"
rounded:
  campo: "8px"
  retrato: "10px"
  interior: "12px"
  tarjeta: "18px"
  formulario: "22px"
  pildora: "999px"
spacing:
  columna: "20px"
  margen: "72px"
  seccion: "126px"
components:
  boton-principal:
    backgroundColor: "{colors.ambar}"
    textColor: "{colors.granito}"
    rounded: "{rounded.pildora}"
    height: "58px"
    padding: "0 25px 0 22px"
  boton-principal-hover:
    backgroundColor: "{colors.naranja}"
    textColor: "{colors.granito}"
  boton-linea:
    textColor: "{colors.crema}"
    rounded: "{rounded.pildora}"
    height: "58px"
  tarjeta:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.crema}"
    rounded: "{rounded.tarjeta}"
    padding: "22px 24px 0"
  campo:
    backgroundColor: "{colors.campo}"
    textColor: "{colors.crema}"
    rounded: "{rounded.campo}"
    height: "57px"
    padding: "0 17px"
  pildora:
    textColor: "{colors.crema}"
    rounded: "{rounded.pildora}"
    height: "46px"
    padding: "0 18px"
---

# Design System: INNA Web

Directrices para cualquiera que diseñe o programe algo de INNA, sea una persona o una herramienta. Las medidas son las de la maqueta (1440 × 900). Los valores que usa el sitio viven en `:root`, en `public/css/styles.css`: si este archivo y el CSS no coinciden, manda el CSS y se corrige acá. Los títulos de las secciones principales están en inglés porque las herramientas de diseño los buscan con ese nombre.

> **Rama `rubeka` (2026-12-29).** La capa `public/css/rubeka.css` cambia reglas de este documento; donde no coincidan, manda esta lista:
> - **Referencia:** el tablero "Visuales" del archivo de Figma "INNA (Copia)".
> - **Paleta, de frío a caliente:** Noche `#0b0f18`, Granito `#141923`, Penumbra `#302739`, Violeta `#523350`, Ciruela `#794361`, Terracota `#b05957`, Brasa `#e86e4a`, Naranja `#fba951`, Ámbar `#ffc06a`, Luz `#ffd290` y Crema `#fff0d3` para textos.
> - **Lenguaje: el del tablero "Visuales", siempre.** Pixel sorting térmico. Antes de dar por terminado cualquier arte, compararlo con las trece imágenes del tablero. Tiene que cumplir todo esto:
>   1. **Una sola grilla de columnas** por imagen, de arriba a abajo. Anchos muy desparejos: alguna ancha junto a grupos de finitas. Nunca parejas.
>   2. **Todo derecho.** Nada gira, se curva ni se sale de su columna. Las formas se arman con escalones. Si algo se mueve, sus columnas suben o bajan.
>   3. **Adentro de las masas, líneas horizontales finas** de lado a lado de la columna (`PIXEL`, 3 px en 1440), que se ordenan de caliente a frío.
>   4. **El borde es un corte neto.** La columna arranca caliente y se apaga hacia abajo. Sin filos dibujados, sin difuminados ni halos.
>   5. **El cielo son recuadros lisos,** un tono cada uno. El atardecer también.
>   6. **Abajo, un piso de filas apretadas** (`PISO`) con reflejos violetas anchos. La escena de Tandil es la excepción: ahí la tierra se apaga hasta el negro, sin reflejos, a pedido del equipo.
>   7. **Líneas de pelo** crema de 1 px entre columnas y filas. En el sitio van más tenues que en el tablero, a pedido del equipo.
>   8. **Sólo la paleta,** en su orden, de noche a luz.
> - **Marco (referencia: el orden de railway.com, no su arte):** el arte vive en paneles con esquinas amplias en la portada (36 px en 1440; 26 en celular) y más cerradas en todos los demás (14 px en 1440; 12 en celular), una línea de borde apenas visible y aire alrededor (`--marco`, `--r-marco`). La interfaz queda callada: fondos lisos (`--ventana`, `--placa`), líneas de 1 px, sin brillos ni sombras de color.
> - **Un solo elemento vivo por pantalla:** `<div class="mosaico" data-mosaico="valle">` (o `horizonte`, `sol`), que dibuja `public/js/mosaico.js`. `valle` es la escena de Tandil: dos sierras, el atardecer y la Piedra Movediza, armadas con columnas sacadas de las imágenes del tablero y, la Piedra, de una foto histórica (`img/mosaico/franjas-tandil.png`). El cielo es lila. **La luz sale de un solo lugar:** un sol chico y naranja, sin blancos, que baja detrás de la sierra izquierda. Ilumina las laderas que lo miran, cada columna distinto, y la cara izquierda de la Piedra, que se apaga hacia la derecha. El contorno de cada sierra lo da el arranque caliente de sus columnas.
> - **El paisaje de fondo (sólo Inicio):** detrás de las secciones está siempre la sierra por dentro (`<div class="paisaje">`, `public/js/cuevas.js`). El texto va siempre en los paneles, nunca sobre el paisaje. La roca es una sola y oscura; el color va sólo en el agua, el vapor y la luz. El ámbar es la excepción: uno chico, y no en todas las escenas; el único que brilla entero es el del cierre, que es el llamado a escribir.
> - **Inicio:** título centrado, botón crema y un `.recuadro` montado sobre el borde de abajo de la escena, que arranca al 80 % y crece al bajar. Es una aplicación de muestra (`js/tienda.js`): cinco capítulos en los que un cursor compra como cliente y después atiende como administrador. Marco gris azulado, fino a la derecha y abajo, con riel de íconos a la izquierda. La tienda del cliente se ve como una web completa en el navegador, con acento ámbar apagado (`#bb9a6c`) y productos en ámbar, arena y gris. El panel y la barra de pasos llevan acento lila (`#ad90c4`). El verde marca sólo lo hecho o activo. Nada de columnas que expliquen ni mensajes: cada pedido tiene su pantalla con el recorrido (confirmado, preparando, listo, entregado) y lo que se resuelve solo. Las secciones del panel van en el riel, con ícono y nombre. Es neutra a propósito, sin el arte ni la letra de INNA. Corre desde que carga la página. Se puede saltar de capítulo; por pedido del equipo no lleva pausa ni la palabra "ejemplo". Los datos son genéricos e inventados. El título va sin punto final. La escena es baja: poco cielo arriba del título.
> - **Una sola letra:** Space Grotesk en todo el sitio. Se probó una letra de píxeles (vhs/vcr osd) y se descartó.
> - **Logo:** "INNA" escrito en Space Grotesk 700, en crema, sin el monograma redondo. Es texto, no una imagen. El monograma sigue sólo en el ícono de la pestaña y en las imágenes para compartir, hasta que se decida.
> - **Menú:** encabezado bajo, del color de la página, sin línea ni sombra: corta limpio lo que pasa por debajo. Por eso el cielo de `valle` es violeta y no casi negro. Servicios abre un panel de texto (sólo escritorio).
> - **Movimiento que transmite paz:** el paisaje está quieto. Algunos recuadros del cielo se encienden y se apagan en 6 a 10 segundos, y la Piedra se balancea unos pocos grados sobre su apoyo, columna por columna, sin girar. Nada recorre ni cruza la pantalla.
> - **Arte con medida:** va de fondo en la portada de Inicio, en los cierres y como mucho en una imagen por página. Nunca en menús, tarjetas ni estados de botones: lo elegido se marca en crema tenue. El ámbar queda para la acción principal y datos puntuales.
> - **Recorrido de Inicio (`.ruta`):** tres capítulos, uno por página. Cada uno es un panel de color con ejemplos, una parte sobre el fondo oscuro con más información y una cueva corta (60 % del alto de la pantalla la primera, 52 % las otras) que es la puerta a la página: agua → Servicios, camino → Cómo trabajamos, refugio → Quiénes somos. La sección que sigue sube y tapa la cueva. Los acentos del capítulo (`--acento`) son los de su cueva; el verde queda para lo confirmado. El hilo de agua nace en Todo conectado y cae adentro de la cueva. La misma cueva está arriba de la página a la que lleva.
> - **Lo que se toca en una cueva (`.puerta`):** es parte de la roca, dibujado en la escena con las mismas columnas y franjas (piedra que dejó el agua, escalones, ámbar). No se mueve ni flota: se enciende cada tanto, o con el mouse. Al tocar, la cueva se acerca y se entra a la página. Nada de objetos sueltos ni íconos apoyados.
> - **Fotos del equipo:** sólo en Quiénes somos, no en Inicio.
> - **Primer panel de Inicio (`.tramo-frena`):** va sobre el color de la página, sin paisaje. Título fino (400), texto gris y una ventana centrada de casi tres cuartos del panel: barra arriba, lienzo de puntitos y tarjetas con borde de 1 px unidas por líneas punteadas. Neutros casi negros, lila para lo elegido y los enlaces, verde para lo resuelto. Siguen Cómo trabajamos y Quiénes somos, con paisaje entre medio.
> - **Paneles de Inicio (`.tramo`):** los tres comparten estructura: etiqueta, título fino, ventana casi negra, tres puntos con ícono, línea fina y una fila con los contactos en gris. Cambia el dibujo de la ventana: problema y solución, etapas en fila (`.frena-etapas`) y equipo (`.frena-equipo`). Los dos primeros son paneles de color; Quiénes somos va directo sobre el fondo oscuro de la página.
> - Los pasos van en celdas separadas por líneas; los datos (`.tira`), en una grilla de líneas de borde a borde.
> - Tarjetas y paneles con esquinas de 12 px; campos e imágenes, de 8 px. Los botones siguen siendo píldora; el oscuro (`.btn-line`) se llena de crema con texto oscuro al pasar el puntero.
> - Títulos en peso 500 y dos tonos (`.tono`, `.punto`). No hay sección clara.

## Overview

**Creative North Star: "La cámara térmica"**

INNA se ve como una cámara térmica apuntada a las sierras de Tandil. El fondo es granito frío. El calor aparece donde pasa algo: un botón que se puede tocar, un dato que acaba de cambiar, el lugar donde está el puntero.

La identidad la define la maqueta del diseñador, guardada en `docs/design-refs/`. Este documento explica cómo llevarla a lo que la maqueta no dibuja: el celular, los estados de cada pieza, el movimiento y las páginas que vengan.

**Key Characteristics:**

- Un solo tema oscuro sobre granito. La única excepción es la arena: una sección clara para el equipo (en Inicio) y la portada de Quiénes somos.
- Ninguna sección queda en granito liso: cada una lleva su fondo térmico, distinto del de la sección anterior.
- Un degradado continuo: violeta, terracota, naranja, ámbar. Siempre difuminado.
- Una sola letra: Space Grotesk.
- Títulos grandes, cortos y alineados a la izquierda.
- Un solo punto de calor fuerte por pantalla.
- Personas, objetos y paisaje vistos en térmico.

### Quién decide qué

| Orden | Fuente | Decide | No toca |
| :--- | :--- | :--- | :--- |
| 1 | Maqueta (`docs/design-refs/`) | Color, letra y composición de las cinco pantallas | |
| 2 | `especificacion.md` | Páginas, contenido y límites | Estética |
| 3 | Este documento | Cómo se extiende la maqueta a lo que no dibuja | Lo que la maqueta ya resolvió |
| 4 | Taste (`design-taste-frontend`) | Aire, jerarquía, ritmo entre secciones y redacción | Paleta, letra y movimiento |
| 5 | Emil (`emil-design-eng`, `animate`, `review-animations`) | Movimiento: qué se anima, con qué curva y cuánto dura | Paleta, letra y estructura |
| 6 | Impeccable | Revisión a pedido: `audit`, `critique`, `polish` | Nada por su cuenta |

Las skills marcan como error algunas cosas que la maqueta pide a propósito: los halos, los rótulos en mayúscula de las portadas, la numeración 01 / 02 / 03, las tres tarjetas en fila y usar una sola letra en todo el sitio. Son parte de la identidad. No hay que "corregirlas".

## Colors

La paleta es una escala de temperatura. El color principal es el naranja; todo lo demás lo prepara o lo enfría.

### Primary

- **Naranja** (`#ffb653`): el calor pleno. Botón principal con el puntero encima, centro de los degradados, el monograma del logo.
- **Ámbar** (`#ffcd86`): el naranja en reposo. Botón principal, rótulos, números, foco del teclado, dato que importa.

### Secondary

- **Terracota** (`#e86649`): calor medio. Halos, líneas y degradados.
- **Violeta** (`#733f67`): frío con color. Sombras del degradado y manchas de fondo.
- **Lila** (`#9485aa`): borde de la tarjeta fría, la del medio.

### Neutral

- **Granito** (`#222a35`): fondo de todo el sitio, y texto sobre ámbar o naranja.
- **Noche** (`#191f29`): el velo que oscurece el paisaje detrás del texto.
- **Placa** (`#242b37`): tarjetas, paneles, formulario y menú del celular.
- **Campo** (`#303746`): campos para escribir y burbujas de aviso.
- **Crema** (`#ffe5b7`): títulos, navegación y texto principal.
- **Papel** (`#f8f1e6`): párrafos.
- **Ceniza** (`#c4b9bd`): texto secundario.

### Retratos

- **Azul** (`#3f8cff`): sólo dentro del retrato térmico de Nico, para que los dos retratos no se vean iguales. No es un color de la interfaz: no va en texto, botones ni fondos. Las fotos reales no usan este azul.

### Contraste

Mínimo 4,5 a 1 en texto y 3 a 1 en títulos grandes.

| Texto | Sobre granito | Sobre placa | Sobre campo |
| :--- | ---: | ---: | ---: |
| Papel | 12,9 | 12,7 | 10,6 |
| Crema | 11,8 | 11,6 | 9,7 |
| Ámbar | 9,9 | 9,7 | 8,1 |
| Naranja | 8,3 | 8,2 | 6,9 |
| Ceniza | 7,6 | 7,5 | 6,3 |
| Terracota | 4,4 | 4,4 | 3,7 |
| Lila | 4,3 | 4,2 | 3,5 |
| Violeta | 1,8 | 1,8 | 1,5 |

Terracota, lila y violeta no se usan para texto. Sobre ámbar (9,9) o naranja (8,3) el texto va siempre en granito: la crema ahí no se lee.

### Named Rules

**Regla de la temperatura.** El color dice en qué estado está algo. Frío es reposo; caliente es acción, selección o novedad. Si algo está naranja y no se puede tocar ni está pasando nada, ese naranja sobra.

**Regla del sol único.** Una sola fuente de calor fuerte por pantalla. En el cierre de cada página es el botón de WhatsApp, y nada más compite con él.

**Regla del velo.** El texto sobre paisaje siempre lleva un velo de noche debajo. El contraste se mide sobre la captura de pantalla, en los tamaños reales, porque el degradado cambia en cada punto.

## Typography

**Letra:** Space Grotesk, servida desde `public/fonts/` (variable de 300 a 700, licencia abierta). Las letras del logo también son Space Grotesk Bold, ya convertidas a dibujo.

### Hierarchy

| Uso | Escritorio (1440) | Celular (390) | Peso | Interlineado |
| :--- | ---: | ---: | ---: | ---: |
| Portada de Inicio (`--t-portada`) | 118 | 51 | 700 | 1,276 |
| Portada del resto (`--t-titulo`) | 83 a 96 | 41 | 700 | 1,276 |
| Título de sección (`--t-seccion`) | 62 | 32 | 700 | 1,06 |
| Subtítulo (`--t-sub`) | 30 | 23 | 700 | 1,276 |
| Bajada (`--t-bajada`) | 23 a 29 | 19 | 400 | 1,3 |
| Texto (`--t-texto`) | 19 a 23 | 17 a 18 | 400 | 1,45 a 1,5 |
| Rótulo (`--t-rotulo`) | 16 | 14 | 500 | 1,276 |

- El interlineado 1,276 de las portadas sale de la maqueta y es sólo de escritorio. En el celular las portadas bajan a 1,04, porque con tres renglones el título se desarma.
- Los títulos van apretados (entre −0,03 y −0,05 em). El texto corrido, sin ajuste.
- Los números que cambian usan cifras de ancho fijo (`tabular-nums`) para que no salten.
- Peso 500 para botones, navegación, etiquetas y datos. No hay cursivas.

**Regla del rótulo único.** El rótulo en mayúsculas ("02 / Quiénes somos") va una sola vez por página, en la portada. Las secciones de abajo empiezan directo con su título.

## Layout

- **Unidad de la maqueta.** En escritorio las medidas se escriben como `calc(58 * var(--u))`. `--u` vale 1 px a 1440 × 900 y escala entre 0,72 y 1,34 según el ancho y el alto de la pantalla. Así la portada entra entera en una notebook y no queda chica en un monitor grande. Para pasar una medida de Figma, se copia el número tal cual.
- **Corte principal: 960 px.** Abajo, una columna y medidas propias del celular. Arriba, la maqueta. Entre 960 y 1239 px el paisaje lleva más velo porque el texto ocupa más lugar.
- **Margen:** 5% del ancho, con un mínimo de 20 px. **Contenido:** 1296 px en la maqueta.
- **Columnas:** tres tarjetas a 20 px, cuatro pasos a 24 px.
- **Aire entre secciones:** 126 px arriba y abajo en escritorio, 76 px en celular.
- **Portada:** ocupa la primera pantalla y termina con una línea: lugar a la izquierda, invitación a bajar a la derecha.

### Celular

No hay maqueta de celular. Estas son las decisiones tomadas:

- El paisaje se acerca a la cumbre de la derecha y se apoya abajo. El texto queda sobre el cielo.
- Todo lo que se toca mide 44 px o más.
- Las tarjetas, los pasos y los paneles se apilan. Los cables del circuito pasan de horizontales a verticales.
- Las ondas de Cómo trabajamos quedan detrás de todo el texto, con más velo que en escritorio.
- El menú se abre como una placa bajo el encabezado, no como pantalla completa.
- "Volver arriba" aparece sólo cuando la persona sube. El botón de WhatsApp se esconde en la portada y en el cierre, que ya ofrecen escribir.

## Elevation & Depth

INNA no usa sombras grises para separar cosas: usa luz. Lo que está más cerca o más activo irradia calor.

**Shadow Vocabulary**

- **Brasa en reposo** (`0 0 18px 3px` terracota): tarjetas de servicio. La del medio va en violeta, como en la maqueta.
- **Brasa encendida** (`0 0 54px 6px` terracota, más un borde ámbar de 1 px): tarjeta con el puntero encima.
- **Botón caliente** (`0 0 34px 2px rgb(255 182 83 / .42)`): botón ámbar con el puntero encima.
- **Campo activo** (`0 0 0 1px` ámbar, `0 0 26px rgb(232 102 73 / .55)`): donde se está escribiendo.
- **Sombra oscura** (de `0 10px 30px` a `0 24px 60px`, en `rgb(10 13 19)` a media fuerza): única excepción, para lo que flota sobre la página: el botón de WhatsApp y el menú del celular.

**Fondos térmicos.** Cada sección tiene una imagen ya difuminada, sacada del moodboard y llevada a la paleta (ver Componentes). Encima van el velo de noche, que sostiene el contraste, y `--grano-fuerte`, un ruido visible hecho con un SVG.

**Fundido entre secciones.** Ningún fondo termina en una línea: cada uno se desvanece arriba y abajo hacia el granito de la página con una máscara de curva suave (`--fa` y `--fb` fijan el largo, unos 220 px). Las portadas sólo se funden abajo; las llamas, casi nada, porque se apoyan en el borde. La sección clara hace el pasaje dentro de su propio margen, así el texto nunca queda sobre el fundido. El cierre arranca y termina en granito.

**Paisaje en capas.** Las sierras (cuatro crestas sobre un cielo) quedaron fuera de las páginas desde el 2026-12-20. Los archivos siguen en `public/img/sierras/` por si se vuelven a usar.

**Halos sin desenfoque.** Los halos que se dibujan en vivo (tarjetas, botón de WhatsApp) son degradados radiales (`--disco-violeta`, `--disco-terracota`, `--disco-ambar`), no `filter: blur()`. Se ven igual y no traban el celular. `grano.webp` agrega un ruido apenas visible que evita las franjas en los degradados oscuros.

## Shapes

- **Píldora** (999 px): todo lo que se aprieta. Si tiene forma de píldora, se puede tocar.
- **Círculo:** el sol, los botones flotantes y los puntos de cada etapa.
- **Tarjetas y paneles:** 18 px. **Formulario y menú del celular:** 22 px. **Piezas de adentro:** 12 px. **Retratos:** 10 px. **Campos:** 8 px.
- **Bordes:** 1 px. Crema al 25% en lo que sólo contiene; ámbar en las tarjetas que llevan a otra página y en lo que está activo.
- **Curvas de nivel:** las líneas finas sobre las sierras y los retratos salen de la maqueta y son el único adorno lineal.
- **Flecha ↗:** es la de Space Grotesk. Va en lo que lleva a otro lugar; en lo que baja dentro de la página va ↓.

## Components

### Botones

Firmes y livianos: se calientan al acercarse y ceden apenas al apretarlos.

- **Principal** (`.btn .btn-amber`): ámbar con texto granito. Uno por bloque.
- **Línea** (`.btn .btn-line`): borde crema, para la segunda opción.
- **Con el puntero encima:** pasa a naranja con resplandor, y la flecha se corre 3 px.
- **Al apretar:** se achica al 97%. **Con el teclado:** contorno ámbar de 2 px.
- **Desactivado:** arena apagada, sin resplandor, y el texto dice por qué ("Sin stock").

### Tarjetas de servicio

Número arriba, flecha en la esquina, título, una frase y una línea con ejemplos. Toda la tarjeta es un enlace. Con mouse, una brasa sigue al puntero por dentro.

### Pasos

Cuatro columnas con una línea arriba. La línea va de violeta a ámbar a lo largo de los cuatro pasos, así el proceso entero se lee como un solo degradado que se calienta.

### Fondos térmicos

Imágenes en `public/img/fondos/`, con la clase `.fondo` y una variante por imagen. Cada una tiene su velo para escritorio y para celular en `styles.css`.

| Fondo | Qué es | Dónde va |
| :--- | :--- | :--- |
| Corriente (`.fondo-corriente`) | Cintas líquidas con un borde caliente | Portada de Inicio, página de error y, suave y en espejo, Automatización |
| Isotermas (`.fondo-isotermas`) | Estrella térmica recortada contra el borde | Qué hacemos (Inicio), portada de Servicios y, suave, Equipo chico |
| Reflejo (`.fondo-reflejo`) | Agua de noche con brillos | Compra de prueba (Inicio) y Sistemas de gestión |
| Picos (`.fondo-picos`) | Cuatro llamas que crecen, una por paso | Debajo de los pasos: Inicio, Cómo trabajamos y Contacto. La sección deja lugar abajo para que las llamas no toquen el texto |
| Arena (`.fondo-arena`) | El único fondo claro | Equipo (Inicio) y portada de Quiénes somos, con `.tono-claro` |
| Remolino (`.fondo-remolino`) | Humo líquido suave | Portada de Contacto, Desarrollo web, la historia de Quiénes somos y las preguntas |

- `.fondo-suave` agrega velo para secciones con mucho contenido. `.fondo-espejo` da vuelta la imagen.
- `.tono-claro` pasa el texto a granito y el rótulo a un violeta oscuro (`#5b2d52`). En Quiénes somos, `body.portada-clara` deja la placa del encabezado puesta desde arriba.
- Isotermas usa otra imagen en el celular (`isotermas-movil.webp`).

### Ondas (Cómo trabajamos)

Reemplazan al foco de calor que seguía al puntero (cambio pedido el 2026-12-20). Son dos capas, la base y los brillos, que se desplazan muy despacio por su cuenta. No reaccionan al puntero y el fondo no cambia de golpe.

### Destello del cierre

Una estrella de cuatro puntas (`destello.webp`) detrás del botón redondo de WhatsApp, sobre un cielo que va de la noche al terracota. El botón tiene su propio resplandor, así el texto se lee aunque la imagen no haya cargado. Con mouse, el destello crece un poco al acercarse, sin seguir al puntero.

### Retratos

Fotos de Nahuel y Nico en `public/img/equipo/`, cargadas desde `public/js/data/equipo.js`. Ocupan el mismo marco de 10 px de radio que las siluetas: `object-fit: cover` y un `object-position` por persona para que la cara no se corte en celular ni en escritorio. Si `foto` queda vacía, se muestra la silueta térmica de perfil (Nahuel en naranja, Nico en azul).

En `/quienes-somos` hay además una sección de equipo ampliado. Los colaboradores viven en `colaboradores` dentro del mismo archivo de datos: Inicio sigue mostrando solo a Nahuel y Nico. Con una persona la ficha es horizontal (foto y texto); al sumar más, pasa a grilla. La foto de Benjamín es cuadrada y el marco de la ficha es 1:1, centrado, para que se vea entera.

### Formulario

Etiqueta siempre visible arriba del campo. El error aparece debajo, dice qué falta y se va apenas se corrige. Al enviar se abre WhatsApp con el mensaje armado.

### Ejemplos interactivos

La compra de prueba, el visor de pantallas, la lista de pedidos y la regla de automatización. Siempre dicen que son ejemplos. Muestran lo que INNA hace sin inventar clientes.

## Motion

El movimiento explica o responde. Nunca hace esperar.

| Qué | Cuánto | Para qué |
| :--- | :--- | :--- |
| Apretar un botón | 160 ms, al 97% | Confirmar que respondió |
| Puntero encima | 200 a 240 ms | Mostrar que se puede tocar |
| Menú del celular | abre en 220 ms, cierra en 160 | Saber de dónde salió |
| Preguntas | abre en 240 ms, cierra en 180 | No perder el lugar de lectura |
| Cambio de página | 220 ms de fundido, encabezado quieto | Sentir que es un solo sitio |
| Aparición al bajar | 700 ms, 16 px hacia arriba | Acompañar la lectura |
| Dato que cambia | se enciende al instante, se enfría en 900 ms | Señalar qué cambió |
| Pulso por un cable | 340 a 460 ms | Contar qué provocó qué |
| Amanecer de la portada | 2,3 s, una vez por visita | Primera impresión; el título se lee desde el primer cuadro |
| Ondas de Cómo trabajamos | 13 y 19 s, ida y vuelta, sin fin | Que el fondo viva sin distraer. No siguen al puntero |
| Profundidad de los fondos | atada al scroll, 3% hacia arriba y abajo | Que el fondo se corra apenas más lento que el texto y los cambios entre secciones se sientan continuos |

- **Curvas:** `--ease-out` para lo que entra o responde, `--ease-in-out` para lo que se traslada. Nunca `ease-in`.
- **Lo que sigue al puntero** usa resortes (en `public/js/main.js`), no una posición pegada al mouse. Hay un solo bucle y se apaga cuando todo queda quieto.
- **Qué se anima:** `transform`, `opacity` y color. Con menos movimiento, las ondas quedan quietas. Hay dos excepciones: la altura de las preguntas y el recorte que dibuja las curvas de nivel en el amanecer.
- **Efectos de puntero:** sólo con mouse (`hover: hover` y `pointer: fine`). En el celular no hay nada que dependa de pasar por encima.
- **Menos movimiento:** si la persona lo pidió en su sistema, se van los desplazamientos y quedan los cambios de color. Todo tiene que entenderse igual.

## Do's and Don'ts

### Do:

- **Do** empezar cada pantalla desde el frío y calentar una sola cosa.
- **Do** usar los tokens de `:root`. Un color o una medida nueva se agrega ahí primero.
- **Do** escribir en criollo y en concreto: "Organizá tus operaciones", "Sin stock", "Contanos qué necesitás".
- **Do** medir el contraste sobre la captura cada vez que cambie un fondo con degradado.
- **Do** revisar a 1440 y a 390 px, y también con el celular acostado.
- **Do** dejar un solo llamado principal por sección.

### Don't:

- **Don't** usar bloques planos de naranja, terracota o violeta. El color siempre llega difuminado; la excepción es el botón.
- **Don't** dejar una sección en granito liso ni repetir el fondo de la sección anterior.
- **Don't** hacer que un fondo siga al puntero.
- **Don't** poner texto en terracota, lila o violeta.
- **Don't** agregar una segunda letra, un modo claro o sombras grises para separar tarjetas.
- **Don't** sumar `filter: blur()` (la única excepción es el `backdrop-filter` del botón de vidrio de la portada y del cierre), video de fondo, librerías de animación ni 3D.
- **Don't** repetir el rótulo en mayúsculas en cada sección.
- **Don't** usar fotos de banco de imágenes ni fotos del equipo sin aprobar.
- **Don't** mostrar clientes, cifras o testimonios que no sean reales. Lo que es de muestra lo dice.

## Receta para una página nueva

1. Copiar `public/quienes-somos.html`, que tiene todas las partes.
2. Cambiar título, descripción y los datos de vista previa del `<head>`, y hacer su imagen de 1200 × 630 en `public/img/og/`.
3. Sumar el enlace al encabezado y al pie en todos los HTML. `aria-current="page"` va sólo en la página propia.
4. Elegir el fondo de cada sección en la tabla de Fondos térmicos, sin repetir el de la sección anterior. Si hay mucho para leer, sumar `.fondo-suave`.
5. Una idea por sección, cada una con su `<h2 class="h2">`. Alternar secciones quietas con alguna que tenga brasas.
6. Cerrar con `.closing` y una pregunta propia de esa página.
7. Lo que se vaya a editar seguido va en `public/js/data/`, no en el HTML.
8. Subir el número de `?v=` en todos los HTML si cambió el CSS o el JS.

Proyectos y Clientes todavía no tienen maqueta. Cuando haya casos reales, conviene pedirle esas dos pantallas al diseñador antes de construirlas.
