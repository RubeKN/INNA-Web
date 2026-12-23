/* Tema Papel: el encabezado flotante se invierte sobre las secciones negras.
   Sobre papel es un recuadro negro; cuando pasa por una .seccion-negra, se vuelve claro. */
(function () {
  "use strict";
  const nav = document.getElementById("nav");
  const negras = document.querySelectorAll(".seccion-negra");
  if (!nav || !negras.length) return;
  let pendiente = false;
  const revisar = () => {
    pendiente = false;
    const y = nav.getBoundingClientRect().top + nav.offsetHeight / 2;
    let encima = false;
    negras.forEach(s => { const r = s.getBoundingClientRect(); if (r.top + 140 <= y && r.bottom >= y) encima = true; });
    nav.classList.toggle("sobre-negro", encima);
  };
  addEventListener("scroll", () => { if (!pendiente) { pendiente = true; requestAnimationFrame(revisar); } }, { passive: true });
  addEventListener("resize", revisar);
  revisar();
})();
