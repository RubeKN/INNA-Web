# CLAUDE.md — Manual de Operaciones de INNA Web

## Qué es este proyecto
INNA Web es el sitio oficial multipágina de INNA (repo `RubeKN/INNA-Web`, hoy publicado en `nyn-web.vercel.app`), donde nos presentamos como socios tecnológicos jóvenes y profesionales para comercios y empresas.
Su objetivo principal es ser una portada de alto impacto que genere confianza inmediata al abrir el link ("¡fuá, épico!") y muestre con claridad quiénes somos, cómo trabajamos, qué construimos y quiénes trabajaron con nosotros.
Pasa de la landing actual de una sola página (anclas `#servicios`, `#quienes-somos`, `#como-trabajamos`, `#contacto`) a rutas reales (`/`, `/quienes-somos`, `/proyectos`, `/clientes`, `/contacto`), con una Home que anticipa un resumen inteligente de cada pilar.
La conversión principal es llevar al visitante a escribirnos por WhatsApp (para pedir una demo, contarnos un problema o consultar) o dejar su mensaje en Contacto, que hoy ya abre WhatsApp con el texto armado.
Los proyectos y clientes arrancan como casos piloto/maquetas desacoplados en datos editables para activar clientes reales apenas entren, sin rehacer la interfaz.

## Stack OBLIGATORIO
> **Estado real del repo (verificado el 2026-12-19 en la rama `main`):** sitio estático **HTML + CSS + JavaScript vanilla**, sin build, sin framework y sin dependencias npm. Todo vive en `public/`: `public/index.html`, `public/css/styles.css`, `public/js/main.js` y `public/img/`. `package.json` solo define `"dev": "npx --yes serve@14 public -l 3000"` y `"deploy": "npx --yes vercel --prod"`. `vercel.json` sirve `public/` (`outputDirectory: "public"`, `framework: null`, `cleanUrls: true`, `trailingSlash: false`) con headers de caché y seguridad.
- **Decisión de stack para la v1 multipágina:** **mantener el sitio estático HTML + CSS + JS vanilla en `public/`**. No migrar a Next.js, Astro, React ni Tailwind salvo decisión explícita de Nahuel registrada en `docs/inna-web/estado.md`.
  - Motivo: el deploy en Vercel ya funciona sin build, `cleanUrls: true` hace que `public/quienes-somos.html` responda en `/quienes-somos` (y lo mismo para `/proyectos`, `/clientes` y `/contacto`), y el repo no tiene dependencias que mantener.
- **Páginas:** un archivo HTML por ruta dentro de `public/`: `index.html` (`/`), `quienes-somos.html`, `proyectos.html`, `clientes.html`, `contacto.html`. Los links internos se escriben como rutas limpias (`/quienes-somos`, sin `.html`).
- **Estilos:** CSS propio en `public/css/styles.css`, con los tokens en `:root` como única fuente de colores, tipografías, radios, sombras y curva de easing (`--ease`).
- **JavaScript:** vanilla en `public/js/main.js` (o módulos ES en `public/js/` si hace falta separar), sin librerías de animación externas.
- **Datos editables:** archivos JS en `public/js/data/` (`equipo.js`, `proyectos.js`, `clientes.js`, `contacto.js`) cargados antes de `main.js`, para editar contenido sin tocar el markup.
- **Control de caché:** mantener el versionado por query string que ya usa el repo (`/css/styles.css?v=17`, `/js/main.js?v=17`) y subir el número en cada deploy que cambie CSS o JS.
- **Local:** `npm run dev` y abrir http://localhost:3000 (o abrir el HTML directo en el navegador).
- **Deploy:** Vercel (Framework Preset "Other"), conectado al dominio propio de INNA cuando se apunte.

## PROHIBIDO (no usar aunque te parezca mejor)
- **Prohibido** migrar el sitio a un framework (Next.js, Astro, React, Vite, Tailwind) o agregar paso de build, bundler o dependencias npm sin decisión explícita de Nahuel registrada en `docs/inna-web/estado.md`.
- **Prohibido** volver a meter un servidor (las ramas viejas `Nahue`, `NahueNicoo`, `nicorm` y `santukaPGR` tienen un servidor Go con `static/`; en `main` se eliminó a propósito el 2026-12-02).
- **Prohibido** agregar backend propio, base de datos, ORM, autenticación, login o panel de administración / CMS (Sanity, Strapi, Contentful, WordPress).
- **Prohibido** implementar blog, pasarelas de pago online o soporte multilenguaje en esta v1.
- **Prohibido** crear modo oscuro / claro doble ni traer como base los temas de las ramas `estilo-dev` (`public/css/dev.css`) o `steampunk` (`public/css/steampunk.css`). La web mantiene una única dirección visual coherente.
- **Prohibido** usar librerías 3D pesadas (Three.js, Spline, WebGL cargado) o animaciones invasivas que ralenticen la carga o el scroll en celulares.
- **Prohibido** cambiar, duplicar o hardcodear en varios lugares el número de WhatsApp (`542494371168`, hoy en `WHATSAPP` de `public/js/main.js` y en los links `wa.me` de `public/index.html`) sin confirmación de Nahuel.
- **Prohibido** inventar clientes, logos o testimonios reales como si fueran verídicos. Todo caso piloto debe quedar claramente marcado en `public/js/data/` como demo/piloto reemplazable.
- **Prohibido** borrar o reemplazar sin confirmación el logo SVG inline del header/footer ni `public/img/favicon.png` (monograma INNA).
- **Prohibido** usar bloques pesados de colores plenos saturados o patrones genéricos de "AI slop" (grillas de 3 tarjetas idénticas sin jerarquía, copy cliché tipo "eleva tu negocio al siguiente nivel", sombras excesivas).
- **Prohibido** dejar que las skills de diseño se pisen entre sí o reescriban código sin permiso.

## Jerarquía de diseño y uso de skills
Cuando haya conflicto visual o de implementación, respetar estrictamente este orden de prioridad, **sin solapamientos**:
1. **Referencias del diseñador** (`docs/design-refs/`) — prioridad #1. Después, las reglas de `especificacion.md`.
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
1. **Leer memoria antes de empezar:** Al iniciar cualquier sesión, leer primero `docs/inna-web/estado.md` y `especificacion.md`, y después revisar `public/index.html`, `public/css/styles.css` y `public/js/main.js`.
2. **Trabajar por fase:** Ejecutar una sola fase a la vez según el plan de `especificacion.md`. No avanzar a la siguiente sin entregable visible confirmado en pantalla.
3. **Ramas del rediseño:** `rediseno-inna` es la rama principal del rediseño y `rediseno-pruebas` (sale de ella) es donde se desarrolla y se prueba. Los cambios pasan de `rediseno-pruebas` a `rediseno-inna` solo cuando Nahuel los aprueba. Dejar `main` intacta hasta tener listo el deploy/merge. No tomar como base las ramas `estilo-dev`, `steampunk` ni las ramas viejas con servidor Go. Cualquier merge hacia `main` o desde esas ramas requiere confirmación de Nahuel.
4. **Verificar después de cada batch:** Tras cada bloque de cambios, levantar el sitio con `npm run dev`, revisar en el navegador cada ruta afectada (`/`, `/quienes-somos`, `/proyectos`, `/clientes`, `/contacto`) sin errores en la consola, y confirmar que el formulario sigue abriendo WhatsApp con el mensaje armado. No hay build ni TypeScript que correr en este stack.
5. **Archivos críticos (pedir confirmación explícita antes de modificar):**
   - `CLAUDE.md` y `especificacion.md`
   - `vercel.json` (output, `cleanUrls`, headers de caché y seguridad)
   - `package.json` (scripts `dev` y `deploy`)
   - `public/index.html` (página publicada hoy; se rehace como Home pero no se borra sin confirmar)
   - `public/js/main.js` en lo que toca al número de WhatsApp y al envío del formulario
   - `public/img/favicon.png`
   - Cualquier archivo dentro de `docs/design-refs/`
6. **Desacoplar contenido del markup:** Textos repetidos, proyectos, clientes, equipo y enlaces/mensajes de WhatsApp viven en `public/js/data/` para poder editarlos o activar casos reales en minutos sin reescribir cada HTML.
7. **Header y footer consistentes:** Como no hay componentes ni includes, el header y el footer se repiten en cada página. Mantenerlos idénticos en las 5 páginas y cambiar el estado activo del menú según la ruta.
8. **Responsive mobile-first:** Cada entregable visible debe revisarse tanto en desktop (1440px) como en celular (390px), ya que gran parte del tráfico llega por link directo desde WhatsApp.
9. **Actualizar memoria al cerrar:** Al terminar cada fase, actualizar `docs/inna-web/estado.md` con avance, decisiones tomadas con su motivo y notas para la próxima sesión.

## Lecciones aprendidas (NO romper)
- **Estética de degradados térmicos suaves:** La identidad visual buscada se apoya en atmósferas difuminadas cálidas (naranja bajando a beige) combinadas con grises azulados sutiles. La paleta actual de `main` es azul marino oscuro (`#04101f`) + cobre (`#c56a32`) + crema (`#f6f4f1`); el pasaje a la nueva estética se hace desde los tokens de `:root`, nunca reemplazando la sutileza por bloques chillones de color sólido.
- **Home como anticipo, no como reemplazo:** La Home muestra un resumen atractivo de cada bloque (servicios, quiénes somos, cómo trabajamos, proyectos, clientes, contacto), pero el desarrollo profundo vive en cada página dedicada.
- **No romper lo que ya funciona:** El menú móvil, las apariciones al hacer scroll (`.reveal` con IntersectionObserver), el soporte de `prefers-reduced-motion`, el botón flotante de WhatsApp, el botón "volver arriba" y el formulario que abre WhatsApp ya están resueltos en `main`; se reutilizan y adaptan en vez de reescribirse desde cero.
- **Transiciones con criterio:** El movimiento tiene que acompañar la navegación multipágina y las interacciones clave sin recargar ni demorar la lectura.
- *(Agregar acá nuevas lecciones a medida que avancen las fases del proyecto.)*
