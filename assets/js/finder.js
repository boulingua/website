// One local index per language. The two links always represent the same lesson.
(() => {
  const panel = document.getElementById("course-finder");
  if (!panel) return;
  const language = panel.querySelector("#finder-language");
  const level = panel.querySelector("#finder-level");
  const lesson = panel.querySelector("#finder-lesson");
  const unit = panel.querySelector(".finder-unit");
  const exam = panel.querySelector(".finder-exam");
  const home = panel.querySelector(".finder-home");
  const retry = panel.querySelector("button");
  const status = panel.querySelector('[role="status"]');
  const cache = new Map();
  let active;
  let number = 0;
  let revision = 0;

  function view() {
    const code = document.documentElement.dataset.explanations;
    return ["de", "fr"].includes(code) ? code : "en";
  }
  function disable() {
    for (const link of [unit, exam, home]) {
      link.hidden = true;
      link.removeAttribute("href");
    }
    retry.hidden = true;
    lesson.disabled = true;
  }
  function show() {
    const rows = active?.[level.value];
    if (!rows) return;
    const lang = view();
    const row = rows[number];
    lesson.lang = lang;
    lesson.replaceChildren(...rows.map((entry, i) =>
      new Option((i + 1) + " · " + entry[lang], String(i))));
    lesson.selectedIndex = number;
    lesson.disabled = false;
    unit.href = row.unit;
    exam.href = row.exam;
    unit.hidden = exam.hidden = false;
    status.lang = lang;
    status.textContent = row[lang];
    status.translate = false;
  }
  function validate(data, code) {
    for (const option of level.options) {
      const rows = data[option.value];
      if (!Array.isArray(rows) || rows.length !== 12) throw new Error("Course missing");
      for (const row of rows) {
        for (const lang of ["en", "de", "fr"]) {
          if (typeof row[lang] !== "string" || !row[lang].trim()) throw new Error("Missing title");
        }
        for (const path of [row.unit, row.exam]) {
          if (typeof path !== "string" || !path.startsWith("/" + code + "/") ||
              !/^\/[a-z0-9_/-]+\/units\/[a-z0-9_-]+\/$/.test(path)) throw new Error("Invalid lesson path");
        }
      }
    }
  }
  async function load() {
    const id = ++revision;
    const option = language.selectedOptions[0];
    const code = option.value;
    active = null;
    disable();
    lesson.replaceChildren();
    status.translate = true;
    status.removeAttribute("lang");
    status.textContent = "Loading lessons…";
    panel.setAttribute("aria-busy", "true");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      if (!cache.has(code)) {
        const response = await fetch(option.dataset.index, {
          mode: "same-origin", credentials: "omit", signal: controller.signal
        });
        if (!response.ok) throw new Error("Index unavailable");
        const data = await response.json();
        validate(data, code);
        cache.set(code, data);
      }
      if (id !== revision) return;
      active = cache.get(code);
      show();
    } catch {
      if (id !== revision) return;
      status.textContent = "The lesson list could not be loaded.";
      home.href = option.dataset.home;
      home.hidden = retry.hidden = false;
    } finally {
      clearTimeout(timer);
      if (id === revision) panel.removeAttribute("aria-busy");
    }
  }
  language.addEventListener("change", load);
  level.addEventListener("change", show);
  lesson.addEventListener("change", () => { number = lesson.selectedIndex; show(); });
  retry.addEventListener("click", load);
  document.addEventListener("boulingua:language", show);
  panel.hidden = false;
  load();
})();
