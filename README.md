# INNA · Sitio web

Sitio de **INNA**: desarrollo web, sistemas de gestión y automatización.

Es un sitio estático (HTML + CSS + JS, sin build ni backend). Todo vive en `public/`:

```
public/
├── index.html              /
├── servicios.html          /servicios
├── quienes-somos.html      /quienes-somos
├── como-trabajamos.html    /como-trabajamos
├── contacto.html           /contacto
├── 404.html
├── css/
│   ├── styles.css          base
│   └── rubeka.css          capa visual de esta rama
├── js/
│   ├── data/               WhatsApp y equipo: lo que se edita seguido
│   ├── main.js             común a todas las páginas
│   ├── mosaico.js          mosaico térmico animado
│   ├── cuevas.js           cavernas y ámbares de Inicio
│   ├── tesoro.js           el ámbar grande del cierre de Inicio
│   ├── tienda.js           compra de muestra de Inicio
│   └── ejemplos.js         ejemplos interactivos de Inicio y Servicios
├── fonts/
└── img/
```

## Correr en local

Necesitás Node.js instalado:

```bash
npm run dev
```

y abrí la dirección que muestra la terminal (http://localhost:3000, u otra si ese puerto está ocupado).

## Cambios frecuentes

- **Email, teléfonos, WhatsApp, Instagram y mensajes:** `public/js/data/contacto.js`. Todos los botones, el pie y el formulario los toman de ahí.
- **Integrantes y fotos:** `public/js/data/equipo.js`.
- **Colores, tipografía y medidas:** `:root`, al principio de `public/css/styles.css`. Las reglas para usarlos están en `DESIGN.md`.
- **Encabezado y pie:** se repiten en los 6 HTML. Si cambiás uno, cambiá todos.
- **Después de tocar CSS o JS:** subí el número de `?v=75` en todos los HTML, así nadie queda viendo la versión vieja.

## Formulario de contacto

No necesita backend: al enviarlo arma el mensaje y abre WhatsApp con el texto listo para mandar.

## Desplegar en Vercel

1. En [vercel.com/new](https://vercel.com/new) importá este repositorio.
2. Dejá todo como viene (Framework Preset: **Other**). La configuración está en `vercel.json`.
3. Deploy. Cada push a la rama principal vuelve a desplegar solo.

O desde la terminal:

```bash
npm run deploy
```
