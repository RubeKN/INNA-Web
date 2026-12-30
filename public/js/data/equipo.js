/* Integrantes del equipo.

   equipo:          fundadores. Se muestran en Inicio y en la portada de /quienes-somos.
   colaboradores:   equipo ampliado. Solo en /quienes-somos.
                    Para sumar a alguien, agregar un objeto al final del array.

   foto:      ruta de la foto, por ejemplo "/img/equipo/nahuel.jpg".
              Vacía = se muestra la silueta térmica (solo en equipo).
   silueta:   imagen que ocupa el lugar de la foto.
   alt:       texto alternativo de la foto. Si falta, se arma con el nombre.
   encuadre:  object-position de la foto dentro del marco (por defecto 50% 20%).
   ancho/alto: medidas reales de la foto, para reservar el espacio.
   rol:       se lee debajo del nombre.
   texto:     presentación breve (colaboradores).
   publicado: false = no aparece en el sitio.

   Al sumar a alguien a `equipo`, cambiar también los textos que dicen "Nahuel y Nico":
   index.html, quienes-somos.html (historia y las dos descripciones del <head>)
   y como-trabajamos.html (preguntas). Los colaboradores no cambian esos textos. */
window.INNA = window.INNA || {};

window.INNA.equipo = [
  {
    nombre: "Nahuel",
    foto: "/img/equipo/nahuel.jpg?v=82",
    silueta: "/img/termicas/retrato-nahuel.webp",
    alt: "Nahuel, cofundador de INNA",
    encuadre: "50% 18%",
    ancho: 1024,
    alto: 1024,
    publicado: true
  },
  {
    nombre: "Nico",
    foto: "/img/equipo/nico.jpg?v=82",
    silueta: "/img/termicas/retrato-nico.webp",
    alt: "Nico, cofundador de INNA",
    encuadre: "48% 22%",
    ancho: 1024,
    alto: 1024,
    publicado: true
  },
  // Tercer lugar de la maqueta. Completar el nombre y pasar publicado a true.
  { nombre: "Integrante 03", foto: "", silueta: "/img/termicas/retrato-3.webp", publicado: false }
];

window.INNA.colaboradores = [
  {
    nombre: "Benjamín",
    rol: "Diseño Gráfico",
    foto: "/img/equipo/benjamin.jpg?v=23",
    alt: "Benjamín, diseñador gráfico en INNA",
    encuadre: "50% 50%",
    ancho: 1001,
    alto: 988,
    texto: "También estudia Diseño Gráfico. Se ocupa de la identidad visual, el criterio gráfico y los detalles, para que cada proyecto funcione bien por dentro y se sienta claro, coherente y propio de cada negocio.",
    publicado: true
  }
];
