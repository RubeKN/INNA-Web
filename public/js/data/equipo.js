/* Integrantes del equipo. Se muestran en la Home y en /quienes-somos.

   foto:      ruta de la foto, por ejemplo "/img/equipo/nahuel.jpg" (vertical, mínimo 600 x 720 px).
              Vacía = se muestra la silueta térmica.
   silueta:   imagen que ocupa el lugar de la foto.
   rol:       opcional, se lee debajo del nombre.
   publicado: false = no aparece en el sitio.

   Al sumar a alguien, cambiar también los textos que dicen "Nahuel y Nico":
   index.html, quienes-somos.html (historia y las dos descripciones del <head>)
   y como-trabajamos.html (preguntas). */
window.INNA = window.INNA || {};

window.INNA.equipo = [
  { nombre: "Nahuel", foto: "", silueta: "/img/termicas/retrato-nahuel.webp", publicado: true },
  { nombre: "Nico", foto: "", silueta: "/img/termicas/retrato-nico.webp", publicado: true },
  // Tercer lugar de la maqueta. Completar el nombre y pasar publicado a true.
  { nombre: "Integrante 03", foto: "", silueta: "/img/termicas/retrato-3.webp", publicado: false }
];
