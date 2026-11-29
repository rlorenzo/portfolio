/**
 * In-page anchor focus handoff. Scrolling itself is CSS (`scroll-behavior` and
 * `scroll-padding-top` on <html>); this only moves keyboard focus to the
 * target so the next Tab continues from the section that was jumped to.
 */
export function initAnchorFocus(selector = 'a[href^="#"]') {
  document.querySelectorAll(selector).forEach((link) => {
    link.addEventListener('click', () => {
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
}
