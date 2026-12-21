# especificacion.md — INNA Web (v1)

## 1. Contexto del negocio y objetivos
INNA es un equipo joven de socios tecnológicos que diseña y construye soluciones digitales a medida para comercios y empresas. Esta web es nuestra vidriera oficial: el link que mandamos cuando alguien nos pregunta qué hacemos y queremos que, al abrirlo, perciba de inmediato criterio estético, solidez técnica y frescura profesional.

El objetivo comercial es doble: posicionar a INNA con una imagen memorable y convertir esa confianza en conversaciones reales por WhatsApp o contacto directo (pedir una demo, contar un problema del negocio o iniciar una consulta). La experiencia debe ser multipágina —para poder explayarse con inteligencia en qué hacemos, quiénes somos y cómo trabajamos, y más adelante en proyectos y clientes— usando la Home como portada de impacto que resume y conecta cada sección.

## 2. Arquitectura y stack

**Cómo es el sitio (publicado desde `main`, verificado el 2026-12-20):**
- **Stack:** sitio estático HTML + CSS + JavaScript vanilla, sin build, sin framework y sin dependencias npm. Todo vive en `public/`.
- **Páginas:** `index.html` (`/`), `servicios.html`, `quienes-somos.html`, `como-trabajamos.html`, `contacto.html` y `404.html`. Cada una abre con su portada de la maqueta y sigue con secciones propias.
- **Inicio:** portada con las sierras en degradado térmico y el título "Tecnología que conecta."; los tres servicios; una compra de prueba donde tienda, sistema y avisos funcionan juntos; los cuatro pasos; el equipo, y un cierre con WhatsApp.
- **Servicios:** Desarrollo web, Sistemas de gestión y Automatización. Cada uno con un ejemplo para probar: un sitio que se adapta a cada pantalla, una lista de pedidos y una regla de automatización.
- **Quiénes somos:** presentación de Nahuel y Nico (estudiantes de Ingeniería en Sistemas), con siluetas térmicas hasta tener fotos aprobadas, y qué cambia al trabajar con un equipo chico.
- **Cómo trabajamos:** cuatro pasos (Escuchamos, Diseñamos, Desarrollamos, Acompañamos), el foco de calor que sigue al puntero, qué recibe el cliente en cada etapa y preguntas frecuentes.
- **Contacto:** formulario (nombre, email, proyecto) que valida en el navegador y abre WhatsApp con el mensaje armado; tres accesos directos a WhatsApp según la intención, y qué pasa después de escribir. Desde Servicios llega con el tema ya elegido (`/contacto?servicio=sistemas`).
- **Globales:** header fijo, menú móvil, footer con navegación y WhatsApp, botón flotante de WhatsApp y botón "volver arriba".
- **Contacto real:** WhatsApp `+54 249 437-1168` (`542494371168`), definido solo en `public/js/data/contacto.js`.
- **Estilos:** `public/css/styles.css`, con los tokens en `:root`. Paleta, tipografía (Space Grotesk, servida desde `public/fonts/`), medidas, piezas y movimiento están explicados en `DESIGN.md`. Corte principal en 960 px y soporte de `prefers-reduced-motion`.
- **JavaScript:** `public/js/main.js` (menú, WhatsApp, equipo, apariciones, efectos que siguen al puntero y formulario) y `public/js/ejemplos.js` (ejemplos interactivos de Inicio y Servicios).
- **Imágenes:** paisaje por capas en `img/sierras/`, siluetas y objetos en `img/termicas/`, logo e íconos en SVG y vistas previas para compartir en `img/og/`. `equipo.jpg`, `inicio-fondo.jpg`, `inicio-fondo.svg`, `nosotros-1.jpg` y `nosotros-2.jpg` vienen de antes y no se usan.
- **SEO/OG:** título, descripción e imagen de 1200 × 630 propios en cada página. Las direcciones apuntan a `nyn-web.vercel.app` y hay que cambiarlas cuando esté el dominio propio.
- **Deploy:** `vercel.json` sirve `public/` sin build, con `cleanUrls: true` y `trailingSlash: false`, caché larga para `/img/`, revalidación para CSS/JS y headers de seguridad. Publicado en `nyn-web.vercel.app`; dominio propio pendiente de apuntar.
- **Scripts:** `npm run dev` (servidor local, puerto 3000) y `npm run deploy`.
- **Ramas:** `main` es lo publicado; `rediseno-inna` y `rediseno-pruebas` son las de trabajo. `respaldo-landing-anterior` conserva la landing anterior: una sola página con anclas, azul marino + cobre + crema, Inter y Plus Jakarta Sans. `benja` y `claude/great-davinci-6x4ap0` son idénticas a ese respaldo. `estilo-dev` (+2 commits, agrega `public/css/dev.css`, tema oscuro "dev") y `steampunk` (+1 commit, agrega `public/css/steampunk.css`) son pruebas de estilo no mergeadas. `Nahue`, `NahueNicoo`, `nicorm` y `santukaPGR` son versiones viejas (octubre/noviembre 2026) con servidor Go y carpeta `static/`, de la etapa "NyN". No hay ramas `dev` ni `desarrollo`.
- **Documentación en el repo:** `README.md`, `CLAUDE.md`, `especificacion.md`, `DESIGN.md`, `docs/inna-web/estado.md` y `docs/design-refs/`. `ARQUITECTURA.md` describe el software para comercios, no este sitio.

**Qué falta agregar:**
- Páginas **Proyectos** (`/proyectos`) y **Clientes** (`/clientes`), cuando haya casos reales. Se suman al header y al footer recién en ese momento.
- Sus datos en `public/js/data/` (`proyectos.js` y `clientes.js`), con un campo `publicado` para prender o apagar cada caso sin tocar el diseño.
- Fotos del equipo aprobadas y el tercer integrante, en `public/js/data/equipo.js`.
- Dominio propio apuntado en Vercel.

## 3. Especificación funcional

### F-01 — Arquitectura visual, navegación multipágina y layout global
- **Para qué sirve (negocio):** Dar cohesión de marca desde el primer segundo y hacer que recorrer la web se sienta fluido y propio de un estudio serio, no de una plantilla genérica.
- **Qué hace:** Define la barra de navegación fija con acceso a las 5 rutas (`/`, `/servicios`, `/quienes-somos`, `/como-trabajamos`, `/contacto`), el footer con accesos rápidos y WhatsApp, la base tipográfica y los fondos con degradado térmico difuminado (violeta, terracota, naranja y ámbar sobre granito). Parte de la maqueta del diseñador (`docs/design-refs/`) y de las directrices de `DESIGN.md`.
- **Límites duros:** No incluir toggle de modo oscuro/claro. No usar fondos sólidos saturados que compitan con el texto. La navegación móvil nunca puede tapar el contenido ni romperse en pantallas de 390px. No cambiar el logo ni el favicon sin confirmación.
- **Cómo se ve que funciona:** Una persona navega entre las 5 páginas en desktop y celular sin saltos bruscos, con la ruta activa marcada, contraste legible en todo momento y la atmósfera visual consistente.
- **Criterio vs. determinista:** Requiere criterio la composición del degradado térmico, jerarquía tipográfica y aire visual; es determinista la resolución de rutas por `cleanUrls`, el estado activo del menú y el comportamiento del menú móvil.

### F-02 — Home de alto impacto (`/`)
- **Para qué sirve (negocio):** Generar el efecto "¡fuá, épico!" en los primeros 5 segundos y guiar al visitante hacia la sección que más le interese o directo a WhatsApp.
- **Qué hace:** `public/index.html` es la portada: un Hero contundente con propuesta de valor clara + CTA principal, seguido de módulos breves e inteligentes que anticipan *Servicios*, una *compra de prueba* interactiva, *Cómo trabajamos*, *Quiénes somos* y un cierre de contacto, cada uno con enlace a su página completa. Cuando existan, suma *Proyectos destacados* y *Clientes*.
- **Límites duros:** No convertir la Home en un scroll interminable ni duplicar todo el contenido de las páginas internas. Nunca usar copy vacío de relleno. Los links de la Home ya no apuntan a anclas de la misma página cuando el contenido vive en otra ruta.
- **Cómo se ve que funciona:** Al abrir `/` se entiende al instante qué es INNA, se percibe la estética cálida/profesional y cada bloque invita con un clic limpio a profundizar en su ruta dedicada.
- **Criterio vs. determinista:** Requiere criterio la narrativa del Hero, el ritmo visual entre bloques y la densidad de información; es determinista el renderizado de previews desde `public/js/data/` y los enlaces internos.

### F-03 — Quiénes somos (`/quienes-somos`) y Cómo trabajamos (`/como-trabajamos`)
- **Para qué sirve (negocio):** Humanizar la marca y mostrar que detrás de INNA hay socios tecnológicos reales con método claro, no freelancers improvisados.
- **Qué hace:** Son dos páginas, como en la maqueta. `public/quienes-somos.html` muestra la visión del equipo y los integrantes (desde `public/js/data/equipo.js`). `public/como-trabajamos.html` explica el proceso de punta a punta (Escuchamos → Diseñamos → Desarrollamos → Acompañamos), qué recibe el cliente en cada etapa y las preguntas frecuentes.
- **Límites duros:** No incluir biografías interminables ni organigramas corporativos fríos. No hardcodear integrantes en cada HTML. No sumar fotos de personas sin que Nahuel las apruebe (las imágenes `equipo.jpg`, `nosotros-1.jpg` y `nosotros-2.jpg` existen en `public/img/` pero hoy no se usan).
- **Cómo se ve que funciona:** El visitante identifica al equipo, entiende cómo es trabajar con INNA en menos de un minuto y tiene un CTA claro al final para hablar sobre su proyecto.
- **Criterio vs. determinista:** Requiere criterio la forma inteligente de visualizar el proceso de trabajo; es determinista la lectura del listado del equipo y la estructura responsive.

### F-04 — Proyectos y demos (`/proyectos`) — *postergada hasta tener casos reales*
- **Para qué sirve (negocio):** Demostrar capacidad real de ejecución incluso antes de acumular decenas de clientes públicos, mostrando maquetas y casos piloto con estándar de producción.
- **Qué hace:** Página nueva `public/proyectos.html` que lista proyectos y demos desde `public/js/data/proyectos.js` (con categoría, problema resuelto, solución, capturas/preview y enlace a demo si existe) y permite ver el detalle completo de cada proyecto sin saturar la vista principal.
- **Límites duros:** Todo proyecto que sea maqueta o piloto debe llevar etiqueta clara (ej. "Demo interactiva" o "Caso piloto") y nunca hacerse pasar por un cliente falso.
- **Cómo se ve que funciona:** El visitante puede explorar los proyectos, abrir el detalle de cualquiera, entender qué problema resuelve y pasar a pedir una demo similar por WhatsApp.
- **Criterio vs. determinista:** Requiere criterio la presentación visual de cada caso y su jerarquía; es determinista el filtrado/renderizado desde `public/js/data/proyectos.js` y la apertura de detalle.

### F-05 — Clientes y prueba social (`/clientes`) — *postergada hasta tener casos reales*
- **Para qué sirve (negocio):** Tener lista la vitrina de confianza ("quiénes trabajaron con nosotros") para activar logos, rubros y testimonios reales en cuanto se cierren los primeros clientes.
- **Qué hace:** Página nueva `public/clientes.html` que renderiza la sección de clientes desde `public/js/data/clientes.js`, soportando un modo piloto elegante (rubros objetivo, estructura de casos/testimonios de muestra editables o bloque "Sumate a nuestros primeros socios") y un switch simple (`publicado: true`) para prender clientes reales sin cambiar el diseño.
- **Límites duros:** Prohibido publicar nombres de empresas o testimonios inventados como si fueran reales. Si no hay testimonios reales cargados, el diseño debe verse igualmente completo y honesto.
- **Cómo se ve que funciona:** Al editar `public/js/data/clientes.js` y agregar un cliente real con `publicado: true`, aparece automáticamente en `/clientes` y en el bloque resumen de la Home con el mismo nivel visual.
- **Criterio vs. determinista:** Requiere criterio diseñar el estado inicial/piloto para que luzca sólido y profesional sin parecer vacío; es determinista el esquema de datos y el render condicional.

### F-06 — Contacto y conversión por WhatsApp (`/contacto` + CTA global)
- **Para qué sirve (negocio):** Eliminar cualquier fricción para que un interesado escriba en el momento exacto en que se convence.
- **Qué hace:** `public/contacto.html` ofrece botones directos a WhatsApp con mensajes prearmados según intención (*"Quiero ver una demo"*, *"Tengo un problema en mi negocio"*, *"Consulta general"*), datos de contacto visibles y el formulario de la maqueta (nombre, email, proyecto) con su validación en cliente y apertura de WhatsApp con el texto armado. Si la visita llega desde un servicio, el tema ya viene elegido. El número y los mensajes se centralizan en `public/js/data/contacto.js`.
- **Límites duros:** No depender de una base de datos propia ni de un servicio de envío de formularios, ni obligar al usuario a completar formularios largos. Mantener el número `542494371168` salvo indicación de Nahuel. El link de WhatsApp debe funcionar tanto en celular como en WhatsApp Web.
- **Cómo se ve que funciona:** Un clic en cualquiera de las opciones de WhatsApp abre el chat con el número correcto y el mensaje precargado; el formulario valida campos obligatorios y abre WhatsApp con el mensaje listo, como hoy.
- **Criterio vs. determinista:** Requiere criterio el copy persuasivo de las opciones de contacto; es determinista la generación de URLs `wa.me` codificadas y la validación del formulario.

### F-07 — Pulido de motion, auditoría de calidad y preview social
- **Para qué sirve (negocio):** Lograr la terminación de estudio de primer nivel y asegurar que el link se vea impecable al compartirlo por WhatsApp o redes.
- **Qué hace:** Aplica microinteracciones y transiciones medidas (criterio Emil Kowalski), incluidas transiciones suaves entre páginas si no afectan la carga; pasa auditoría y pulido focalizado (`/impeccable audit` y `/impeccable polish` solo en puntos detectados); y configura títulos, descripciones e imagen OpenGraph por página.
- **Límites duros:** Ninguna animación puede bloquear clics, generar lag en móvil ni ignorar `prefers-reduced-motion` (ya contemplado en `styles.css`). No activar hooks de Impeccable que reescriban el sitio sin revisión. No sumar librerías de animación externas.
- **Cómo se ve que funciona:** El sitio carga sin errores de consola en `npm run dev` y en el preview de Vercel, se siente fluido en celular y desktop, y al pegar la URL en WhatsApp muestra título, descripción e imagen de portada prolijos.
- **Criterio vs. determinista:** Requiere criterio qué animar y qué dejar quieto; es determinista el soporte de `prefers-reduced-motion`, la ausencia de errores y los meta tags OG.

### F-08 — Servicios (`/servicios`)
- **Para qué sirve (negocio):** Que un comerciante entienda qué puede resolver con INNA sin leer tecnicismos, y pruebe cómo se sentiría tenerlo.
- **Qué hace:** `public/servicios.html` presenta los tres servicios de la maqueta (Desarrollo web, Sistemas de gestión, Automatización). Cada uno explica qué incluye, ofrece un ejemplo para tocar y lleva a Contacto con el tema elegido.
- **Límites duros:** Los ejemplos dicen que son ejemplos, no guardan ni envían nada y no usan nombres de clientes. No publicar listas de precios de los servicios.
- **Cómo se ve que funciona:** La persona prueba los tres ejemplos en celular y en desktop, entiende la diferencia entre los servicios y llega a Contacto con su tema cargado.
- **Criterio vs. determinista:** Requiere criterio elegir ejemplos que un comercio reconozca como propios; son deterministas los cálculos de los ejemplos y el enlace con el servicio elegido.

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
>
> El avance de cada fase se lleva en `docs/inna-web/estado.md`. Las fases 0, 1, 2 y 4 se hicieron juntas por pedido de Nahuel el 2026-12-19; la 3 espera casos reales.

- **Fase 0 — Base multipágina y nueva atmósfera visual (sobre el stack estático):** Sumar al repo `CLAUDE.md`, `especificacion.md` y `docs/inna-web/estado.md`; crear `docs/design-refs/` y `public/js/data/`; crear las páginas con header y footer compartidos; pasar la navegación de anclas a rutas limpias; y preparar en `:root` los tokens de la nueva estética a partir de la maqueta. El stack queda confirmado como HTML + CSS + JS estático; solo se cambia si Nahuel lo decide.
  - *Entregable visible:* Las 5 rutas navegables en `npm run dev` y en el preview de Vercel (`/servicios`, `/quienes-somos`, `/como-trabajamos`, `/contacto` sin `.html`), con header/footer consistentes y la atmósfera visual base aplicada.
- **Fase 1 — Home de alto impacto (`/`):** Rehacer `public/index.html` con el Hero nuevo y los módulos resumen (servicios, compra de prueba, cómo trabajamos, quiénes somos, contacto) conectados a `public/js/data/` y enlazados a sus rutas.
  - *Entregable visible:* Home completa navegable en desktop y celular con efecto "wow" y links a todas las páginas.
- **Fase 2 — Servicios, Quiénes somos y Cómo trabajamos:** Desarrollar los tres servicios con sus ejemplos, la historia de INNA, los integrantes desde `public/js/data/equipo.js` y la visualización inteligente del proceso de trabajo.
  - *Entregable visible:* Páginas `/servicios`, `/quienes-somos` y `/como-trabajamos` terminadas y legibles en móvil y desktop.
- **Fase 3 — Proyectos y Clientes (`/proyectos` y `/clientes`), cuando haya casos reales:** Implementar ambas páginas nuevas conectadas a `public/js/data/proyectos.js` y `public/js/data/clientes.js`, a partir de un diseño del diseñador.
  - *Entregable visible:* Vitrina de proyectos con vista de detalle y página de clientes listas para activar casos reales cambiando solo el archivo de datos.
- **Fase 4 — Contacto, WhatsApp y metadatos (`/contacto`):** Página de contacto con intents de WhatsApp, el formulario que abre WhatsApp, número centralizado en `public/js/data/contacto.js` y metadatos OpenGraph/SEO por página.
  - *Entregable visible:* Flujo completo de contacto probado en celular y preview del link listo para compartir.
- **Fase 5 — Motion, auditoría y publicación final:** Aplicar capa de animaciones sutiles (Emil Kowalski), correr `/impeccable audit` + pulido quirúrgico, incorporar ajustes de referencias del diseñador (`docs/design-refs/`), subir el `?v=` de CSS/JS y publicar en el dominio propio en Vercel.
  - *Entregable visible:* Sitio live en el dominio oficial de INNA, auditado y sin errores en desktop y móvil.
