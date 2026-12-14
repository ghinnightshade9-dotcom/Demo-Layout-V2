// NATTA COSMIC — mobile-first visual shell for Streamingin.
// All widget bays are intentionally empty and transparent for native Streamingin elements.
(() => {
  const root = document.getElementById('overlay');
  if (!root) return;
  root.dataset.theme = 'cosmic-lavender-mobile';
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) root.classList.add('reduced-motion');
})();
