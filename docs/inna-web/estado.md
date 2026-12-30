# Estado del Proyecto — INNA Web

> **INSTRUCCIÓN OBLIGATORIA:** Leer este archivo completo al arrancar TODA sesión antes de tocar código, y actualizarlo al cerrar cada fase (estado, decisiones nuevas con su motivo y notas para la próxima sesión).

## Fase actual
**Rediseño aprobado por Nahuel y publicado en `nyn-web.vercel.app` el 2026-12-20.** Las fases 0, 1, 2 y 4 se hicieron juntas porque Nahuel lo pidió así el 2026-12-19; la regla de una fase por vez sigue valiendo para lo que viene.
El 2026-12-20 a la noche se sumaron los fondos térmicos en todas las secciones, las ondas de Cómo trabajamos y los retratos nuevos, y se publicó (sesión 3).
Está en `rediseno-pruebas`, `rediseno-inna` y `main`. La fase 3 (Proyectos y Clientes) espera casos reales. De la fase 5 falta el dominio propio.
**Versión del recorrido publicada (2026-12-28):** Nahuel la aprobó y pasó a `main`. Se ve en `www.inna.com.ar`. Textos nuevos y un solo fondo continuo por página. Ver la sección del recorrido más abajo.

## Estado real del repo (`RubeKN/INNA-Web`)
- Sitio estático HTML + CSS + JS vanilla en `public/`, sin build ni dependencias. Vercel sirve `public/` con `cleanUrls: true`. Publicado en `nyn-web.vercel.app` desde `main`.
- 5 páginas (`/`, `/servicios`, `/quienes-somos`, `/como-trabajamos`, `/contacto`) más `404.html`, según la maqueta de Figma en escritorio y con versión propia de celular.
- Estética: degradados térmicos sobre granito, naranja como color principal, Space Grotesk servida desde el repo y logo ámbar. Cada sección tiene un fondo térmico de `public/img/fondos/` y hay una sola sección clara (arena). Todo explicado en `DESIGN.md`.
- Contacto oficial, definido solo en `public/js/data/contacto.js`: email `INNA.tandil@gmail.com`, WhatsApp/teléfono `+54 9 249 437-1168` y `+54 9 2267 63-4181`, Instagram `@estudio.inna`. El formulario de contacto abre WhatsApp con el mensaje armado; por defecto manda a `+54 9 2267 63-4181` y deja elegir `+54 9 249 437-1168`.
- Peso medido en la primera visita (antes de los fondos nuevos): Inicio 167 KB, Servicios 100 KB, Contacto 54 KB. Los fondos nuevos pesan entre 18 y 77 KB cada uno y se cargan al bajar, salvo el de la portada.
- Ramas: `rediseno-inna` es la principal del rediseño y `rediseno-pruebas` es donde se desarrolla y se prueba. `main` es lo publicado. `respaldo-landing-anterior` guarda la landing vieja; `benja` y `claude/great-davinci-6x4ap0` son idénticas a ese respaldo. `estilo-dev` y `steampunk` son pruebas de estilo no mergeadas. `Nahue`, `NahueNicoo`, `nicorm` y `santukaPGR` son versiones viejas con servidor Go.

## Publicación y respaldo
- **Cómo se publica:** cada push a `main` se publica solo en `www.inna.com.ar` (`inna.com.ar` lleva ahí) y en `nyn-web.vercel.app`.
- **Respaldo de la web anterior al recorrido:** la rama `respaldo-web-2026-12-28` guarda, tal cual, lo que estuvo en línea hasta el 2026-12-28. Para volver: los mismos pasos de abajo, con `--source=origin/respaldo-web-2026-12-28`.
- **Otras ramas:** los push a otras ramas generan vistas previas.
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

## Rama `recorrido`: un solo fondo por página (2026-12-28)
- **Qué es:** pedido de Nahuel. Una versión alternativa que sale de `main`. Cada página lleva un único dibujo vertical que baja de la cumbre a la puerta del negocio, y los textos se reescribieron para que digan lo mismo que muestra el fondo. Los textos, etapa por etapa, están en `docs/inna-web/recorrido.md`.
- **Decisiones de Nahuel:** las figuras no se cortan entre secciones, se estiran; el color del estilo térmico al máximo sin perder seriedad; Tandil como guiño; sin plazos ni precios; Trabajos hecha pero escondida, sin ningún proyecto cargado.
- **Cómo funciona el fondo:** cada sección trae un `.tramo` con su pedazo del dibujo (`public/img/recorrido/`, AVIF y WebP, versión de escritorio y de celular). La imagen se estira con la sección (`object-fit: fill`) y en las uniones encaja justo con la siguiente. El grano lo pone el CSS. Los tramos `puerta` y `pie` son los mismos en Inicio, Servicios, Quiénes somos y Cómo trabajamos.
- **Qué es real:** el horizonte de Inicio, Quiénes somos y Trabajos es el perfil de las sierras visto desde el centro de Tandil, y las curvas de nivel de Inicio son las del relieve al sur de la ciudad (datos de elevación públicos, con la altura exagerada para que se lea).
- **Archivos nuevos:** `css/recorrido.css` (capa sobre `estudio.css`), `js/recorrido.js` (la gota que baja por el hilo, las ondas de la compra de prueba y el interruptor de Trabajos), `js/data/hilos.js` (por dónde pasa el hilo; lo genera el programa que dibuja los fondos), `js/data/trabajos.js`, `trabajos.html` e `img/og/recorrido-*.jpg`.
- **Las gotas:** en Inicio baja una por cada hilo (ventas, stock y pedidos). Donde los hilos se tocan se unen en una sola, que crece y sigue hasta la puerta (pedido de Nahuel, 2026-12-28).
- **Trabajos:** se prende en `js/data/trabajos.js` (`visible: true` y al menos un proyecto con `publicado: true`). Apagada no aparece en Inicio, ni en el menú ni en el pie, y `/trabajos` lleva a Inicio. Para mirarla: `/trabajos?ver=borrador`.
- **Trabajos prendida con Cumbre (2026-12-29):** pedido de Nahuel. Primer trabajo cargado: Cumbre (`cumbre.inna.com.ar`), un plan de carrera para Ingeniería de Sistemas que hizo INNA. Es un proyecto propio, no de un cliente, y el texto lo dice. La captura está en `public/img/trabajos/cumbre.webp` (800 × 1000): sale de Cumbre corrida en local a 800 × 1000 con un avance de ejemplo (dos años aprobados), sin el encabezado y con aire arriba para que el arco de la ventana no corte texto. Cada ventana con enlace muestra ahora la dirección del sitio con la flecha, brilla más al pasar el mouse y tiene foco visible. Con un solo trabajo, en el celular la ventana va a la derecha para no quedar sobre el hilo de luz del fondo de Inicio. La chispa se esconde detrás de las ventanas. `?v=` a 32.
- **Tableta y celular acostado (600 a 959 px):** usan el dibujo de celular, estirado; por eso las piedras y las columnas de texto de los pasos crecen con el ancho. La página de error es la excepción: usa el de escritorio, para no deformar la piedra. La letra chica que puede quedar sobre algo encendido lleva una sombra oscura (`--halo`).
- **El dibujo esquiva el texto:** los hilos pasan por los huecos entre columnas y, en el celular, por los bordes. Si se agrega un texto donde hoy pasa un hilo, conviene mover el hilo y no taparlo, porque taparlo deja un corte a la vista.
- **Si cambia un texto:** el fondo se estira solo. Si cambia mucho el alto o la columna de una sección, conviene volver a dibujar ese tramo. El programa que los dibuja está en el repo privado del estilo.
- **Peso de los fondos (AVIF):** Inicio 390 KB en escritorio y 472 KB en celular; las demás, entre 40 y 330 KB. Se cargan al bajar, salvo el de la portada.
- **Para medir el contraste:** no alcanza con una captura de página entera, porque a veces sale antes de que carguen los fondos y todo parece legible. Hay que esperar a que se decodifiquen y capturar pantalla por pantalla.
- **No cambia:** datos de contacto, logo, `vercel.json`, `package.json`, `styles.css`, `estudio.css`, `main.js` ni `ejemplos.js`.
- *Comprobado (Chromium):* siete páginas en catorce tamaños, de 320 a 2560 px, celular acostado incluido: sin desbordes ni errores de consola. Contraste de cada renglón medido sobre la captura en ocho tamaños, de 360 a 1920 px, con tableta y celular acostado: solo quedan bajo el mínimo un rótulo de la página de error con el celular acostado y dos de Trabajos, que está escondida. Las respuestas de las preguntas frecuentes, medidas abiertas. Formulario, compra de prueba, enlaces de WhatsApp, versión sin JavaScript y con menos movimiento.
- *Sin comprobar:* Safari, Firefox y celulares reales; la fluidez de la gota en un teléfono de gama baja.

## Pendientes para confirmar con Nahuel
- **Recorrido:** ya reemplazó a la versión anterior. Falta pasar sus reglas a `DESIGN.md`.
- **Proyectos de Vercel repetidos:** decidir si se desconectan `ny-n-web`, `ny-n-web-xt1f` e `inna-web`, para que no consuman el límite de `nyn-web`.
- **Tercer integrante en la portada:** el lugar de la maqueta sigue preparado en `equipo` (`Integrante 03`, `publicado: false`). Benjamín entra como colaborador en `/quienes-somos`, no como fundador de Inicio.
- **Fotos del equipo:** Nahuel, Nico y Benjamín ya tienen foto. Si más adelante hay verticales de 600 × 720 px o más, conviene reemplazarlas con otro nombre de archivo.
- **Lista de servicios:** confirmar que INNA ofrece todo lo que se menciona en `/servicios` (turnos y agenda, reportes, avisos, planillas y mensajes automáticos).
- **Diseñador:** pedirle que revise la versión de celular y, cuando haya casos, las pantallas de Proyectos y Clientes.
- **Dominio propio:** resuelto. Es `www.inna.com.ar` y los HTML ya lo usan en las vistas previas para compartir (2026-12-28). `CLAUDE.md` y `especificacion.md` todavía nombran `nyn-web.vercel.app`: cambiarlos pide confirmación.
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
- **Sesión 7 (2026-12-23):** Nahuel pidió aplicar los datos de contacto oficiales. Quedaron visibles en `/contacto` y en el pie de las 6 páginas: `INNA.tandil@gmail.com`, los dos teléfonos con enlace para llamar y para WhatsApp, e Instagram `@estudio.inna`. El primer número de WhatsApp pasó a incluir el 9 (`5492494371168`). El formulario deja elegir a cuál de los dos WhatsApp mandar. Se sumó JSON-LD de `ProfessionalService` en todas las páginas. `?v=` a 26.
  - *Motivo:* un solo archivo de datos (`contacto.js`) sigue siendo la fuente; el HTML trae los enlaces reales para que se vean sin JavaScript y el JS los reescribe desde ahí.
  - *Comprobado:* Chrome headless a 1440 y 390 en `/contacto` y en el pie de Inicio y Servicios: email, los dos teléfonos, WhatsApp e Instagram visibles, sin desborde ni errores de consola. El formulario abre WhatsApp al número elegido y deja el enlace a la vista. Las cinco rutas y la de error cargan.
- **Sesión 7b (2026-12-23):** Antes de mergear, Nahuel pidió que el formulario mande por defecto a `+54 9 2267 63-4181`. Esa opción queda marcada y primera; `+54 9 249 437-1168` sigue disponible. Los CTA y el botón flotante siguen en el 249. `?v=` a 27.
  - *Comprobado:* Chrome headless en `/contacto`: el envío por defecto abre `wa.me/5492267634181`; al elegir el otro número abre `wa.me/5492494371168`. El enlace de respaldo coincide. Sin errores de consola.
- **Sesión 8 (2026-12-28):** rama `recorrido`: textos nuevos, fondos continuos, puerta de WhatsApp, vidriera en Contacto, piedras, piezas de las tarjetas, página de error y Trabajos escondida. `?v=` a 29 en esa rama.
- **Para la próxima sesión:**
  - En `recorrido` son 7 HTML (se suma `trabajos.html`) y la versión es `?v=32`.
  - **Trabajos (2026-12-29):** ya está prendida, con Cumbre. Para sumar otro: captura vertical de 800 × 1000 en `public/img/trabajos/`, con el texto importante fuera del 25 % de arriba (el arco lo recorta en las esquinas), y una entrada en `js/data/trabajos.js`. Con dos o más, la regla del celular para un solo trabajo deja de aplicarse sola.
  - **Nombres en los teléfonos (2026-12-29):** pedido de Nahuel. El `2267` es de Nahuel y el `249` de Nicolás. Salen de `nombre` en `js/data/contacto.js` y se ven en Contacto, en el formulario y en el pie.
  - **Corrimiento al costado en celulares (corregido, 2026-12-28):** el halo de la gota pegada al borde ensanchaba la página y se podía deslizar a la derecha. `overflow-x: clip` en `body` no alcanza, porque el navegador se lo pasa a la ventana. Las gotas van en la capa `.gotas`, que recorta. Todo adorno que se mueva cerca del borde tiene que ir adentro de una capa que recorte, y se prueba deslizando al costado en modo celular.
  - El header y el footer están repetidos en 6 HTML. Al cambiar uno, cambiar todos.
  - Al tocar CSS o JS, subir `?v=27` en todos los HTML con buscar y reemplazar.
  - Si el puerto 3000 está ocupado, usar `npx serve@14 public -l 4321`.
  - Las imágenes térmicas, los fondos de `img/fondos/`, los retratos y las vistas previas se generaron con scripts que no están en el repo. Para cambiar un fondo, reemplazar la imagen con otro nombre (caché de 30 días). Si cambia el título de una portada, hay que rehacer su imagen en `public/img/og/`.
- **Próximo paso:** Probar en un iPhone y un Android reales, y definir el dominio propio.
