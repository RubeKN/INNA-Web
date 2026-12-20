/* Datos de contacto de INNA.
   El número de WhatsApp vive SOLO acá: todos los botones y el formulario lo leen de este archivo. */
window.INNA = window.INNA || {};

window.INNA.contacto = {
  whatsapp: "542494371168",              // formato internacional, sin +, espacios ni guiones
  whatsappVisible: "+54 249 437-1168",   // como se lee en la página

  // Mensajes que aparecen escritos al abrir WhatsApp. Se usan con data-wa="clave" en el HTML.
  mensajes: {
    general: "Hola INNA! Quiero contarles sobre mi proyecto.",
    demo: "Hola INNA! Quiero ver una demo.",
    problema: "Hola INNA! Tengo un problema en mi negocio y quiero saber si me pueden ayudar. Les cuento: ",
    consulta: "Hola INNA! Quiero hacerles una consulta: ",
    dudas: "Hola INNA! Todavía no sé qué servicio necesito. Les cuento qué me lleva más tiempo: "
  },

  // Servicios que se pueden pedir desde /contacto?servicio=clave
  servicios: {
    "desarrollo-web": "Desarrollo web",
    "sistemas": "Sistemas de gestión",
    "automatizacion": "Automatización"
  }
};
