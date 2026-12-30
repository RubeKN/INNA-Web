/* INNA · "¿Qué te está frenando?" en Inicio
   Se elige un problema y al lado aparece la solución. Son pestañas: con el teclado se cambia con las flechas.
   Sin JavaScript se ven todas las soluciones, una debajo de la otra. */
(() => {
  "use strict";
  const caja = document.querySelector("[data-problemas]");
  if (!caja) return;
  const botones = [...caja.querySelectorAll("[role=tab]")];

  const nombres = [...caja.querySelectorAll(".frena-barra li")];

  const elegir = (n, foco) => {
    caja.dataset.n = n;      // de qué tarjeta sale la línea punteada
    nombres.forEach((el, i) => el.classList.toggle("is-activo", i === n));
    caja.querySelector("[data-nombre]").textContent = nombres[n].textContent;
    botones.forEach((b, i) => {
      const si = i === n;
      b.setAttribute("aria-selected", si);
      b.tabIndex = si ? 0 : -1;
      b.parentElement.classList.toggle("is-activo", si);
      document.getElementById(b.getAttribute("aria-controls")).hidden = !si;
    });
    if (foco) botones[n].focus();
  };

  nombres.forEach((el, i) => el.addEventListener("click", () => elegir(i)));
  botones.forEach((b, i) => {
    b.parentElement.addEventListener("click", e => { if (!e.target.closest("a")) elegir(i); });
    b.addEventListener("keydown", e => {
      const n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: botones.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      elegir((n + botones.length) % botones.length, true);
    });
  });
})();
