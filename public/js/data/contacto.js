/* Datos de contacto de INNA.
   Email, teléfonos, WhatsApp e Instagram viven SOLO acá: botones, pie y formulario los leen de este archivo. */
window.INNA = window.INNA || {};

window.INNA.contacto = {
  email: "INNA.tandil@gmail.com",

  instagram: {
    usuario: "@estudio.inna",
    url: "https://instagram.com/estudio.inna"
  },

  /* El primero es el WhatsApp de los CTA y del botón flotante.
     El formulario arranca en el segundo (+54 9 2267 63-4181) y deja elegir el otro. */
  telefonos: [
    {
      nombre: "Nicolás",
      whatsapp: "5492494371168",
      tel: "+5492494371168",
      visible: "+54 9 249 437-1168"
    },
    {
      nombre: "Nahuel",
      whatsapp: "5492267634181",
      tel: "+5492267634181",
      visible: "+54 9 2267 63-4181"
    }
  ],

  // Compatibilidad con el resto del sitio: el número principal, sin +, espacios ni guiones.
  whatsapp: "5492494371168",
  whatsappVisible: "+54 9 249 437-1168",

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
