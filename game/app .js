"use strict";
// Días desde el lanzamiento (19 nov 2026)
const lanzamiento = new Date(2026, 10, 19);
const hoy = new Date();
const dias = Math.floor((hoy - lanzamiento) / 86400000);
document.getElementById("dias").textContent =
  dias > 0 ? `Lanzado hace ${dias} días`
  : dias === 0 ? "Se lanza hoy"
  : `Faltan ${-dias} días`;

// Pestañas
const botones = document.querySelectorAll("[data-tab]");
botones.forEach(b => b.addEventListener("click", () => {
  botones.forEach(x => x.setAttribute("aria-selected", x === b));
  document.querySelectorAll(".panel").forEach(p => p.hidden = p.id !== b.dataset.tab);
}));

// Buscador de preguntas frecuentes
const buscar = document.getElementById("buscar");
buscar.addEventListener("input", () => {
  const q = buscar.value.toLowerCase().trim();
  let visibles = 0;
  document.querySelectorAll("#faq details").forEach(d => {
    const ok = d.textContent.toLowerCase().includes(q);
    d.hidden = !ok;
    if (ok) visibles++;
  });
  document.getElementById("vacio").hidden = visibles > 0;
});