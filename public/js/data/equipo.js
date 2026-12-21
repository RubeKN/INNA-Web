/* Integrantes del equipo. Se muestran en la Home y en /quienes-somos.

   foto:      ruta de la foto, por ejemplo "/img/equipo/nahuel.jpg" (vertical, mínimo 600 x 720 px).
              Vacía = se muestra la silueta térmica.
   silueta:   imagen que ocupa el lugar de la foto.
   alt:       texto alternativo de la foto. Si falta, se arma con el nombre.
   encuadre:  object-position de la foto dentro del marco (por defecto 50% 30%).
   ancho/alto: medidas reales de la foto, para reservar el espacio.
   rol:       opcional, se lee debajo del nombre.
   publicado: false = no aparece en el sitio.

   Al sumar a alguien, cambiar también los textos que dicen "Nahuel y Nico":
   index.html, quienes-somos.html (historia y las dos descripciones del <head>)
   y como-trabajamos.html (preguntas). */
window.INNA = window.INNA || {};

window.INNA.equipo = [
  {
    nombre: "Nahuel",
    foto: "/img/equipo/nahuel.jpg",
    silueta: "/img/termicas/retrato-nahuel.webp",
    alt: "Nahuel, cofundador de INNA",
    encuadre: "50% 18%",
    ancho: 1024,
    alto: 1024,
    publicado: true
  },
  {
    nombre: "Nico",
    foto: "/img/equipo/nico.jpg",
    silueta: "/img/termicas/retrato-nico.webp",
    alt: "Nico, cofundador de INNA",
    encuadre: "28% 16%",
    ancho: 861,
    alto: 893,
    publicado: true
  },
  // Tercer lugar de la maqueta. Completar el nombre y pasar publicado a true.
  { nombre: "Integrante 03", foto: "", silueta: "/img/termicas/retrato-3.webp", publicado: false }
];
