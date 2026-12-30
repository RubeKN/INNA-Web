/* Trabajos: la sección de Inicio y la página /trabajos.

   Está hecha pero escondida. Para mostrarla:
   1. Cargar en `lista` los proyectos reales, con permiso del cliente.
   2. Poner publicado: true en cada uno que se pueda mostrar.
   3. Cambiar visible a true.
   Al activarla aparece sola en Inicio, en el menú y en el pie.

   Para mirar cómo queda sin publicarla: agregar ?ver=borrador al final de la dirección.

   Cada proyecto lleva:
     nombre:    nombre del negocio.
     texto:     una línea: qué necesitaba y qué hicimos.
     imagen:    captura vertical, 800 x 1000, en /img/trabajos/.
     alt:       qué se ve en la imagen.
     enlace:    dirección del sitio (opcional).
     publicado: false = no aparece.

   No cargar proyectos inventados: si es una maqueta o una prueba, no va acá. */
window.INNA = window.INNA || {};

window.INNA.trabajos = {
  visible: true,
  lista: [
    {
      nombre: "Cumbre",
      texto: "Proyecto propio. Plan de carrera para Ingeniería de Sistemas: marcás lo que aprobaste y te dice qué cursar, qué rendir y cuándo terminás.",
      imagen: "/img/trabajos/cumbre.webp",
      alt: "Pantalla de Cumbre: el título «De acá a la cumbre», un fondo térmico y las materias aprobadas encendidas.",
      enlace: "https://cumbre.inna.com.ar",
      publicado: true
    }
  ]
};
