(() => {
  const storedTheme = localStorage.getItem("ran-studios-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const initialTheme = storedTheme === "dark" || storedTheme === "light" ? storedTheme : preferredTheme;
  document.documentElement.dataset.theme = initialTheme;

  const setupThemeToggle = () => {
    if (document.querySelector(".theme-toggle")) return;
    const themeToggle = document.createElement("button");
    themeToggle.type = "button";
    themeToggle.className = "theme-toggle";
    themeToggle.setAttribute("aria-label", initialTheme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    themeToggle.setAttribute("aria-pressed", String(initialTheme === "dark"));
    themeToggle.textContent = initialTheme === "dark" ? "☀" : "◐";
    themeToggle.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = nextTheme;
      localStorage.setItem("ran-studios-theme", nextTheme);
      themeToggle.setAttribute("aria-pressed", String(nextTheme === "dark"));
      themeToggle.setAttribute("aria-label", nextTheme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      themeToggle.textContent = nextTheme === "dark" ? "☀" : "◐";
    });
    document.body.append(themeToggle);
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setupThemeToggle);
  else setupThemeToggle();
})();

(() => {
  const KEY = "ran-studios-content-v1";
  const defaults = {
    hero: "Assets/Portriat/IMG_0054.jpg",
    projects: [
      { title: "A new chapter", category: "Portrait / Celebration", place: "Portrait session", image: "Assets/Portriat/IMG_0054.jpg", alt: "Portrait in a red suit outdoors" },
      { title: "In her element", category: "Portrait / Editorial", place: "Portrait session", image: "Assets/Portriat/IMG_0064.jpg", alt: "Portrait seated on a sofa" },
      { title: "Her moment", category: "Portrait / Milestone", place: "Portrait session", image: "Assets/Portriat/IMG_0075.jpg", alt: "Close-up portrait in ceremonial dress" }
    ]
  };
  const clone = value => JSON.parse(JSON.stringify(value));
  const read = () => {
    try { return { ...clone(defaults), ...(JSON.parse(localStorage.getItem(KEY) || "{}")) }; }
    catch { return clone(defaults); }
  };
  const write = value => localStorage.setItem(KEY, JSON.stringify(value));
  window.RanContent = { key: KEY, defaults, read, write };

  const render = () => {
    const data = read();
    document.documentElement.style.setProperty("--hero-image", `url("${data.hero}")`);
    document.querySelectorAll("[data-project-image]").forEach((image, index) => {
      const project = data.projects[index];
      if (!project) return;
      image.src = project.image;
      image.alt = project.alt || project.title;
      const card = image.closest(".project");
      card.querySelector(".project-meta p").textContent = project.category;
      card.querySelector(".project-meta h3").textContent = project.title;
      card.querySelector(".project-meta span").textContent = project.place;
      card.hidden = false;
    });
    document.querySelectorAll("[data-project-image]").forEach((image, index) => {
      image.closest(".project").hidden = index >= data.projects.length;
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
