# especificacion.md — INNA Web (v1)

## 1. Contexto del negocio y objetivos
INNA es un equipo joven de socios tecnológicos que diseña y construye soluciones digitales a medida para comercios y empresas. Esta web es nuestra vidriera oficial: el link que mandamos cuando alguien nos pregunta qué hacemos y queremos que, al abrirlo, perciba de inmediato criterio estético, solidez técnica y frescura profesional.

El objetivo comercial es doble: posicionar a INNA con una imagen memorable y convertir esa confianza en conversaciones reales por WhatsApp o contacto directo (pedir una demo, contar un problema del negocio o iniciar una consulta). La experiencia debe ser multipágina —para poder explayarse con inteligencia en quiénes somos, cómo trabajamos, proyectos y clientes— usando la Home como portada de impacto que resume y conecta cada sección.

## 2. Arquitectura y stack

**Qué ya existe (rama `main` de `RubeKN/INNA-Web`, verificado el 2026-12-19):**
- **Stack:** sitio estático HTML + CSS + JavaScript vanilla, sin build, sin framework y sin dependencias npm. Todo vive en `public/`.
- **Páginas:** una sola página, `public/index.html` (~20 KB), tipo landing con navegación por anclas: `#inicio` (Hero), `#servicios`, `#quienes-somos`, `#como-trabajamos` y `#contacto`. No existen todavía `/quienes-somos`, `/proyectos`, `/clientes` ni `/contacto` como rutas.
- **Hero actual:** fondo azul marino con grilla tenue y dos orbes difuminados, título "Software que hace *crecer* tu negocio.", CTAs "Hablemos de tu proyecto" y "Ver servicios", y un mockup animado (tienda online + panel de administración que cambia un precio + celular).
- **Servicios:** tres tarjetas: Desarrollo Web, E-Commerce y Software a Medida.
- **Quiénes somos:** presentación de Nahuel y Nico (estudiantes de Ingeniería en Sistemas), tres datos destacados ("100% Código a medida", "3 en 1 Web, tienda y sistema", "1:1 Trato directo con el equipo") y un editor de código ilustrativo.
- **Cómo trabajamos:** cuatro pasos: Escuchamos → Te proponemos → Construimos juntos → Entregamos y acompañamos.
- **Contacto:** formulario (nombre, email, servicio, mensaje) que valida en el navegador y abre WhatsApp con el mensaje armado; botón directo a WhatsApp; "Primera reunión sin costo" y "Atención personalizada de principio a fin".
- **Globales:** header fijo con logo SVG inline (monograma INNA), menú móvil, footer con navegación y WhatsApp, botón flotante de WhatsApp y botón "volver arriba".
- **Contacto real:** WhatsApp `+54 249 437-1168` (`542494371168`), definido en `WHATSAPP` de `public/js/main.js` y en los links `wa.me` del HTML.
- **Estilos actuales:** `public/css/styles.css` (~32 KB) con tokens en `:root`: azules marino (`--navy-950` `#030b16`, `--navy-900` `#04101f`, `--navy-800` `#0a1a2f`, `--navy-700` `#13263f`, `--navy-600` `#1e3655`), cobre (`--copper` `#c56a32`, `--copper-600` `#a85628`, `--copper-300` `#e0a06a`, `--copper-100` `#f8efe6`), crema (`--cream` `#f6f4f1`), gris azulado de texto secundario (`--muted` `#4a5a6e`) y verde WhatsApp (`--wa` `#25d366`). Tipografías Google Fonts **Inter** (texto) y **Plus Jakarta Sans** (títulos). Easing `--ease: cubic-bezier(0.22, 1, 0.36, 1)`. Breakpoints en 1024px y 760px, y soporte de `prefers-reduced-motion`.
- **JavaScript actual:** `public/js/main.js` (~6 KB): fondo del nav al scrollear, menú móvil, apariciones `.reveal` con IntersectionObserver, link activo según sección, escala del mockup del Hero, animación de precio del mockup, formulario → WhatsApp, año del footer.
- **Imágenes:** `public/img/favicon.png` (en uso como favicon, apple-touch-icon y `og:image`). `equipo.jpg`, `inicio-fondo.jpg`, `inicio-fondo.svg`, `nosotros-1.jpg` y `nosotros-2.jpg` están en `public/img/` pero hoy no se usan en el HTML ni en el CSS de `main`.
- **SEO/OG:** título, descripción, OpenGraph (`og:image` apunta a `/img/favicon.png`), `twitter:card` y `theme-color #04101f`.
- **Deploy:** `vercel.json` sirve `public/` sin build, con `cleanUrls: true` y `trailingSlash: false`, caché larga para `/img/`, revalidación para CSS/JS y headers de seguridad. Publicado en `nyn-web.vercel.app`; dominio propio pendiente de apuntar.
- **Scripts:** `npm run dev` (servidor local en el puerto 3000) y `npm run deploy`.
- **Ramas:** `main` (base). `benja` y `claude/great-davinci-6x4ap0` son idénticas a `main`. `estilo-dev` (+2 commits, agrega `public/css/dev.css`, tema oscuro "dev") y `steampunk` (+1 commit, agrega `public/css/steampunk.css`) son pruebas de estilo no mergeadas. `Nahue`, `NahueNicoo`, `nicorm` y `santukaPGR` son versiones viejas (octubre/noviembre 2026) con servidor Go y carpeta `static/`, de la etapa "NyN". No hay ramas `dev` ni `desarrollo`.
- **Documentación en el repo:** solo `README.md`. No hay `CLAUDE.md`, `especificacion.md`, `docs/`, `docs/design-refs/` ni skills instaladas en `main`.

**Qué se agrega:**
- Pasaje de la landing de una página a **5 rutas reales** dentro del mismo stack estático: `public/index.html` (`/`), `public/quienes-somos.html` (`/quienes-somos`), `public/proyectos.html` (`/proyectos`), `public/clientes.html` (`/clientes`) y `public/contacto.html` (`/contacto`), aprovechando `cleanUrls: true` de `vercel.json`.
- Nueva dirección visual sobre los tokens de `:root`: degradados térmicos difuminados cálidos (naranja → beige) + grises azulados, joven y profesional, reemplazando el look actual azul marino + cobre cuando lleguen o se validen las referencias del diseñador.
- Header y footer compartidos actualizados en las 5 páginas, con links a rutas limpias y estado activo por página.
- Capa de datos en `public/js/data/` (`equipo.js`, `proyectos.js`, `clientes.js`, `contacto.js`) con flags de visibilidad para reemplazar maquetas/casos piloto por clientes reales sin tocar el diseño.
- Secciones nuevas: **Proyectos** y **Clientes** (hoy no existen en ninguna forma).
- Imagen OpenGraph propia por página (hoy se usa el favicon) y metadatos por ruta.
- Carpeta `docs/design-refs/` para las referencias y plantillas del diseñador, y los archivos `CLAUDE.md`, `especificacion.md` y `docs/inna-web/estado.md` en el repo.

## 3. Especificación funcional

### F-01 — Arquitectura visual, navegación multipágina y layout global
- **Para qué sirve (negocio):** Dar cohesión de marca desde el primer segundo y hacer que recorrer la web se sienta fluido y propio de un estudio serio, no de una plantilla genérica.
- **Qué hace:** Define la barra de navegación fija con acceso a las 5 rutas (`/`, `/quienes-somos`, `/proyectos`, `/clientes`, `/contacto`), el footer con accesos rápidos y WhatsApp, la base tipográfica y los fondos con degradado térmico difuminado (naranja cálido a beige + acentos en gris azulado). Parte del header, menú móvil, footer, logo SVG, botones flotantes y tokens de `public/css/styles.css` que ya existen.
- **Límites duros:** No incluir toggle de modo oscuro/claro. No usar fondos sólidos saturados que compitan con el texto. La navegación móvil nunca puede tapar el contenido ni romperse en pantallas de 390px. No cambiar el logo ni el favicon sin confirmación.
- **Cómo se ve que funciona:** Una persona navega entre las 5 páginas en desktop y celular sin saltos bruscos, con la ruta activa marcada, contraste legible en todo momento y la atmósfera visual consistente.
- **Criterio vs. determinista:** Requiere criterio la composición del degradado térmico, jerarquía tipográfica y aire visual; es determinista la resolución de rutas por `cleanUrls`, el estado activo del menú y el comportamiento del menú móvil.

### F-02 — Home de alto impacto (`/`)
- **Para qué sirve (negocio):** Generar el efecto "¡fuá, épico!" en los primeros 5 segundos y guiar al visitante hacia la sección que más le interese o directo a WhatsApp.
- **Qué hace:** Rehace `public/index.html` como portada: un Hero contundente con propuesta de valor clara + CTA principal (WhatsApp / ver proyectos), seguido de módulos breves e inteligentes que anticipan *Servicios*, *Cómo trabajamos*, *Quiénes somos*, *Proyectos destacados*, *Clientes / confianza* y un cierre de contacto, cada uno con enlace a su página completa. Puede reutilizar el copy y el mockup animado actuales si encajan con la nueva estética.
- **Límites duros:** No convertir la Home en un scroll interminable ni duplicar todo el contenido de las páginas internas. Nunca usar copy vacío de relleno. Los links de la Home ya no apuntan a anclas de la misma página cuando el contenido vive en otra ruta.
- **Cómo se ve que funciona:** Al abrir `/` se entiende al instante qué es INNA, se percibe la estética cálida/profesional y cada bloque invita con un clic limpio a profundizar en su ruta dedicada.
- **Criterio vs. determinista:** Requiere criterio la narrativa del Hero, el ritmo visual entre bloques y la densidad de información; es determinista el renderizado de previews desde `public/js/data/` y los enlaces internos.

### F-03 — Quiénes somos y Cómo trabajamos (`/quienes-somos`)
- **Para qué sirve (negocio):** Humanizar la marca y mostrar que detrás de INNA hay socios tecnológicos reales con método claro, no freelancers improvisados.
- **Qué hace:** Página nueva `public/quienes-somos.html` que amplía las secciones actuales `#quienes-somos` y `#como-trabajamos`: la visión del equipo, tarjetas limpias de los integrantes (desde `public/js/data/equipo.js`, partiendo de la presentación actual de Nahuel y Nico) y una explicación visual/interactiva del proceso de punta a punta (hoy: Escuchamos → Te proponemos → Construimos juntos → Entregamos y acompañamos).
- **Límites duros:** No incluir biografías interminables ni organigramas corporativos fríos. No hardcodear integrantes en cada HTML. No sumar fotos de personas sin que Nahuel las apruebe (las imágenes `equipo.jpg`, `nosotros-1.jpg` y `nosotros-2.jpg` existen en `public/img/` pero hoy no se usan).
- **Cómo se ve que funciona:** El visitante identifica al equipo, entiende cómo es trabajar con INNA en menos de un minuto y tiene un CTA claro al final para hablar sobre su proyecto.
- **Criterio vs. determinista:** Requiere criterio la forma inteligente de visualizar el proceso de trabajo; es determinista la lectura del listado del equipo y la estructura responsive.

### F-04 — Proyectos y demos (`/proyectos`)
- **Para qué sirve (negocio):** Demostrar capacidad real de ejecución incluso antes de acumular decenas de clientes públicos, mostrando maquetas y casos piloto con estándar de producción.
- **Qué hace:** Página nueva `public/proyectos.html` que lista proyectos y demos desde `public/js/data/proyectos.js` (con categoría, problema resuelto, solución, capturas/preview y enlace a demo si existe) y permite ver el detalle completo de cada proyecto sin saturar la vista principal.
- **Límites duros:** Todo proyecto que sea maqueta o piloto debe llevar etiqueta clara (ej. "Demo interactiva" o "Caso piloto") y nunca hacerse pasar por un cliente falso.
- **Cómo se ve que funciona:** El visitante puede explorar los proyectos, abrir el detalle de cualquiera, entender qué problema resuelve y pasar a pedir una demo similar por WhatsApp.
- **Criterio vs. determinista:** Requiere criterio la presentación visual de cada caso y su jerarquía; es determinista el filtrado/renderizado desde `public/js/data/proyectos.js` y la apertura de detalle.

### F-05 — Clientes y prueba social (`/clientes`)
- **Para qué sirve (negocio):** Tener lista la vitrina de confianza ("quiénes trabajaron con nosotros") para activar logos, rubros y testimonios reales en cuanto se cierren los primeros clientes.
- **Qué hace:** Página nueva `public/clientes.html` que renderiza la sección de clientes desde `public/js/data/clientes.js`, soportando un modo piloto elegante (rubros objetivo, estructura de casos/testimonios de muestra editables o bloque "Sumate a nuestros primeros socios") y un switch simple (`publicado: true`) para prender clientes reales sin cambiar el diseño.
- **Límites duros:** Prohibido publicar nombres de empresas o testimonios inventados como si fueran reales. Si no hay testimonios reales cargados, el diseño debe verse igualmente completo y honesto.
- **Cómo se ve que funciona:** Al editar `public/js/data/clientes.js` y agregar un cliente real con `publicado: true`, aparece automáticamente en `/clientes` y en el bloque resumen de la Home con el mismo nivel visual.
- **Criterio vs. determinista:** Requiere criterio diseñar el estado inicial/piloto para que luzca sólido y profesional sin parecer vacío; es determinista el esquema de datos y el render condicional.

### F-06 — Contacto y conversión por WhatsApp (`/contacto` + CTA global)
- **Para qué sirve (negocio):** Eliminar cualquier fricción para que un interesado escriba en el momento exacto en que se convence.
- **Qué hace:** Página nueva `public/contacto.html` que lleva la sección actual `#contacto` a una página propia: botones directos a WhatsApp con mensajes prearmados según intención (*"Quiero ver una demo"*, *"Tengo un problema en mi negocio"*, *"Consulta general"*), datos de contacto visibles y el formulario actual (nombre, email, servicio, mensaje) con su validación en cliente y apertura de WhatsApp con el texto armado. El número y los mensajes se centralizan en `public/js/data/contacto.js`.
- **Límites duros:** No depender de una base de datos propia ni de un servicio de envío de formularios, ni obligar al usuario a completar formularios largos. Mantener el número `542494371168` salvo indicación de Nahuel. El link de WhatsApp debe funcionar tanto en celular como en WhatsApp Web.
- **Cómo se ve que funciona:** Un clic en cualquiera de las opciones de WhatsApp abre el chat con el número correcto y el mensaje precargado; el formulario valida campos obligatorios y abre WhatsApp con el mensaje listo, como hoy.
- **Criterio vs. determinista:** Requiere criterio el copy persuasivo de las opciones de contacto; es determinista la generación de URLs `wa.me` codificadas y la validación del formulario.

### F-07 — Pulido de motion, auditoría de calidad y preview social
- **Para qué sirve (negocio):** Lograr la terminación de estudio de primer nivel y asegurar que el link se vea impecable al compartirlo por WhatsApp o redes.
- **Qué hace:** Aplica microinteracciones y transiciones medidas (criterio Emil Kowalski), incluidas transiciones suaves entre páginas si no afectan la carga; pasa auditoría y pulido focalizado (`/impeccable audit` y `/impeccable polish` solo en puntos detectados); y configura títulos, descripciones e imagen OpenGraph por página (hoy `og:image` es `/img/favicon.png`).
- **Límites duros:** Ninguna animación puede bloquear clics, generar lag en móvil ni ignorar `prefers-reduced-motion` (ya contemplado en `styles.css`). No activar hooks de Impeccable que reescriban el sitio sin revisión. No sumar librerías de animación externas.
- **Cómo se ve que funciona:** El sitio carga sin errores de consola en `npm run dev` y en el preview de Vercel, se siente fluido en celular y desktop, y al pegar la URL en WhatsApp muestra título, descripción e imagen de portada prolijos.
- **Criterio vs. determinista:** Requiere criterio qué animar y qué dejar quieto; es determinista el soporte de `prefers-reduced-motion`, la ausencia de errores y los meta tags OG.

## 4. FUERA DE ALCANCE (v1)
Queda explícitamente afuera de esta versión:
- Blog o sección de artículos.
- Panel de administración o CMS.
- Pagos online, carrito o pasarelas de cobro.
- Login, registro o cuentas de usuario.
- Modo oscuro / claro doble.
- Tabla de precios públicos fijos.
- Backend propio, base de datos o servicio externo de formularios.
- Migración a framework o paso de build.
- Merge de los temas de las ramas `estilo-dev` o `steampunk`.
- Multilenguaje (solo español).

## 5. Plan por fases (con entregable VISIBLE por fase)
> *Regla: una fase no termina cuando el código está escrito; termina cuando hay algo concreto para ver y probar en pantalla.*

- **Fase 0 — Base multipágina y nueva atmósfera visual (sobre el stack estático):** Sumar al repo `CLAUDE.md`, `especificacion.md` y `docs/inna-web/estado.md`; crear `docs/design-refs/` y `public/js/data/`; crear `public/quienes-somos.html`, `public/proyectos.html`, `public/clientes.html` y `public/contacto.html` (vacías, con header y footer compartidos); pasar la navegación de anclas a rutas limpias; y preparar en `:root` los tokens de la nueva estética (degradado térmico naranja → beige + grises azulados), sin borrar todavía la paleta actual hasta validar con las referencias del diseñador. El stack queda confirmado como HTML + CSS + JS estático; solo se cambia si Nahuel lo decide.
  - *Entregable visible:* Las 5 rutas navegables en `npm run dev` y en el preview de Vercel (`/quienes-somos`, `/proyectos`, `/clientes`, `/contacto` sin `.html`), con header/footer consistentes y la atmósfera visual base aplicada; la Home actual sigue funcionando.
- **Fase 1 — Home de alto impacto (`/`):** Rehacer `public/index.html` con el Hero nuevo y todos los módulos resumen (servicios, cómo trabajamos, quiénes somos, proyectos, clientes, contacto) conectados a `public/js/data/` y enlazados a sus rutas.
  - *Entregable visible:* Home completa navegable en desktop y celular con efecto "wow" y links a todas las páginas.
- **Fase 2 — Quiénes somos y Cómo trabajamos (`/quienes-somos`):** Desarrollar la historia de INNA, tarjetas del equipo desde `public/js/data/equipo.js` y visualización inteligente del proceso de trabajo, partiendo del contenido actual.
  - *Entregable visible:* Página `/quienes-somos` terminada y legible en móvil y desktop.
- **Fase 3 — Proyectos y Clientes (`/proyectos` y `/clientes`):** Implementar ambas páginas nuevas conectadas a `public/js/data/proyectos.js` y `public/js/data/clientes.js` con casos piloto/maquetas listos para reemplazar.
  - *Entregable visible:* Vitrina de proyectos con vista de detalle y página de clientes listas para activar casos reales cambiando solo el archivo de datos.
- **Fase 4 — Contacto, WhatsApp y metadatos (`/contacto`):** Llevar el contacto actual a `public/contacto.html` con intents de WhatsApp, el formulario que abre WhatsApp, número centralizado en `public/js/data/contacto.js` y metadatos OpenGraph/SEO por página.
  - *Entregable visible:* Flujo completo de contacto probado en celular y preview del link listo para compartir.
- **Fase 5 — Motion, auditoría y publicación final:** Aplicar capa de animaciones sutiles (Emil Kowalski), correr `/impeccable audit` + pulido quirúrgico, incorporar ajustes de referencias del diseñador (`docs/design-refs/`), subir el `?v=` de CSS/JS y publicar en el dominio propio en Vercel.
  - *Entregable visible:* Sitio live en el dominio oficial de INNA, auditado y sin errores en desktop y móvil.
