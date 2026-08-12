// ============================================================
// THEME MANAGER — TransitGo
// ============================================================

const THEME_KEY = "transitgo_theme";

// Apply theme IMMEDIATELY before anything renders (no flash)
(function () {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light") {
      document.documentElement.classList.add("light-mode");
    }
  } catch(e) {}
})();

// Main toggle function — called by all toggle buttons/checkboxes
function toggleTheme() {
  const isLight = document.documentElement.classList.toggle("light-mode");
  document.body.classList.toggle("light-mode", isLight);
  try { localStorage.setItem(THEME_KEY, isLight ? "light" : "dark"); } catch(e) {}
  syncThemeUI(isLight);
}

// Sync all toggle UI elements to current theme state
function syncThemeUI(isLight) {
  document.querySelectorAll(".theme-checkbox").forEach(cb => { cb.checked = isLight; });
  const btn = document.getElementById("topbarThemeBtn");
  if (btn) btn.textContent = isLight ? "🌙" : "☀️";
}

// Once DOM is ready — sync body class and all UI
document.addEventListener("DOMContentLoaded", function () {
  try {
    const isLight = localStorage.getItem(THEME_KEY) === "light";
    document.body.classList.toggle("light-mode", isLight);
    syncThemeUI(isLight);
  } catch(e) {}
});
