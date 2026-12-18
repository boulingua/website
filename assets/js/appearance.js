(() => {
  const button = document.getElementById("dark-mode-toggle");
  const preference = window.matchMedia("(prefers-color-scheme: dark)");
  const key = "colorscheme";
  let choice;
  function read() {
    try {
      const value = localStorage.getItem(key);
      if (value === "dark" || value === "light") return value;
    } catch { /* The switch still works when storage is disabled. */ }
  }
  function apply() {
    const mode = choice || (preference.matches ? "dark" : "light");
    document.documentElement.style.colorScheme = mode;
    document.body.classList.remove("colorscheme-auto", "colorscheme-dark", "colorscheme-light");
    document.body.classList.add("colorscheme-" + mode);
    const target = mode === "dark" ? "Light" : "Dark";
    button.querySelector("span").textContent = target;
    button.title = "Switch to " + target.toLowerCase() + " mode";
    button.setAttribute("aria-label", button.title);
    button.hidden = false;
  }
  choice = read();
  apply();
  preference.addEventListener("change", () => { if (!choice) apply(); });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) { choice = read(); apply(); }
  });
  button.addEventListener("click", () => {
    choice = document.body.classList.contains("colorscheme-dark") ? "light" : "dark";
    try { localStorage.setItem(key, choice); } catch { /* Session only. */ }
    apply();
  });
  document.addEventListener("DOMContentLoaded", () => document.body.classList.remove("preload-transitions"));
  const menus = document.querySelectorAll(".navigation-dropdown");
  document.addEventListener("click", event => {
    menus.forEach(menu => { if (!menu.contains(event.target)) menu.open = false; });
  });
})();
