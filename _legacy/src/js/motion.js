import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

const initSmoothScroll = () => {
  const lenis = new Lenis({ lerp: 0.1 });
  window.__lenis = lenis;

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  return lenis;
};

const initAnchors = (lenis) => {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();

      if (lenis) {
        // Lenis ya respeta el scroll-padding-top del documento.
        lenis.scrollTo(target, { force: true });
      } else {
        target.scrollIntoView({ block: 'start' });
      }
    });
  });
};

/**
 * Reveals ligeros con IntersectionObserver: evita crear decenas de
 * ScrollTriggers y es estable aunque la página cargue con scroll restaurado.
 */
const initReveals = () => {
  const blocks = document.querySelectorAll('[data-reveal-block]');
  const medias = Array.from(document.querySelectorAll('[data-reveal-media]')).filter(
    (el) => !el.classList.contains('hero-media'),
  );

  if (!('IntersectionObserver' in window)) {
    gsap.set(blocks.flatMap((block) => Array.from(block.querySelectorAll('.line'))), {
      yPercent: 0,
      y: 0,
      clearProps: 'transform',
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        obs.unobserve(el);

        if (el.matches('[data-reveal-block]')) {
          const lines = el.querySelectorAll('.line');
          if (lines.length) {
            gsap.fromTo(
              lines,
              { yPercent: 105, y: 0 },
              { yPercent: 0, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 },
            );
          }
          return;
        }

        const image = el.querySelector('img');
        gsap.fromTo(
          el,
          { clipPath: 'inset(8%)' },
          { clipPath: 'inset(0%)', duration: 1.1, ease: 'expo.out' },
        );
        if (image) {
          gsap.fromTo(image, { scale: 1.12 }, { scale: 1, duration: 1.1, ease: 'expo.out' });
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.01 },
  );

  blocks.forEach((el) => observer.observe(el));
  medias.forEach((el) => observer.observe(el));
};

const initParallax = () => {
  gsap.utils.toArray('[data-parallax]').forEach((element) => {
    const section = element.closest('section') || element;
    gsap.fromTo(
      element,
      { yPercent: -4 },
      {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    );
  });
};

const initHeroExit = () => {
  const hero = document.querySelector('.hero');
  const media = document.querySelector('.hero-media-inner');
  const content = document.querySelectorAll('.hero-content');
  if (!hero) return;

  const trigger = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };

  if (media) {
    gsap.to(media, { scale: 1.08, ease: 'none', scrollTrigger: trigger });
  }

  if (content.length) {
    gsap.to(content, { opacity: 0, y: -40, ease: 'none', scrollTrigger: trigger });
  }
};

export function initMotion() {
  const prefersReduced = window.matchMedia(REDUCED_QUERY).matches;
  let lenis = null;

  if (!prefersReduced) {
    lenis = initSmoothScroll();
  }

  initAnchors(lenis);

  if (prefersReduced) return;

  initReveals();
  initParallax();
  initHeroExit();

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
