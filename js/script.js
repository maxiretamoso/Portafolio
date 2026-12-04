const themeButton = document.querySelector("#tema");
const root = document.documentElement;
const desktopTheme = window.matchMedia("(prefers-color-scheme: dark)");
const storageKey = "portafolio-tema";

function savedTheme() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function updateTheme(preference) {
  const valid = preference === "dark" || preference === "light";
  if (valid) root.dataset.theme = preference;
  else delete root.dataset.theme;
  const dark = valid ? preference === "dark" : desktopTheme.matches;
  themeButton.setAttribute("aria-pressed", String(dark));
}

if (themeButton) {
  updateTheme(savedTheme());
  themeButton.hidden = false;
  themeButton.addEventListener("click", () => {
    const theme = themeButton.getAttribute("aria-pressed") === "true" ? "light" : "dark";
    updateTheme(theme);
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // El cambio sigue disponible para esta visita.
    }
  });
  desktopTheme.addEventListener("change", () => updateTheme(root.dataset.theme));
}
