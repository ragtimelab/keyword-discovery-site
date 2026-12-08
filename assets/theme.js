(() => {
  const STORAGE_KEY = "kd-theme";
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function getStored() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    const btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;
    const isDark = theme === "dark";
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    const label = btn.querySelector("[data-theme-label]");
    if (label) {
      label.textContent = isDark ? "Light" : "Dark";
    }
  }

  const current = root.dataset.theme === "dark" || root.dataset.theme === "light"
    ? root.dataset.theme
    : getStored() || (media.matches ? "dark" : "light");
  applyTheme(current);

  const btn = document.querySelector("[data-theme-toggle]");
  if (btn) {
    btn.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Storage may be unavailable in private browsing contexts.
      }
      applyTheme(next);
    });
  }

  media.addEventListener("change", (event) => {
    if (!getStored()) {
      applyTheme(event.matches ? "dark" : "light");
    }
  });
})();
