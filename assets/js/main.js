import { initLazyIframes } from './modules/lazy-iframe.js';
import { initHeroMosaic } from './modules/mosaic.js';
import {
  initBackToTopButton,
  initMobileMenu,
  initScrollSpy,
  initStickyHeader,
} from './modules/navigation.js';
import { initSignature } from './modules/signature.js';
import { initAnchorFocus } from './modules/anchor-focus.js';
import { getThemePreference, initTheme, saveTheme } from './modules/theme.js';
import { throttle } from './modules/utils.js';

document.addEventListener('DOMContentLoaded', initializeApp);

function initializeApp() {
  const elements = cacheElementsById([
    'site-header',
    'back-to-top',
    'mobile-menu-button',
    'mobile-menu',
    'theme-toggle',
  ]);

  initTheme();
  setupThemeToggle(elements);
  setupNavigation(elements);
  setupInteractivity();
  setupResponsiveBehavior(elements);
  greetTheCurious();
}

function greetTheCurious() {
  console.log(
    '%chi.\n%crexlorenzo@gmail.com',
    'color: oklch(58% 0.14 50); font: 600 14px/1.2 ui-sans-serif, system-ui;',
    'color: oklch(46% 0.012 50); font: 400 12px/1.4 ui-sans-serif, system-ui;',
  );
}

function cacheElementsById(ids) {
  return ids.reduce((acc, id) => {
    acc[id.replace(/-([a-z])/g, (g) => g[1].toUpperCase())] = document.getElementById(id);
    return acc;
  }, {});
}

function setupThemeToggle({ themeToggle }) {
  if (!themeToggle) return;

  syncThemeToggleState(themeToggle, getThemePreference());

  themeToggle.addEventListener('click', () => {
    const next = getThemePreference() === 'dark' ? 'light' : 'dark';
    saveTheme(next);
    syncThemeToggleState(themeToggle, next);
  });

  // No-op when a choice is stored, since getThemePreference prefers it.
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    initTheme();
    syncThemeToggleState(themeToggle, getThemePreference());
  });
}

function syncThemeToggleState(button, theme) {
  const isDark = theme === 'dark';
  button.setAttribute('aria-pressed', String(isDark));
  button.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
}

function setupNavigation({ siteHeader, backToTop, mobileMenuButton, mobileMenu }) {
  initStickyHeader(siteHeader);
  initBackToTopButton(backToTop, 300);
  initMobileMenu(mobileMenuButton, mobileMenu);
  initScrollSpy('.nav-link', 'active');
  initAnchorFocus();
}

function setupInteractivity() {
  initLazyIframes();
  initHeroMosaic();
  initQuoteSwitcher();
  initSignature();
}

function initQuoteSwitcher() {
  const advance = document.querySelector('.connect__advance');
  if (!advance) return;

  const quotes = Array.from(document.querySelectorAll('.connect__quote'));
  if (quotes.length < 2) return;

  advance.setAttribute('aria-controls', quotes.map((q) => q.id).join(' '));

  function show(index) {
    quotes.forEach((quote, i) => {
      const isActive = i === index;
      quote.classList.toggle('connect__quote--active', isActive);
      quote.toggleAttribute('hidden', !isActive);
    });
  }

  let activeIndex = Math.floor(Math.random() * quotes.length);
  show(activeIndex);

  // Live only after the initial pick, so the load-time swap is not announced.
  quotes[0].parentElement.setAttribute('aria-live', 'polite');

  advance.addEventListener('click', () => {
    activeIndex = (activeIndex + 1) % quotes.length;
    show(activeIndex);
  });
}

function setupResponsiveBehavior({ mobileMenu, mobileMenuButton }) {
  const handleResize = throttle(() => {
    if (window.innerWidth >= 768) {
      mobileMenu?.classList.add('hidden');
      mobileMenuButton?.setAttribute('aria-expanded', 'false');
      mobileMenuButton?.setAttribute('aria-label', 'Open menu');
    }
  }, 100);

  window.addEventListener('resize', handleResize);
}
