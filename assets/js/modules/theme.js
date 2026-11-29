/**
 * Theme Manager Module
 * Two-state light/dark toggle with localStorage persistence. Icon visibility
 * is driven by the `.dark` class on <html> via CSS, not by JS.
 */

const THEME_STORAGE_KEY = 'theme';
// Resolved sRGB values of --paper, matching the theme-color metas in head.html.
const THEME_COLORS = { light: '#fdf7f3', dark: '#15110e' };

export function getThemePreference() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  // The metas follow the OS scheme by media query; a manual choice overrides both.
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute('content', THEME_COLORS[theme]);
  });
}

// Only an explicit choice is stored, so visitors who never touch the toggle
// keep following their OS setting.
export function saveTheme(theme) {
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  applyTheme(theme);
}

export function initTheme() {
  applyTheme(getThemePreference());
}
