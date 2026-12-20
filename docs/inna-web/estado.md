# Estado del Proyecto — INNA Web

> **INSTRUCCIÓN OBLIGATORIA:** Leer este archivo completo al arrancar TODA sesión antes de tocar código, y actualizarlo al cerrar cada fase (estado, decisiones nuevas con su motivo y notas para la próxima sesión).

## Fase actual
**Fase 0 — Base multipágina y nueva atmósfera visual (sobre el stack estático)** *(en curso)*.
La base de contexto, estructura y skills ya está en la rama `rediseno-inna`. Falta el entregable visible de Fase 0: 4 páginas nuevas, navegación por rutas limpias y tokens de la nueva atmósfera. El sitio publicado en `public/` todavía no se tocó.
El diagnóstico del repo se hizo el 2026-12-19 (ver "Estado real del repo" abajo).

## Estado real del repo (`RubeKN/INNA-Web`)
- Sitio estático HTML + CSS + JS vanilla en `public/`, sin build ni dependencias. Vercel sirve `public/` con `cleanUrls: true`. Publicado en `nyn-web.vercel.app`.
- En `main` (revisado el 2026-12-19) sigue la landing de una sola página (`public/index.html`) con anclas: Hero, Servicios, Quiénes somos, Cómo trabajamos y Contacto. No existen `/proyectos` ni `/clientes`, ni páginas separadas. Ese `public/` no se modificó en el commit de base del rediseño.
- Paleta actual: azul marino oscuro + cobre + crema; tipografías Inter y Plus Jakarta Sans. La nueva estética (degradados térmicos naranja → beige + grises azulados) todavía no está aplicada.
- WhatsApp: `+54 249 437-1168`. El formulario de contacto abre WhatsApp con el mensaje armado.
- En `rediseno-inna` ya están `CLAUDE.md`, `especificacion.md`, `docs/inna-web/estado.md`, `docs/design-refs/` y las 3 skills de diseño.
- Ramas: `rediseno-inna` es la principal del rediseño y `rediseno-pruebas` es donde se desarrolla y se prueba. `main` queda intacta hasta tener listo el deploy/merge. `benja` y `claude/great-davinci-6x4ap0` son idénticas a `main`. `estilo-dev` y `steampunk` son pruebas de estilo no mergeadas. `Nahue`, `NahueNicoo`, `nicorm` y `santukaPGR` son versiones viejas con servidor Go.

## Skills de diseño instaladas (rutas exactas)
Jerarquía sin solapamientos: `docs/design-refs/` → `especificacion.md` → Taste Skill → Emil Kowalski **solo para movimiento** → Impeccable **solo a demanda**.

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
| Fase 0 | Docs en el repo, 4 páginas nuevas vacías, navegación por rutas limpias y tokens de la nueva atmósfera | 5 rutas navegables con degradado térmico base | En curso (docs, `docs/design-refs/` y skills listas; falta el entregable visible) | 2026-12-20 |
| Fase 1 | Home de alto impacto (`/`) rehaciendo `public/index.html` | Portada completa con resumen de cada sección en desktop y móvil | Pendiente | — |
| Fase 2 | Quiénes somos y Cómo trabajamos (`/quienes-somos`) | Página de equipo + flujo visual de trabajo | Pendiente | — |
| Fase 3 | Proyectos y Clientes (`/proyectos`, `/clientes`) | Vitrina de pilotos/maquetas y clientes editables desde `public/js/data/` | Pendiente | — |
| Fase 4 | Contacto, WhatsApp y SEO/OpenGraph (`/contacto`) | Flujo de contacto con intents de WhatsApp y preview social | Pendiente | — |
| Fase 5 | Motion (Emil Kowalski), auditoría (Impeccable) y deploy final | Web live en dominio propio en Vercel | Pendiente | — |

## Definiciones de done por agente
*(Vacía por ahora — completar si se incorporan subagentes o roles específicos por fase.)*

## Decisiones tomadas (con su motivo)
- **Arquitectura multipágina real (`/`, `/quienes-somos`, `/proyectos`, `/clientes`, `/contacto`) en lugar de one-page:** Permite explayarse con claridad en cada pilar sin saturar la Home, que queda como portada de impacto y resumen.
- **Mantener el stack estático HTML + CSS + JS vanilla de `main` (recomendado el 2026-12-19; confirmar con Nahuel):** El repo ya está deployado así en Vercel sin build, `cleanUrls: true` permite rutas limpias con un HTML por página, y no hay dependencias que mantener. Nahuel dijo que no tiene restricción de stack, así que una migración a framework solo se hace si él la pide.
- **Deploy en Vercel con dominio propio y sin backend/CMS en v1:** Reduce fricción, costos fijos y mantenimiento; el objetivo es una web corporativa impecable, rápida y fácil de iterar.
- **`rediseno-inna` como rama principal del rediseño y `rediseno-pruebas` para probar (decidido por Nahuel el 2026-12-19):** Permite experimentar sin ensuciar la versión aprobada; los cambios pasan a `rediseno-inna` solo cuando Nahuel los aprueba. `main` se deja intacta hasta tener listo el deploy/merge. Las ramas `estilo-dev` y `steampunk` son pruebas de estilo alternativas y las viejas tienen servidor Go; no representan la dirección actual.
- **Estética única con degradados térmicos difuminados (naranja cálido → beige + grises azulados) y sin modo oscuro/claro doble:** Mantiene coherencia visual joven y profesional, evita duplicar trabajo de diseño y respeta la dirección que ya se trabaja con el diseñador gráfico.
- **Casos y clientes piloto desacoplados en `public/js/data/`:** Permite ver la estructura terminada desde el día 1 y habilitar clientes/testimonios reales en minutos sin inventar prueba social falsa. Se usa JS y no TypeScript porque el stack no tiene build.
- **Fuera de alcance explícito en v1 (blog, admin, pagos, login, modo oscuro/claro):** Protege el foco para lanzar rápido con terminaciones de alto nivel.
- **Jerarquía estricta de skills (`docs/design-refs/` → `especificacion.md` → Taste Skill → Emil Kowalski solo motion → Impeccable solo bajo comando):** Evita que las tres skills de diseño se contradigan o sobreescriban la identidad de INNA. Impeccable queda sin hooks automáticos.

## Pendientes para confirmar con Nahuel
- Confirmar que se mantiene el stack estático (recomendado) o si prefiere migrar a un framework.
- Pasar las referencias/plantillas del diseñador para `docs/design-refs/` y definir los colores concretos del degradado térmico.
- Confirmar si se mantienen el logo SVG actual y el número de WhatsApp.
- Confirmar qué dominio propio se va a apuntar en Vercel.

## Notas de sesión
- **Sesión 0 (2026-12-18):** Se definieron `CLAUDE.md`, `especificacion.md` y `docs/inna-web/estado.md` sin haber visto el repo (asumían Next.js + TypeScript + Tailwind y `src/data/*.ts`).
- **Sesión 0b (2026-12-19):** Se inspeccionó `RubeKN/INNA-Web` por GitHub y se adaptaron los 3 archivos al stack real (estático, `public/`, datos en `public/js/data/`) y a lo que ya está construido.
- **Sesión 1 (2026-12-20):** Se subió la base del rediseño a `rediseno-inna`: `CLAUDE.md`, `especificacion.md`, `docs/inna-web/estado.md`, `docs/design-refs/README.md` y las skills Taste, Emil Kowalski (solo las 3 de movimiento) e Impeccable sin hooks. No se modificó `public/index.html`, `public/css/styles.css` ni `public/js/main.js`.
- **Próximo paso:** Ejecutar el resto de la **Fase 0** en `rediseno-pruebas`: crear `public/js/data/`, las 4 páginas nuevas con header/footer compartidos, pasar la navegación a rutas limpias y preparar tokens de la nueva atmósfera, sin romper la Home actual.
