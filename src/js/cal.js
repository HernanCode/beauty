import '../styles.css';
import '../cal.css';

// [REEMPLAZAR] Los slugs deben coincidir con los tipos de evento reales de Cal.com.
const SERVICES = [
  {
    slug: 'reunion-comercial',
    name: 'Reunión comercial',
    duration: 'Desde 110 € · media jornada',
    description: 'Sala privada con pantalla, audio, wifi y limpieza.',
  },
  {
    slug: 'formacion-peluqueria',
    name: 'Formación de peluquería',
    duration: 'Desde 300 € · media jornada',
    description: 'Sala equipada con 5 puestos, 2 lavacabezas y espejos.',
  },
  {
    slug: 'taller-creativo',
    name: 'Taller creativo',
    duration: 'Desde 110 € · media jornada',
    description: 'Espacio adaptable a cualquier disciplina o taller.',
  },
  {
    slug: 'formacion-empresa',
    name: 'Formación de empresa',
    duration: 'Desde 110 € · media jornada',
    description: 'Presentaciones, formación de equipos y coffee corner.',
  },
];

const booking = document.querySelector('[data-booking]');
const servicesElement = document.querySelector('[data-services]');
const placeholder = document.querySelector('[data-placeholder]');
const embedHost = document.querySelector('[data-embed-host]');
const calendarElement = document.querySelector('.cal-booking__calendar');
const baseLink = booking?.dataset.calBase || 'samuel-hernan-dvb4jx';

if (!booking || !servicesElement || !placeholder || !embedHost || !calendarElement) {
  // La página no tiene la estructura esperada.
} else {
  /* Cal.com embed loader */
  (function (C, A, L) {
    let p = function (a, ar) {
      a.q.push(ar);
    };
    let d = C.document;

    C.Cal =
      C.Cal ||
      function () {
        let cal = C.Cal;
        let ar = arguments;

        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement('script')).src = A;
          cal.loaded = true;
        }

        if (ar[0] === L) {
          const api = function () {
            p(api, arguments);
          };
          const namespace = ar[1];
          api.q = api.q || [];

          if (typeof namespace === 'string') {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ['initNamespace', namespace]);
          } else {
            p(cal, ar);
          }
          return;
        }

        p(cal, ar);
      };
  })(window, 'https://app.cal.com/embed/embed.js', 'init');

  const Cal = window.Cal;

  const uiOptions = {
    hideEventTypeDetails: true,
    layout: 'month_view',
    theme: 'light',
    cssVarsPerTheme: {
      light: {
        'cal-brand': '#D79685',
        'cal-brand-emphasis': '#C07E6C',
        'cal-brand-text': '#111111',
        'cal-brand-subtle': '#EFD8CF',
        'cal-brand-accent': '#EFD8CF',

        'cal-text': '#111111',
        'cal-text-emphasis': '#111111',
        'cal-text-subtle': '#5B5552',
        'cal-text-muted': 'rgba(17, 17, 17, 0.55)',
        'cal-text-inverted': '#FFFFFF',

        'cal-text-semantic-info': '#111111',
        'cal-text-semantic-attention': '#C07E6C',
        'cal-text-semantic-error': '#C07E6C',
        'cal-text-info': '#111111',
        'cal-text-success': '#5B5552',
        'cal-text-attention': '#C07E6C',
        'cal-text-error': '#C07E6C',

        'cal-bg': '#FFFFFF',
        'cal-bg-emphasis': '#F4E9E3',
        'cal-bg-subtle': '#F4E9E3',
        'cal-bg-muted': '#EFD8CF',
        'cal-bg-inverted': '#111111',
        'cal-bg-attention': '#EFD8CF',
        'cal-bg-error': '#F4E9E3',

        'cal-bg-semantic-info-subtle': '#F4E9E3',
        'cal-bg-semantic-attention-subtle': '#F4E9E3',
        'cal-bg-semantic-error-subtle': '#F4E9E3',

        'cal-border': 'rgba(17, 17, 17, 0.14)',
        'cal-border-emphasis': 'rgba(17, 17, 17, 0.4)',
        'cal-border-subtle': 'rgba(17, 17, 17, 0.12)',
        'cal-border-muted': 'rgba(17, 17, 17, 0.08)',
        'cal-border-error': 'rgba(17, 17, 17, 0.4)',
        'cal-border-semantic-error': 'rgba(17, 17, 17, 0.3)',
        'cal-border-semantic-attention-subtle': 'rgba(17, 17, 17, 0.2)',
        'cal-border-semantic-error-subtle': 'rgba(17, 17, 17, 0.3)',

        'cal-border-booker': 'transparent',
        'cal-border-booker-width': '0px',
        radius: '0px',
      },
    },
  };

  const isMobile = () => window.matchMedia('(max-width: 900px)').matches;
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scrollToCalendar = () => {
    if (!isMobile()) return;

    requestAnimationFrame(() => {
      const top = calendarElement.getBoundingClientRect().top + window.scrollY - 16;
      window.scrollTo({
        top,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    });
  };

  const mountCalendar = (service) => {
    const namespace = `kool-${service.slug}`;
    const containerId = `cal-inline-${service.slug}`;

    embedHost.innerHTML = '';
    const container = document.createElement('div');
    container.id = containerId;
    container.className = 'cal-inline';
    embedHost.appendChild(container);

    placeholder.hidden = true;
    embedHost.hidden = false;

    Cal('init', namespace, { origin: 'https://app.cal.com' });
    Cal.ns[namespace]('ui', uiOptions);
    Cal.ns[namespace]('inline', {
      elementOrSelector: `#${containerId}`,
      // Vista previa: se embebe el perfil de Cal.com. [REEMPLAZAR] por
      // `${baseLink}/${service.slug}` cuando existan los tipos de evento reales de KOOL Center.
      calLink: baseLink,
      layout: 'month_view',
    });

    scrollToCalendar();
  };

  servicesElement.innerHTML = SERVICES.map(
    (service) => `
      <button
        class="cal-service"
        type="button"
        data-service="${service.slug}"
        aria-pressed="false"
        aria-controls="calendario"
      >
        <span class="cal-service__name">${service.name}</span>
        <span class="cal-service__meta">${service.duration}</span>
        <span class="cal-service__description">${service.description}</span>
      </button>`,
  ).join('');

  servicesElement.addEventListener('click', (event) => {
    const button = event.target.closest('[data-service]');
    if (!button || button.classList.contains('is-active')) return;

    const service = SERVICES.find((item) => item.slug === button.dataset.service);
    if (!service) return;

    servicesElement.querySelectorAll('.cal-service').forEach((item) => {
      item.classList.remove('is-active');
      item.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('is-active');
    button.setAttribute('aria-pressed', 'true');

    mountCalendar(service);
  });
}
