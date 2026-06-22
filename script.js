/* ============================================================
   Ejemplo de JavaScript: interacción con el DOM
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. Contador ---------- */
  const counterValue = document.getElementById("counterValue");
  let count = 0;

  const renderCount = () => {
    counterValue.textContent = count;
  };

  document.getElementById("increment").addEventListener("click", () => {
    count++;
    renderCount();
  });

  document.getElementById("decrement").addEventListener("click", () => {
    count--;
    renderCount();
  });

  document.getElementById("resetCounter").addEventListener("click", () => {
    count = 0;
    renderCount();
  });

  /* ---------- 2. Mezclador de color ----------
     Los deslizadores escriben la variable CSS --accent,
     que está usada en toda la hoja de estilos.            */
  const hue = document.getElementById("hue");
  const sat = document.getElementById("sat");
  const light = document.getElementById("light");
  const swatchBox = document.getElementById("swatchBox");
  const swatchCode = document.getElementById("swatchCode");
  const root = document.documentElement;

  const updateColor = () => {
    const h = hue.value;
    const s = sat.value;
    const l = light.value;
    const color = `hsl(${h} ${s}% ${l}%)`;

    // Conectamos JS con CSS a través de variables personalizadas
    root.style.setProperty("--accent", color);
    root.style.setProperty("--accent-soft", `hsl(${h} ${s}% ${l}% / 0.14)`);

    swatchBox.style.background = color;
    swatchCode.textContent = `hsl(${h} ${s}% ${l}%)`;
  };

  [hue, sat, light].forEach((slider) => {
    slider.addEventListener("input", updateColor);
  });
  updateColor();

  /* ---------- 3. Saludo en vivo ---------- */
  const nameInput = document.getElementById("nameInput");
  const greeting = document.getElementById("greeting");

  nameInput.addEventListener("input", () => {
    const name = nameInput.value.trim();
    greeting.textContent = name ? `¡Hola, ${name}! 👋` : "¡Hola, mundo! 👋";
  });

  /* ---------- 4. Reloj en tiempo real ---------- */
  const clock = document.getElementById("clock");
  const clockDate = document.getElementById("clockDate");

  const tick = () => {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString("es-ES");
    clockDate.textContent = now.toLocaleDateString("es-ES", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  tick();
  setInterval(tick, 1000);

  /* ---------- 5. Modo claro / oscuro ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const label = themeToggle.querySelector(".theme-toggle__label");

  themeToggle.addEventListener("click", () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    root.setAttribute("data-theme", isDark ? "light" : "dark");
    themeToggle.setAttribute("aria-pressed", String(!isDark));
    label.textContent = isDark ? "Modo oscuro" : "Modo claro";
  });

  /* ---------- Año en el pie ---------- */
  document.getElementById("footerYear").textContent = new Date().getFullYear();
});
