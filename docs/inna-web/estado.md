# Estado del Proyecto — INNA Web

> **INSTRUCCIÓN OBLIGATORIA:** Leer este archivo completo al arrancar TODA sesión antes de tocar código, y actualizarlo al cerrar cada fase (estado, decisiones nuevas con su motivo y notas para la próxima sesión).

## Fase actual
**Rediseño aprobado por Nahuel y publicado en `nyn-web.vercel.app` el 2026-12-20.** Las fases 0, 1, 2 y 4 se hicieron juntas porque Nahuel lo pidió así el 2026-12-19; la regla de una fase por vez sigue valiendo para lo que viene.
El 2026-12-20 a la noche se sumaron los fondos térmicos en todas las secciones, las ondas de Cómo trabajamos y los retratos nuevos, y se publicó (sesión 3).
Está en `rediseno-pruebas`, `rediseno-inna` y `main`. La fase 3 (Proyectos y Clientes) espera casos reales. De la fase 5 falta el dominio propio.

## Estado real del repo (`RubeKN/INNA-Web`)
- Sitio estático HTML + CSS + JS vanilla en `public/`, sin build ni dependencias. Vercel sirve `public/` con `cleanUrls: true`. Publicado en `nyn-web.vercel.app` desde `main`.
- 5 páginas (`/`, `/servicios`, `/quienes-somos`, `/como-trabajamos`, `/contacto`) más `404.html`, según la maqueta de Figma en escritorio y con versión propia de celular.
- Estética: degradados térmicos sobre granito, naranja como color principal, Space Grotesk servida desde el repo y logo ámbar. Cada sección tiene un fondo térmico de `public/img/fondos/` y hay una sola sección clara (arena). Todo explicado en `DESIGN.md`.
- Contacto oficial: email `INNA.tandil@gmail.com`, Nicolás `+54 9 249 437-1168`, Nahuel `+54 9 2267 63-4181`, Instagram `@estudio.inna`. Definido en `public/js/data/contacto.js`. El formulario de contacto abre WhatsApp con el mensaje armado.
- Peso medido en la primera visita (antes de los fondos nuevos): Inicio 167 KB, Servicios 100 KB, Contacto 54 KB. Los fondos nuevos pesan entre 18 y 77 KB cada uno y se cargan al bajar, salvo el de la portada.
- Ramas: `rediseno-inna` es la principal del rediseño y `rediseno-pruebas` es donde se desarrolla y se prueba. `main` es lo publicado. `respaldo-landing-anterior` guarda la landing vieja; `benja` y `claude/great-davinci-6x4ap0` son idénticas a ese respaldo. `estilo-dev` y `steampunk` son pruebas de estilo no mergeadas. `Nahue`, `NahueNicoo`, `nicorm` y `santukaPGR` son versiones viejas con servidor Go.

## Publicación y respaldo
- **Cómo se publica:** cada push a `main` se publica solo en `nyn-web.vercel.app`. Los push a otras ramas generan vistas previas.
- **Respaldo de la landing anterior:** la etiqueta `landing-publicada-2026-12-02` es exactamente lo que estuvo en línea hasta el rediseño. La rama `respaldo-landing-anterior` suma tres cambios posteriores de logo y textos que nunca llegaron a `nyn-web.vercel.app`.
- **Cómo volver a la landing anterior:** en `main`, traer la carpeta `public/` del respaldo, hacer commit y push. Los documentos y el resto del repo no cambian.

  ```bash
  git switch main
  git restore --source=landing-publicada-2026-12-02 --staged --worktree public
  git commit -m "Vuelve a la landing anterior"
  git push
  ```

- **Límite de publicaciones:** hay cuatro proyectos de Vercel conectados a este repo (`nyn-web`, `ny-n-web`, `ny-n-web-xt1f` e `inna-web`), así que cada push cuenta cuatro veces. El 2026-12-02 se alcanzó el límite diario y `nyn-web` quedó tres commits atrás de `main` sin avisar. Después de publicar, comprobar que el cambio esté en línea.

## Skills de diseño instaladas (rutas exactas)
Jerarquía sin solapamientos: `docs/design-refs/` → `especificacion.md` → `DESIGN.md` → Taste Skill → Emil Kowalski **solo para movimiento** → Impeccable **solo a demanda**.

| Skill | Rol | Canónica | Claude Code | Cursor / Grok Build |
| :--- | :--- | :--- | :--- | :--- |
| Taste `design-taste-frontend` | Gusto visual, tipografía, espaciado, anti-genérico | `.agents/skills/design-taste-frontend/` | `.claude/skills/design-taste-frontend/` | `.cursor/skills/design-taste-frontend/` |
| Emil `emil-design-eng` | Solo animaciones, transiciones, hovers y microinteracciones | `.agents/skills/emil-design-eng/` | `.claude/skills/emil-design-eng/` | `.cursor/skills/emil-design-eng/` |
| Emil `animate` | Solo movimiento | `.agents/skills/animate/` | `.claude/skills/animate/` | `.cursor/skills/animate/` |
| Emil `review-animations` | Solo revisión de movimiento | `.agents/skills/review-animations/` | `.claude/skills/review-animations/` | `.cursor/skills/review-animations/` |
| Impeccable | Solo `/impeccable audit`, `/impeccable critique`, `/impeccable polish` | — | `.claude/skills/impeccable/` | `.cursor/skills/impeccable/` |

Impeccable se instaló **sin hooks automáticos** (`--no-hooks`): no hay `.claude/settings.json` ni `.cursor/hooks.json`. Los subagentes oficiales quedaron en `.claude/agents/` y `.cursor/agents/`; no se invocan solos.

Comandos usados para instalar (y para reinstalar si hiciera falta):

```bash
npx skills add Leonxlnx/taste-skill --skill design-taste-frontend --agent claude-code --agent cursor --project --yes
npx skills add emilkowalski/skills --skill emil-design-eng --skill animate --skill review-animations --agent claude-code --agent cursor --project --yes
npx impeccable install --providers=claude,cursor --scope=project --no-hooks --yes
```

Después de `npx skills add`, Cursor recibió Taste y Emil en `.agents/skills/`. Se agregaron symlinks en `.cursor/skills/` para que Grok Build / Cursor las encuentren en la ruta estándar de skills del proyecto, sin duplicar el kit de Taste.

## Tabla de avance por fase

| Fase | Descripción | Entregable visible | Estado | Fecha |
| :--- | :--- | :--- | :--- | :--- |
| Fase 0 | Docs en el repo, páginas con navegación por rutas limpias y tokens de la nueva atmósfera | 5 rutas navegables con degradado térmico base | Hecha | 2026-12-20 |
| Fase 1 | Home de alto impacto (`/`) rehaciendo `public/index.html` | Portada completa con resumen de cada sección en desktop y móvil | Hecha y aprobada | 2026-12-20 |
| Fase 2 | Servicios, Quiénes somos y Cómo trabajamos | Páginas de servicios con ejemplos, equipo y flujo visual de trabajo | Hecha y aprobada | 2026-12-20 |
| Fase 3 | Proyectos y Clientes (`/proyectos`, `/clientes`) | Vitrina de proyectos y clientes editables desde `public/js/data/` | Postergada hasta tener casos reales | — |
| Fase 4 | Contacto, WhatsApp y SEO/OpenGraph (`/contacto`) | Flujo de contacto con intents de WhatsApp y preview social | Hecha y aprobada. Falta probarla en un celular real | 2026-12-20 |
| Fase 5 | Motion (Emil Kowalski), auditoría (Impeccable) y deploy final | Web live en dominio propio en Vercel | Publicado en Vercel; falta el dominio propio | 2026-12-20 |

## Definiciones de done por agente
*(Vacía por ahora — completar si se incorporan subagentes o roles específicos por fase.)*

## Decisiones tomadas (con su motivo)
- **Arquitectura multipágina real en lugar de one-page:** Permite explayarse con claridad en cada pilar sin saturar la Home, que queda como portada de impacto y resumen. Las páginas son las de la maqueta: `/`, `/servicios`, `/quienes-somos`, `/como-trabajamos` y `/contacto`.
- **Mantener el stack estático HTML + CSS + JS vanilla de `main` (recomendado el 2026-12-19 y usado en el rediseño):** El repo ya está deployado así en Vercel sin build, `cleanUrls: true` permite rutas limpias con un HTML por página, y no hay dependencias que mantener. Una migración a framework solo se hace si Nahuel la pide.
- **Deploy en Vercel con dominio propio y sin backend/CMS en v1:** Reduce fricción, costos fijos y mantenimiento; el objetivo es una web corporativa impecable, rápida y fácil de iterar.
- **`rediseno-inna` como rama principal del rediseño y `rediseno-pruebas` para probar (decidido por Nahuel el 2026-12-19):** Permite experimentar sin ensuciar la versión aprobada; los cambios pasan a `rediseno-inna` solo cuando Nahuel los aprueba. `main` quedó intacta hasta la publicación del 2026-12-20 y desde entonces es lo que está en línea. Las ramas `estilo-dev` y `steampunk` son pruebas de estilo alternativas y las viejas tienen servidor Go; no representan la dirección actual.
- **Estética única con degradados térmicos difuminados (violeta, terracota, naranja y ámbar sobre granito) y sin modo oscuro/claro doble:** Es la de la maqueta del diseñador. Mantiene coherencia visual joven y profesional y evita duplicar trabajo de diseño.
- **Proyectos y Clientes se postergan hasta tener casos reales (decidido por Nahuel el 2026-12-19):** Evita páginas vacías o con prueba social falsa. Sus datos van a vivir en `public/js/data/`, con `publicado: true` o `false`. Mientras tanto, la capacidad de INNA se muestra con ejemplos que se pueden tocar y que dicen que son ejemplos.
- **Fuera de alcance explícito en v1 (blog, admin, pagos, login, modo oscuro/claro):** Protege el foco para lanzar rápido con terminaciones de alto nivel.
- **Jerarquía estricta de skills (`docs/design-refs/` → `especificacion.md` → `DESIGN.md` → Taste Skill → Emil Kowalski solo motion → Impeccable solo bajo comando):** Evita que las tres skills de diseño se contradigan o sobreescriban la identidad de INNA. Impeccable queda sin hooks automáticos.
- **Logo ámbar definitivo por ahora (decidido por Nahuel el 2026-12-19):** Reemplaza al monograma anterior en el sitio, el favicon y el ícono para celular.
- **Directrices propias en `DESIGN.md`:** La maqueta muestra cinco portadas de escritorio. Hacía falta escribir cómo se extiende a celular, estados, movimiento y páginas nuevas. Ahí también están las cosas que las skills marcan como error y que son parte de la identidad.
- **Versión de celular sin maqueta:** Se diseñó con esas directrices. Conviene que el diseñador la mire.
- **Velo oscuro detrás del texto en las portadas con paisaje:** En la maqueta algunas partes del texto no llegan al contraste mínimo.
- **Siluetas térmicas en lugar de fotos del equipo:** No había fotos aprobadas. Ocupan el mismo marco, así que las fotos entran sin tocar el diseño.
- **Fotos reales de Nahuel y Nico (2026-12-21):** Nahuel las mandó para reemplazar las siluetas en `/quienes-somos`. Se cargan desde `public/js/data/equipo.js` y también aparecen en el bloque de equipo de Inicio, porque las dos páginas leen el mismo archivo. Las siluetas quedan de respaldo si `foto` queda vacía.
- **Benjamín en Quiénes somos, no en Inicio (2026-12-21):** Nahuel pidió sumarlo como diseñador gráfico. Inicio sigue mostrando solo a Nahuel y Nico. En `/quienes-somos` hay una sección de equipo ampliado. Los fundadores viven en `equipo` y los colaboradores en `colaboradores`, así se suma gente nueva agregando un objeto al array.
- **Foto cuadrada de Benjamín, sin recorte (2026-12-21):** La foto anterior era 1001 × 742 y el marco 4:3 cortaba la cabeza. Se reemplazó `benjamin.jpg` por la foto original 1001 × 988, el marco de la ficha pasó a `aspect-ratio: 1 / 1` y `encuadre` quedó en `50% 50%`.
- **Tipografía servida desde el repo y no desde Google Fonts:** Carga más rápido y no depende de otro servicio.
- **Fondos térmicos en todas las secciones (pedido el 2026-12-20):** La web se veía con demasiado granito liso. Se armaron siete fondos a partir de un moodboard (cintas, estrella térmica, agua, llamas, arena y humo), llevados a la paleta. Son imágenes ya difuminadas, sin `filter: blur()`, con velo y grano encima. Reemplazan a las sierras y a las brasas.
- **Una sección clara (arena):** El equipo en Inicio y la portada de Quiénes somos. Cambia la regla de "un solo tema oscuro" de `DESIGN.md`, que ya se actualizó.
- **Ondas en lugar del foco que seguía al puntero en Cómo trabajamos (pedido el 2026-12-20):** El foco grande cambiaba demasiado el fondo al mover el mouse. Las ondas se mueven solas, despacio, y no reaccionan al puntero. Se sacó la lupa y su código de `main.js`.
- **Destello en el cierre:** Reemplaza a los discos de calor y a las sierras del cierre. El botón de WhatsApp sigue siendo el único punto de calor fuerte.
- **Retratos de perfil de medio torso:** Nahuel en naranja y Nico en azul, en posiciones distintas. El azul es sólo para el retrato, no es un color de la interfaz. El 2026-12-21 se reemplazaron por las fotos reales; las siluetas siguen en el repo como respaldo.

## Rama `steampunk`: variante "Estudio" (2026-12-21)
- **Qué es:** pedido de Nahuel. `steampunk` vuelve a tener todo lo de `main` (contenido, código, fondos, logo) y le suma una capa visual nueva en `public/css/estudio.css`, cargada después de `styles.css`. Toma conceptos de un estudio de referencia (no sus piezas): la letra como protagonista, títulos en dos tonos, el punto final como punto de calor, líneas finas de columna, ritmo claro y oscuro, llamados a la acción subrayados y un pie con presencia.
- **Markup:** en los 6 HTML los títulos llevan `<span class="tono">` en la continuación y `<span class="punto">` en el punto final; el texto es el mismo de `main`. El pie lleva la frase en dos tonos. `?v=` a 24.
- **No cambia:** JavaScript, datos, número de WhatsApp, logo ni `vercel.json`. `main` no se tocó.
- *Comprobado:* Chrome a 1440 y 390 en las 5 rutas y la de error, sin errores de consola ni desbordes; menú de celular, compra de prueba, enlaces de WhatsApp y formulario de Contacto funcionando.
- **Pasajes suaves (mismo día):** el encabezado al bajar es un velo que se desvanece (sin placa con borde ni desenfoque); la imagen de las llamas se funde arriba y abajo; el papel de Servicios entra y sale por la arena cálida en un tramo largo. `?v=` a 25.

## Rama `rubeka` (2026-12-29)
- **Qué es:** sale de `steampunk`, que pasa a llamarse `rubeka`. Pedido: la landing publicada no convence; volver al estilo de la maqueta de Figma, con vida pero menos cargada y más profesional.
- **Un solo elemento vivo** *(reemplazado, ver "Tablero Visuales" más abajo)*: la sierra térmica de la maqueta, dibujada por `public/js/relieve.js` en la portada de Inicio, Quiénes somos, la 404 y los cierres. Respira despacio y cada 9 s un pulso de calor recorre una curva de nivel. No sigue al puntero, se frena fuera de pantalla y queda quieta con "menos movimiento".
- **Qué se sacó:** imágenes de fondo por sección, grano fuerte, líneas de columna, fundidos largos, círculo de WhatsApp con destello, llamados en mayúscula subrayada.
- **Qué volvió de la maqueta:** granito `#222a35`, títulos a la izquierda, píldora ámbar, brasas en Servicios y Contacto, foco de calor en Cómo trabajamos.
- **Qué quedó de Estudio:** títulos en dos tonos y punto de calor. `estudio.css` pasó a ser `rubeka.css`.
- **Textos de Inicio:** se tomaron de `main` los de la bajada, tarjetas, compra de prueba y pasos.
- `?v=` a 26.
- **Tablero "Visuales" de Figma (mismo día):** se pudo leer el archivo y el estilo que gusta es otro: mosaico térmico (bloques, escalones, grilla fina, negro azulado). Reemplaza al degradado suave. `relieve.js` pasó a ser `mosaico.js` (tipos `cinta`, `horizonte`, `sol`, `grilla`).
- **Paleta:** once colores sacados de esas imágenes. Están en la sección "Paleta" del tablero y en `:root` de `rubeka.css`. Los nombres viejos de los tokens (`--granito`, `--violeta`…) se mantienen con valores nuevos.
- **Imágenes:** `public/img/mosaico/` sale del tablero (tarjetas de Inicio, atardecer, piedra). El mate, el termo y la bombilla se pasaron al mismo mosaico.
- Se fue la sección clara. `?v=` a 27.
- **Contactos (mismo día):** se trajeron de `main` los datos oficiales a `/contacto`, el pie de las 6 páginas y los datos para Google. Igual que en `main`, los botones escriben a Nicolás y el formulario arranca en Nahuel y deja elegir. `?v=` a 28.
- **Orden de la interfaz (mismo día):** pedido con capturas de railway.com como referencia de limpieza. Arte enmarcado, Inicio centrado con la escena `valle`, ejemplo de compra dentro de una ventana (antes era una sección aparte), tira de datos, menú con panel en Servicios y cierres centrados. Donde la referencia muestra logos de clientes van datos de INNA, porque no se inventan clientes. El tipo `cinta` de `mosaico.js` se quitó. `?v=` a 29.
- **Menos arte, más aire (mismo día):** pedido sobre la comparación con Railway. Encabezado más bajo y sin línea al bajar, cielo violeta para que el corte se note, contenido más angosto, títulos más chicos y más espacio. Se quitaron las imágenes de las tarjetas y del menú, el tipo `grilla`, el pie de las portadas internas y el color en lo que se toca. El atardecer pasó de Inicio a Contacto. `?v=` a 30.
- **Pixel sorting en la portada (mismo día):** la escena se veía como pixel art. Se rehízo con columnas tomadas de imágenes del tablero, líneas de 2 px y grilla de pelo; se conservaron el lila del cielo y el atardecer. Los cierres y el sol usan el mismo trazo. Se quitó de Inicio el ejemplo de compra del mate (HTML, CSS y JS; sigue en el historial de git) y quedó un recuadro liso, `.recuadro`, **pendiente de contenido**. `?v=` a 31.
- **Movimiento en calma (mismo día):** se quitó el vaivén de las líneas y el pulso de los cierres. Ahora se encienden recuadros sueltos del cielo y la Piedra se balancea. Se probaron cuatro balanceos y se eligió el de una pieza. `?v=` a 32.
- **Piedra Movediza fiel (mismo día):** el contorno, las luces y el cerro de apoyo salen de una foto histórica que pasó el equipo, anterior a la caída de 1912. Cada columna guarda su tramo de la foto en `franjas-tandil.png`.
- **Una sola luz (mismo día):** el sol pasó del centro a la sierra izquierda, más chico y menos brillante. Laderas, filos y Piedra se iluminan según dónde está (`SOL` en `mosaico.js`). `?v=` a 33.
- **Ladera más fina (mismo día):** la bajada de la sierra izquierda se parte en columnas finas (`afinar` en `mosaico.js`), para que caiga de a poco como la derecha. `?v=` a 34.
- **Recorrido de color en Inicio (mismo día):** Servicios, Cómo trabajamos y Equipo pasan a cinco paneles que despliegan la paleta de frío a caliente, unidos por una línea (`.ruta` en `rubeka.css`). Reemplazan a las tarjetas, los pasos y el bloque de equipo. Los ejemplos de las ventanas son fijos; los que se tocan siguen en Servicios. `?v=` a 35.
- **Menos resolución y Piedra más chica (mismo día):** el arte pasa de líneas de 2 px a una grilla de 6 px (`PIXEL` en `mosaico.js`), cerca del pixel art sin llegar a bloques parejos. La Piedra baja del 17,5 % al 12,5 % del ancho. `?v=` a 36.
- **Grano intermedio (mismo día):** líneas de 4 px y columnas 30 % más anchas, para acercarse al tablero sin perder el pixel. La Piedra junta sus 24 columnas en 16 (`COLUMNAS_PIEDRA`). `?v=` a 38.
- **Todo el arte, según el tablero Visuales (mismo día):** cielo y atardecer en recuadros lisos, columnas más desparejas, contornos sin filo, piso con reflejos, Piedra que se balancea sin salirse de la grilla y sol de Cómo trabajamos rehecho sin difuminado. Las ocho reglas quedaron en `DESIGN.md`. `?v=` a 39.
- **Portada más baja (mismo día):** menos cielo, sin reflejos claros debajo de las sierras y recuadro del color de la página. La 404 acompaña. Después se llevó a una altura intermedia (unos 745 px en 1440). Esquinas más redondas (`--r-marco`) y línea fina en el borde. `?v=` a 42.
- **Logo sin monograma (mismo día):** pedido del equipo. En encabezado y pie, "INNA" va como texto en Space Grotesk 700, más grande. `logo.svg` sigue en el repo sin uso. `?v=` a 43.
- **Letra de píxeles en botones y textos chicos (a prueba):** pedido del equipo, vhs/vcr osd de DaFont. DaFont la lista como dominio público/GPL/OFL, pero el archivo dice CC BY-SA 3.0: se guardó la autoría en `public/fonts/`. Se corrigieron A, H, Y y el punto medio, que se leían mal. `?v=` a 44.
- **Portada con más jerarquía (mismo día):** título más chico, bajada más apagada y botones oscuros que se llenan de crema con el puntero, como en railway.com. `?v=` a 45.
- **Letras cruzadas (mismo día):** títulos grandes en la letra de píxeles; botones, menú y nombres de sección en Space Grotesk. `?v=` a 46.
- **Recuadro de Inicio (mismo día):** en Violeta, más chico, y crece un poco al bajar (sólo CSS). `?v=` a 47.
- **Compra de muestra en Inicio (mismo día):** el recuadro muestra una tienda, el carrito y el panel del negocio (`js/tienda.js`), con pausa y pestañas. Se quitó la letra de píxeles de todo el sitio: los títulos vuelven a Space Grotesk. El título de Inicio va sin punto.
- **La muestra, más completa y neutra (mismo día):** catálogo, ficha, carrito, pago, paso al panel, pedidos, productos y ventas, con recorrido tomado de una tienda real del equipo y datos inventados. `?v=` a 48.
- **Muestra, segunda vuelta (mismo día):** marco Campo, silueta de persona, panel con conversación y lienzo, y tienda oscura con portada, categorías, filtros, ficha y 16 productos. Por pedido del equipo no dice "ejemplo" ni se puede pausar: es una excepción a la regla de CLAUDE.md. `?v=` a 49.
- **Muestra, tercera vuelta (mismo día):** la segunda era demasiado compleja. Vuelve a la estructura de la primera (menú con texto, tabla de pedidos, etapas), toda oscura y en grises, con marco Campo más ancho, 8 productos y una frase que cuenta quién hace qué. `?v=` a 50.
- **Muestra, color (mismo día):** productos como siluetas lisas con la paleta, tarjetas y panel con más detalle, acciones en Ciruela y verde para lo aceptado. `?v=` a 51.
- **Muestra, cuarta vuelta (30/12):** marco con las proporciones de la referencia de Railway, riel de íconos, columna que cuenta los pasos, ventas en línea y productos en un solo tono apagado. Corre desde que carga la página. Agrandado del todo ocupa el 70 % del ancho y entra entero en la pantalla. `?v=` a 53.
- **Muestra, quinta vuelta (30/12):** acentos Terracota, Brasa y Penumbra; sin mensajes; tablero de pedidos que se arrastra, tienda en espejo al cambiar precios y descarga de ventas. Todos los paneles del sitio pasan a esquina `--r-panel` (14); sólo la portada conserva `--r-marco`. `?v=` a 54.
- **Muestra, sexta vuelta (30/12):** en la parte del cliente se quitó la columna que contaba lo que hacía; la tienda ocupa todo el ancho. `?v=` a 55.
- **Muestra, séptima vuelta (30/12):** vuelve la tienda completa (portada, categoría, ficha, carrito y pago) con ámbar apagado; panel y pasos en lila, a todo el ancho y sin columna izquierda. `?v=` a 56.
- **Muestra, octava vuelta (30/12):** pedidos con filtros, lista y detalle que pasa por los cuatro estados; riel con nombres; «Ventas de hoy descargadas»; ámbar más apagado. `?v=` a 57.
- **Tira de Inicio (30/12):** más baja, con letra más chica y más cerca del recuadro. Barra de pasos sin líneas entre botones. Tienda sin la franja amarilla de arriba. Recuadro apenas más grande: arriba de todo ocupa el 58 % del ancho y agrandado el 70 %, como la referencia. `?v=` a 61.
- **Portada de Inicio (30/12):** se probó fundir la imagen con el fondo por abajo y no gustó; sigue enmarcada, con sus cuatro esquinas. `?v=` a 64.
- **La tierra por dentro (30/12):** Inicio baja desde la sierra hasta un tesoro. `js/cuevas.js` dibuja una galería con rieles después de la tira, una caverna detrás de cada sección (reemplaza los colores lisos) y el ámbar grande en el cierre, donde se invita a escribir. Usa las columnas y la paleta de `mosaico.js` (`window.MOSAICO`). Los ámbares chicos nunca se encienden del todo; sólo el del cierre. Las demás páginas siguen con el cierre `horizonte`. El cielo de la portada bajó un tono: anochece. `?v=` a 65.
- **Portada (30/12):** la imagen llega entera hasta su límite y se esfuma en un trayecto corto, detrás del recuadro (relleno de abajo del `.mosaico`). `?v=` a 66.
- **Estudio de cuevas (30/12), sin integrar:** `docs/inna-web/cuevas/`. Diez tramos de una misma pared que encastran; roca única y oscura, énfasis sólo en agua, vapor y piedras. Elegido el tesoro; falta el resto. Se abre con un servidor en la raíz del repo.
- **El tesoro (30/12):** el cierre de Inicio usa la escena elegida (`js/tesoro.js`), con fundido arriba y recuadro abajo. Reemplaza al ámbar facetado de `cuevas.js`. Apaisado, entra completo en una pantalla. Botones iguales a los de la portada. Título sin punto, más chico y arriba, con una sola frase abajo. `?v=` a 70.
- **Paisaje de fondo en Inicio (30/12):** vuelven las secciones en paneles de color liso y el paisaje queda siempre atrás, fijo en la pantalla y de lado a lado (`.paisaje`, `clip-path` + `position: fixed`, sin JavaScript para el movimiento). Cinco escenas nuevas en `js/cuevas.js`: la boca con la cascada, el lago, el abismo con el tren, la sala con el caparazón de gliptodonte y las terrazas; casi sin ámbar. El cambio de escena pasa detrás de los paneles. Los demás recuadros de imagen van sin reborde ni sombra y su paisaje se mueve menos al bajar (`--lejos`). `?v=` a 76.
- **Fondos más de lejos y botones (30/12):** las cinco escenas y el tesoro abarcan más lugar (600 x 575 y 600 x 512), con más cosas y más chicas: galerías, escaleras, muelle, bote, segundo puente, río de abajo. El tesoro es la misma escena de antes vista de más lejos, sin agregados. Los botones de la portada y del cierre van en blanco lleno y en vidrio (negro al 20 %, fondo difuminado con `backdrop-filter`, borde de 1 px), a pedido, según la referencia de Railway. `?v=` a 78.
- **"¿Qué te está frenando?" (30/12):** primer panel de Inicio después de la portada, con las proporciones de la referencia de Railway y sin paisaje detrás. Se elige un problema y se ve la solución (`js/problemas.js`, datos de muestra). Reemplaza a los paneles de Desarrollo web, Sistemas y Automatización. El paisaje queda en los dos huecos siguientes (la boca y las terrazas); las otras tres escenas siguen en `js/cuevas.js`, sin uso. Estilo según la referencia de Railway: título fino, texto gris, ventana con barra, lienzo de puntitos y tarjetas unidas por líneas punteadas.
- **Paneles de Cómo trabajamos y Quiénes somos (30/12):** pasan a la misma estructura que el primero. El proceso muestra las cuatro etapas y el detalle de la elegida (también con `js/problemas.js`; las fichas son de muestra); el equipo, a Nahuel y Nico entre tu negocio y tu proyecto (salen de `equipo.js`). El pie de los tres lleva tres puntos y los contactos. Quiénes somos va sin panel, directo sobre el fondo oscuro.
- **Bajada continua (30/12):** las escenas de `cuevas.js` se unen roca con roca en una sola bajada detrás de los tres bloques de Inicio, que ahora la tiñen y la opacan. Tres escenas en pantallas anchas y cinco en el celular. Portada, cierre y demás páginas quedan igual, por pedido.
- **Cada cueva, una puerta (1/1):** Inicio se ordena en tres capítulos (Servicios, Cómo trabajamos, Quiénes somos) y cada uno termina en una cueva que se toca para entrar a su página, que arranca en esa misma cueva. Parte nueva "Lo probás vos, lo ajustamos nosotros" (avance de muestra). Las fotos del equipo salieron de Inicio. `?v=` a 87.
- **Un solo salto (31/12):** de tres propuestas (rama `rubeka-propuestas`) se eligió la idea de la 2, con una sola cueva entre Todo conectado y Cómo trabajamos: un brote de agua y una grieta que baja con el primer brillo de ámbar. Los paneles quedan lisos, sin cueva por dentro. Las escenas anteriores están en esa rama. `?v=` a 86.
- **Paneles y partes lisas (31/12):** la cueva pasa a verse sólo por dentro de los paneles Qué hacemos y Cómo trabajamos; entre ellos va el fondo oscuro liso. Parte nueva "Todo conectado": texto, lista y un pedido de muestra que pasa de la tienda al panel, con cuadraditos que bajan (quietos con menos movimiento). `?v=` a 85.
- **Sin línea ni farol (30/12):** se sacaron, por pedido, la línea del recorrido, sus círculos y el farol; los textos se alinean con la ventana. Lo que se había probado: por todo el recorrido baja un solo farol de mina en pixel art colgado de una soguita, dibujado en el CSS (`.ruta-linea`). Se probaron antes una escalera con una persona y con un vagón; un círculo con halo marca cada sección. Reemplaza a la franja de colores. Se probó además que la sierra siguiera por dentro detrás del recuadro (rama `rubeka-demo-bajada`) y no gustó. Foto nueva de Nico; a la de Nahuel se le puso chomba negra y fondo oscuro, por pedido. Cómo trabajamos pasa de lila a púrpura. Las secciones quedan más opacas. `?v=` a 84.
- **Pie de página (30/12):** nuevo en los 6 HTML: línea fina, dos avisos con botón (WhatsApp e Instagram), cinco columnas (Servicios, Páginas, Contacto, Nicolás, Nahuel) y fila final con "Volver arriba" al medio. Los botones flotantes se esconden al llegar a esa fila. `?v=` a 71.
- **Antes de publicar:** esta rama sale de antes de los últimos cambios de `main` (versión del recorrido). Falta decidir qué se trae, poner el dominio `inna.com.ar` en las vistas previas y rehacer las imágenes de `img/og/`.
- **Sin comprobar:** Safari, Firefox y celulares reales.

## Pendientes para confirmar con Nahuel
- **Proyectos de Vercel repetidos:** decidir si se desconectan `ny-n-web`, `ny-n-web-xt1f` e `inna-web`, para que no consuman el límite de `nyn-web`.
- **Tercer integrante en la portada:** el lugar de la maqueta sigue preparado en `equipo` (`Integrante 03`, `publicado: false`). Benjamín entra como colaborador en `/quienes-somos`, no como fundador de Inicio.
- **Fotos del equipo:** Nahuel, Nico y Benjamín ya tienen foto. Si más adelante hay verticales de 600 × 720 px o más, conviene reemplazarlas con otro nombre de archivo.
- **Lista de servicios:** confirmar que INNA ofrece todo lo que se menciona en `/servicios` (turnos y agenda, reportes, avisos, planillas y mensajes automáticos).
- **Diseñador:** pedirle que revise la versión de celular y, cuando haya casos, las pantallas de Proyectos y Clientes.
- **Dominio propio:** cuál se apunta en Vercel. Al definirlo, reemplazar `nyn-web.vercel.app` en los HTML (10 apariciones, en las vistas previas para compartir).
- **`vercel.json`:** sumar `/fonts/` a la caché larga, como ya está `/img/`. No se tocó por ser archivo crítico.
- **Diseñador:** mostrarle los fondos nuevos y los retratos. Hay una página "Fondos cálidos (propuesta)" en el archivo de Figma de la maqueta con los fondos redibujados como capas editables.
- **Imágenes sin uso:** decidir si se borran las sierras (`public/img/sierras/`), `retrato-1.webp` y `retrato-2.webp` y, de antes, `equipo.jpg`, `inicio-fondo.jpg`, `inicio-fondo.svg`, `nosotros-1.jpg` y `nosotros-2.jpg` de `public/img/`.

## Notas de sesión
- **Sesión 0 (2026-12-18):** Se definieron `CLAUDE.md`, `especificacion.md` y `docs/inna-web/estado.md` sin haber visto el repo (asumían Next.js + TypeScript + Tailwind y `src/data/*.ts`).
- **Sesión 0b (2026-12-19):** Se inspeccionó `RubeKN/INNA-Web` por GitHub y se adaptaron los 3 archivos al stack real (estático, `public/`, datos en `public/js/data/`) y a lo que ya está construido.
- **Sesión 1 (2026-12-20):** Se subió la base del rediseño a `rediseno-inna`: `CLAUDE.md`, `especificacion.md`, `docs/inna-web/estado.md`, `docs/design-refs/README.md` y las skills Taste, Emil Kowalski (solo las 3 de movimiento) e Impeccable sin hooks. No se modificó `public/index.html`, `public/css/styles.css` ni `public/js/main.js`.
- **Sesión 2 (2026-12-20):** Se implementó la maqueta de Figma completa en `rediseno-pruebas`: 5 páginas y `404.html`, versión de celular, logo nuevo, ejemplos interactivos, movimiento, vistas previas para compartir y `DESIGN.md`. Se guardaron las capturas de la maqueta en `docs/design-refs/`. Nahuel la aprobó y se publicó el mismo día, con respaldo de la landing anterior.
  - *Comprobado:* Chromium de 320 a 2560 px de ancho y Firefox a 1440 y 390, sin errores de consola ni desbordes; contraste medido sobre capturas; teclado, menos movimiento y sin JavaScript; formulario y todos los enlaces de WhatsApp con su número y mensaje.
  - *Sin comprobar:* iPhone con Safari y celulares reales.
- **Sesión 3 (2026-12-20, noche):** Fondos térmicos en todas las secciones de las 6 páginas, ondas lentas en la portada de Cómo trabajamos (sin foco ni lupa), destello en los cierres, sección clara de arena y retratos nuevos. Se actualizó `DESIGN.md` y se subió `?v=` a 19.
  - *Comprobado:* Chrome a 390, 844 acostado, 1024, 1440 y 2560 px en las cinco rutas y la de error: sin errores de consola, sin desbordes y sin imágenes rotas; las ondas se mueven sin puntero; los enlaces de WhatsApp tienen el número y el formulario deja el enlace a la vista.
  - *Sin comprobar:* Firefox, Safari y celulares reales.
- **Sesión 3b (2026-12-20, noche):** Los fondos se veían cortados al bajar, como diapositivas. Ahora cada fondo se funde arriba y abajo con el granito (máscara con curva suave en lugar del velo de 90 px), la sección clara hace el pasaje dentro de su margen, el cierre arranca y termina en granito, el destello se desvanece antes de los bordes y los fondos tienen una profundidad leve atada al scroll (sólo en navegadores que la soportan y sin menos movimiento). `?v=` a 20.
- **Sesión 4 (2026-12-21):** Fotos reales de Nahuel y Nico en `/img/equipo/nahuel.jpg` y `/img/equipo/nico.jpg`, cargadas desde `equipo.js`. El marco, el radio y el recorte `object-fit: cover` se mantienen; cada foto tiene su `object-position` para no cortar la cara. `?v=` a 21.
  - *Comprobado:* Chrome a 1440 y 390 en `/quienes-somos` y en el bloque de equipo de Inicio: caras enteras, textos alternativos correctos, sin siluetas ni errores de consola. El formulario de Contacto sigue abriendo WhatsApp con el mensaje armado.
- **Sesión 5 (2026-12-21):** Sección de equipo ampliado en `/quienes-somos` con Benjamín (Diseño Gráfico). Foto recortada en `public/img/equipo/benjamin.jpg`. Inicio sigue con Nahuel y Nico. `?v=` a 22.
  - *Comprobado:* `node --check` en `main.js` y `equipo.js`. Chrome headless a 1440 y 390 en `/` y `/quienes-somos`: Inicio muestra solo Nahuel y Nico; Quiénes somos muestra a los dos y la ficha de Benjamín con `alt` correcto, sin errores de consola ni desborde. El formulario de Contacto sigue abriendo WhatsApp con el mensaje armado.
- **Sesión 6 (2026-12-21):** Foto original de Benjamín (1001 × 988) en `public/img/equipo/benjamin.jpg`, marco 1:1 en la ficha de `/quienes-somos` y `encuadre: "50% 50%"`. `?v=` a 23. La URL de la foto lleva `?v=23` para no servir el recorte anterior.
  - *Comprobado:* Chrome headless a 1440 y 390 en `/quienes-somos`: marco cuadrado, foto 1001 × 988, cabeza, pelo, anteojos, manos y notebook a la vista, sin errores de consola ni desborde. Las cinco rutas cargan. El formulario de Contacto sigue abriendo WhatsApp con el mensaje armado.
- **Para la próxima sesión:**
  - El header y el footer están repetidos en 6 HTML. Al cambiar uno, cambiar todos.
  - Al tocar CSS o JS, subir `?v=23` en todos los HTML con buscar y reemplazar.
  - Si el puerto 3000 está ocupado, usar `npx serve@14 public -l 4321`.
  - Las imágenes térmicas, los fondos de `img/fondos/`, los retratos y las vistas previas se generaron con scripts que no están en el repo. Para cambiar un fondo, reemplazar la imagen con otro nombre (caché de 30 días). Si cambia el título de una portada, hay que rehacer su imagen en `public/img/og/`.
- **Próximo paso:** Probar en un iPhone y un Android reales, y definir el dominio propio.
