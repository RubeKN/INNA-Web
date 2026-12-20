# CLAUDE.md — Manual de Operaciones de INNA Web

## Qué es este proyecto
INNA Web es el sitio oficial multipágina de INNA (repo `RubeKN/INNA-Web`, hoy publicado en `nyn-web.vercel.app`), donde nos presentamos como socios tecnológicos jóvenes y profesionales para comercios y empresas.
Su objetivo principal es ser una portada de alto impacto que genere confianza inmediata al abrir el link ("¡fuá, épico!") y muestre con claridad quiénes somos, cómo trabajamos, qué construimos y quiénes trabajaron con nosotros.
Son cinco páginas: Inicio (`/`), Servicios (`/servicios`), Quiénes somos (`/quienes-somos`), Cómo trabajamos (`/como-trabajamos`) y Contacto (`/contacto`), más una página de error (`404.html`). La Home anticipa un resumen inteligente de cada una.
La conversión principal es llevar al visitante a escribirnos por WhatsApp (para pedir una demo, contarnos un problema o consultar) o dejar su mensaje en Contacto, que hoy ya abre WhatsApp con el texto armado.
Proyectos y Clientes se suman cuando haya casos reales (decisión de Nahuel, 2026-12-19). Hasta entonces, lo que INNA sabe hacer se muestra con ejemplos interactivos marcados como ejemplos. La identidad visual sale de la maqueta del diseñador y sus reglas están en `DESIGN.md`.

## Stack OBLIGATORIO
> **Estado real del repo (verificado el 2026-12-20):** sitio estático **HTML + CSS + JavaScript vanilla**, sin build, sin framework y sin dependencias npm. Todo vive en `public/`: un HTML por página, `css/styles.css`, `js/main.js` (común a todas), `js/ejemplos.js` (ejemplos interactivos de Inicio y Servicios), `js/data/`, `fonts/` e `img/`. La landing anterior, de una sola página, quedó en la rama `respaldo-landing-anterior`. `package.json` solo define `"dev": "npx --yes serve@14 public -l 3000"` y `"deploy": "npx --yes vercel --prod"`. `vercel.json` sirve `public/` (`outputDirectory: "public"`, `framework: null`, `cleanUrls: true`, `trailingSlash: false`) con headers de caché y seguridad.
- **Decisión de stack para la v1 multipágina:** **mantener el sitio estático HTML + CSS + JS vanilla en `public/`**. No migrar a Next.js, Astro, React ni Tailwind salvo decisión explícita de Nahuel registrada en `docs/inna-web/estado.md`.
  - Motivo: el deploy en Vercel ya funciona sin build, `cleanUrls: true` hace que `public/quienes-somos.html` responda en `/quienes-somos` (y lo mismo para las demás páginas), y el repo no tiene dependencias que mantener.
- **Páginas:** un archivo HTML por ruta dentro de `public/`: `index.html` (`/`), `servicios.html`, `quienes-somos.html`, `como-trabajamos.html`, `contacto.html` y `404.html`. Cuando haya casos reales se agregan `proyectos.html` y `clientes.html`. Los links internos se escriben como rutas limpias (`/quienes-somos`, sin `.html`).
- **Estilos:** CSS propio en `public/css/styles.css`, con los tokens en `:root` como única fuente de colores, tipografías, radios, sombras y curvas de easing (`--ease-out`, `--ease-in-out`). Si cambia un token, actualizar `DESIGN.md` en el mismo cambio.
- **JavaScript:** vanilla en `public/js/main.js` y `public/js/ejemplos.js` (o más archivos en `public/js/` si hace falta separar), sin librerías de animación externas.
- **Datos editables:** archivos JS en `public/js/data/` (`contacto.js` y `equipo.js`; `proyectos.js` y `clientes.js` cuando haya casos reales) cargados antes de `main.js`, para editar contenido sin tocar el markup.
- **Control de caché:** mantener el versionado por query string que ya usa el repo (`/css/styles.css?v=18`, `/js/main.js?v=18`) y subir el número en todos los HTML en cada deploy que cambie CSS o JS. Las imágenes quedan 30 días en caché: al reemplazar una, ponerle otro nombre.
- **Local:** `npm run dev` y abrir la dirección que muestra la terminal (http://localhost:3000; si ese puerto está ocupado, usa otro). Abrir el HTML directo no sirve, porque los estilos y scripts se cargan con rutas absolutas.
- **Deploy:** Vercel (Framework Preset "Other"), conectado al dominio propio de INNA cuando se apunte.

## PROHIBIDO (no usar aunque te parezca mejor)
- **Prohibido** migrar el sitio a un framework (Next.js, Astro, React, Vite, Tailwind) o agregar paso de build, bundler o dependencias npm sin decisión explícita de Nahuel registrada en `docs/inna-web/estado.md`.
- **Prohibido** volver a meter un servidor (las ramas viejas `Nahue`, `NahueNicoo`, `nicorm` y `santukaPGR` tienen un servidor Go con `static/`; en `main` se eliminó a propósito el 2026-12-02).
- **Prohibido** agregar backend propio, base de datos, ORM, autenticación, login o panel de administración / CMS (Sanity, Strapi, Contentful, WordPress).
- **Prohibido** implementar blog, pasarelas de pago online o soporte multilenguaje en esta v1.
- **Prohibido** crear modo oscuro / claro doble ni traer como base los temas de las ramas `estilo-dev` (`public/css/dev.css`) o `steampunk` (`public/css/steampunk.css`). La web mantiene una única dirección visual coherente.
- **Prohibido** usar librerías 3D pesadas (Three.js, Spline, WebGL cargado) o animaciones invasivas que ralenticen la carga o el scroll en celulares.
- **Prohibido** cambiar, duplicar o hardcodear en otros lugares el número de WhatsApp (`542494371168`), que vive solo en `public/js/data/contacto.js`, sin confirmación de Nahuel. Los enlaces lo toman de ahí con `data-wa="clave"`.
- **Prohibido** inventar clientes, logos o testimonios reales como si fueran verídicos. Todo caso piloto o ejemplo debe quedar claramente marcado como tal, en los datos y en pantalla.
- **Prohibido** borrar o reemplazar sin confirmación el logo (`logo.svg`, `isotipo.svg`, `favicon.svg`, `favicon.png` y `apple-touch-icon.png`, en `public/img/`). Es el monograma ámbar de la maqueta, definitivo por ahora.
- **Prohibido** usar bloques pesados de colores plenos saturados o patrones genéricos de "AI slop" (grillas de 3 tarjetas idénticas sin jerarquía, copy cliché tipo "eleva tu negocio al siguiente nivel", sombras excesivas). Las tres tarjetas de servicios vienen de la maqueta y se quedan.
- **Prohibido** dejar que las skills de diseño se pisen entre sí o reescriban código sin permiso.

## Jerarquía de diseño y uso de skills
Cuando haya conflicto visual o de implementación, respetar estrictamente este orden de prioridad, **sin solapamientos**:
1. **Referencias del diseñador** (`docs/design-refs/`) — prioridad #1. Después, las reglas de `especificacion.md` y las directrices de `DESIGN.md`, que explican cómo extender la maqueta a lo que no dibuja (celular, estados, movimiento, páginas nuevas). Las skills trabajan dentro de esas reglas.
2. **Taste Skill (`design-taste-frontend`):** gusto visual, tipografía, espaciado y filtro anti-genérico. No decide motion ni reescribe el sitio por auditoría.
3. **Emil Kowalski (`emil-design-eng` / `animate` / `review-animations`):** usar **solo** para animaciones, transiciones, hovers y microinteracciones. No tocar paleta, tipografía ni arquitectura.
4. **Impeccable:** usar **solo a demanda** con comandos puntuales (`/impeccable audit`, `/impeccable critique`, `/impeccable polish`). Nunca dejar hooks automáticos reescribiendo secciones completas por su cuenta. En este repo Impeccable quedó instalado **sin hooks**.

### Rutas exactas de las skills instaladas
Las copias canónicas de Taste y Emil viven en `.agents/skills/`. Claude Code las lee por symlink en `.claude/skills/`. Cursor / Grok Build las lee en `.cursor/skills/` (también symlink a `.agents/skills/`) y, en Cursor, también desde `.agents/skills/`. Impeccable tiene un build propio por herramienta.

| Skill | Rol en INNA | Copia canónica | Claude Code | Cursor / Grok Build |
| :--- | :--- | :--- | :--- | :--- |
| Taste Skill `design-taste-frontend` | Gusto visual, tipografía, espaciado, anti-genérico | `.agents/skills/design-taste-frontend/` | `.claude/skills/design-taste-frontend/` | `.cursor/skills/design-taste-frontend/` |
| Emil `emil-design-eng` | Solo movimiento / microinteracciones | `.agents/skills/emil-design-eng/` | `.claude/skills/emil-design-eng/` | `.cursor/skills/emil-design-eng/` |
| Emil `animate` | Solo movimiento / microinteracciones | `.agents/skills/animate/` | `.claude/skills/animate/` | `.cursor/skills/animate/` |
| Emil `review-animations` | Solo revisión de movimiento | `.agents/skills/review-animations/` | `.claude/skills/review-animations/` | `.cursor/skills/review-animations/` |
| Impeccable | Solo auditoría, crítica y pulido a demanda | — | `.claude/skills/impeccable/` | `.cursor/skills/impeccable/` |

Lockfile de Taste y Emil: `skills-lock.json`. No hay `.claude/settings.json` ni `.cursor/hooks.json` de Impeccable.

## Reglas de trabajo
1. **Leer memoria antes de empezar:** Al iniciar cualquier sesión, leer primero `docs/inna-web/estado.md` y `especificacion.md`. Si el trabajo toca algo visual, leer también `DESIGN.md`. Después, revisar `public/index.html`, `public/css/styles.css` y `public/js/main.js`.
2. **Trabajar por fase:** Ejecutar una sola fase a la vez según el plan de `especificacion.md`. No avanzar a la siguiente sin entregable visible confirmado en pantalla.
3. **Ramas del rediseño:** `rediseno-inna` es la rama principal del rediseño y `rediseno-pruebas` (sale de ella) es donde se desarrolla y se prueba. Los cambios pasan de `rediseno-pruebas` a `rediseno-inna` solo cuando Nahuel los aprueba. `main` es lo que está publicado: cada push a `main` se publica solo en Vercel. No tomar como base las ramas `estilo-dev`, `steampunk` ni las ramas viejas con servidor Go. Cualquier merge hacia `main` o desde esas ramas requiere confirmación de Nahuel.
4. **Verificar después de cada batch:** Tras cada bloque de cambios, levantar el sitio con `npm run dev`, revisar en el navegador cada ruta afectada (`/`, `/servicios`, `/quienes-somos`, `/como-trabajamos`, `/contacto`) sin errores en la consola, y confirmar que el formulario sigue abriendo WhatsApp con el mensaje armado. No hay build ni TypeScript que correr en este stack.
5. **Archivos críticos (pedir confirmación explícita antes de modificar):**
   - `CLAUDE.md` y `especificacion.md`
   - `vercel.json` (output, `cleanUrls`, headers de caché y seguridad)
   - `package.json` (scripts `dev` y `deploy`)
   - `public/index.html` (la Home)
   - `public/js/data/contacto.js` (número de WhatsApp) y, en `public/js/main.js`, el envío del formulario
   - Los archivos del logo en `public/img/`
   - Cualquier archivo dentro de `docs/design-refs/`
6. **Desacoplar contenido del markup:** Textos repetidos, proyectos, clientes, equipo y enlaces/mensajes de WhatsApp viven en `public/js/data/` para poder editarlos o activar casos reales en minutos sin reescribir cada HTML.
7. **Header y footer consistentes:** Como no hay componentes ni includes, el header y el footer se repiten en cada página. Mantenerlos idénticos en los 6 HTML (las 5 páginas y `404.html`) y marcar la página actual del menú con `aria-current="page"`.
8. **Responsive mobile-first:** Cada entregable visible debe revisarse tanto en desktop (1440px) como en celular (390px), ya que gran parte del tráfico llega por link directo desde WhatsApp.
9. **Actualizar memoria al cerrar:** Al terminar cada fase, actualizar `docs/inna-web/estado.md` con avance, decisiones tomadas con su motivo y notas para la próxima sesión.

## Lecciones aprendidas (NO romper)
- **Estética de degradados térmicos suaves:** La identidad se apoya en degradados difuminados cálidos (violeta, terracota, naranja, ámbar) sobre granito (`#222a35`), con el naranja como color principal. Reemplazó al azul marino + cobre + crema de la landing anterior. Los cambios se hacen desde los tokens de `:root`, nunca reemplazando la sutileza por bloques chillones de color sólido.
- **Home como anticipo, no como reemplazo:** La Home muestra un resumen atractivo de cada bloque (servicios, cómo trabajamos, quiénes somos, contacto y, cuando existan, proyectos y clientes), pero el desarrollo profundo vive en cada página dedicada.
- **No romper lo que ya funciona:** El menú móvil, las apariciones al hacer scroll (`.reveal` con IntersectionObserver), el soporte de `prefers-reduced-motion`, el botón flotante de WhatsApp, el botón "volver arriba" y el formulario que abre WhatsApp ya están resueltos en `public/js/main.js`; se reutilizan y adaptan en vez de reescribirse desde cero.
- **Transiciones con criterio:** El movimiento tiene que acompañar la navegación multipágina y las interacciones clave sin recargar ni demorar la lectura.
- **El texto sobre paisaje necesita velo:** El fondo cambia en cada punto, así que el contraste se mide sobre la captura de pantalla y en varios tamaños. Los peores casos fueron los celulares bajos y el celular acostado.
- **Halos sin `filter: blur()`:** Los focos de calor son degradados radiales. Se ven igual que el desenfoque de la maqueta y no traban el celular.
- **Al abrir WhatsApp, mostrar siempre el enlace:** `window.open` con `noopener` no avisa si el navegador lo bloqueó. Por eso, después de enviar, el formulario deja el enlace a la vista.
- *(Agregar acá nuevas lecciones a medida que avancen las fases del proyecto.)*
