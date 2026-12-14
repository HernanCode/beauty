import '../styles.css';
import { initMotion } from './motion.js';
import { initHeader } from './header.js';
import { initCarousel } from './carousel.js';

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

/**
 * El widget de WhatsApp se muestra a partir de la mitad del hero para no
 * tapar la tarjeta de precio del hero y mantener la portada limpia.
 */
function initWhatsAppFab() {
  const fab = document.querySelector('.wa-fab');
  const hero = document.querySelector('.hero');
  if (!fab) return;

  let ticking = false;

  const update = () => {
    const threshold = hero ? hero.offsetHeight * 0.6 : 400;
    fab.classList.toggle('is-visible', window.scrollY > threshold);
    ticking = false;
  };

  update();
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
}

/**
 * "Linterna" del manifiesto: el pattern KOOL se ve borroso y un círculo
 * nítido lo destapa siguiendo el cursor. Solo en dispositivos con hover fino
 * (sin touch) y sin prefers-reduced-motion.
 */
function initManifestoSpotlight() {
  const section = document.querySelector('.manifesto');
  if (!section) return;

  const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fineHover || reduced) return;

  let x = 0;
  let y = 0;
  let raf = 0;

  const paint = () => {
    section.style.setProperty('--mx', `${x}px`);
    section.style.setProperty('--my', `${y}px`);
    raf = 0;
  };

  const onMove = (event) => {
    const rect = section.getBoundingClientRect();
    x = event.clientX - rect.left;
    y = event.clientY - rect.top;
    if (!raf) raf = requestAnimationFrame(paint);
  };

  section.addEventListener('pointerenter', (event) => {
    section.classList.add('is-spotlight');
    onMove(event);
  });
  section.addEventListener('pointermove', onMove);
  section.addEventListener('pointerleave', () => {
    section.classList.remove('is-spotlight');
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  });
}

initMotion();
initHeader();
initCarousel();
initWhatsAppFab();
initManifestoSpotlight();
