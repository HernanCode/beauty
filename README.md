# KOOL Center · Espacio de formación y eventos

Web de una página para **KOOL Center** (Manresa): un espacio de formación y
eventos especializado en el sector beauty y abierto a cualquier disciplina.
Incluye una página de reserva conectada a **Cal.com**.

**Fase 1 — Diseño web estático (sin WordPress).** El objetivo de esta fase es
cerrar la dirección visual, la arquitectura de contenido y la maquetación de
alta fidelidad. La conversión a plantilla editable de WordPress es la fase
siguiente (ver `PLAN.md`).

## Stack

- HTML5 semántico + CSS propio (Tailwind compilado con Vite).
- GSAP + ScrollTrigger y Lenis para el movimiento.
- Tipografía **Aeonik** (woff2, servida en local).
- Identidad: negro `#111111`, terracota `#D79685`, blush `#EFD8CF` y blanco.

## Instalación

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera /dist
npm run preview   # sirve /dist en http://localhost:4173
```

Requiere Node 18+.

## Estructura

```
index.html                 Home (one-page editorial)
cal.html                   Página de reserva con Cal.com
tailwind.config.js         Tokens trasladados a theme.extend
design-tokens.json         Fuente de verdad del sistema visual (v2, KOOL Center)
src/styles.css             Variables, componentes y secciones
src/cal.css                Estilos de la página de reserva
src/js/main.js             Arranque + widget de WhatsApp
src/js/motion.js           Lenis, reveals y parallax
src/js/header.js           Header overlay/sólido + menú accesible
src/js/carousel.js         Carrusel infinito (ratón, táctil y teclado)
src/js/cal.js              Integración de Cal.com
public/fonts/              Aeonik (Air, Light, Regular, Medium, Bold)
public/media/              Fotografías optimizadas (WebP) del espacio
public/media/logos/        Logotipo KOOL Center (versión negra y blanca)
public/favicon.png
```

## Secciones de la home

1. Hero — “Un espacio para crecer” + etiqueta “Manresa · Formación y eventos”.
2. El espacio — presentación + foto en arco.
3. Manifiesto — terracota con pattern y datos concretos (`[COMPLETAR]` capacidad).
4. Instalaciones — fotos editoriales con pies + línea “Incluye”.
5. Formación beauty — full-bleed + disciplinas.
6. Alquiler / usos — carrusel de tipos de espacio.
7. Puestos — “¿Eres peluquero y todavía no tienes salón?”.
8. Tarifas — reuniones, formaciones de peluquería y extras.
9. Reserva — Cal.com, WhatsApp y ubicación.

## Lenguaje visual

- **Arcos** en dos puntos concretos (El espacio y Puestos), tomados de las
  hornacinas del local.
- **Pattern oficial** como fondo sutil en la sección de manifiesto.
- **Contraste tipográfico** con Aeonik: Light frente a Bold en los titulares.
- **Manifiesto en terracota** con datos concretos y `[COMPLETAR]` donde falta
  información.
- **Composición asimétrica** en Instalaciones, El espacio y Alquiler.
- **Instalaciones editoriales**: fotos 4:5 con pies breves y una línea “Incluye”,
  sin tabla numerada.
- Datos (5 puestos, 2 lavacabezas, 75") integrados en el texto, no como
  contadores protagonistas.

> El manifiesto usa el lema literal del brochure: *“Donde nacen los profesionales
> que marcan tendencia.”* Los contenidos de la web se basan en el briefing del
> mail y en el zip del cliente (brochure + manual), no en `PLAN.md`.

## Identidad y contenidos

La identidad (colores, Aeonik, logotipo, isotipo, pattern) y los contenidos
provienen del zip del cliente (`_material_cliente/`):

- `Entrega/Manual_KOOL_Center.pdf` — manual de identidad.
- `Brochure.pdf` — contenidos, instalaciones y precios.
- `PHOTO-*.jpg` — fotografías reales del espacio (usadas en la web).

> La marca del material de *look* (“KOOL space”) es una exploración visual; la
> web usa el logotipo y el naming oficiales **KOOL Center**.

## Contenido pendiente (`[REEMPLAZAR]`)

- Teléfono, email, horarios y redes sociales.
- Número de **WhatsApp Business** (enlace `wa.me` y widget flotante).
- Dominio definitivo (canonical, Open Graph y JSON-LD usan `koolcenter.example`).
- Textos legales (aviso legal, privacidad, cookies).
- Fotografías profesionales definitivas (las actuales son provisionales).

## Cal.com

`cal.html` embebe Cal.com con la paleta de la marca. Ahora mismo apunta al
perfil de prueba `samuel-hernan-dvb4jx` y muestra una nota de “vista previa”.

Para producción:

1. Crear la cuenta de Cal.com del cliente y sus tipos de evento (reunión,
   formación de peluquería, taller, formación de empresa).
2. Sustituir `data-cal-base` en `cal.html`.
3. En `src/js/cal.js`, cambiar `calLink: baseLink` por
   `calLink: \`${baseLink}/${service.slug}\`` y ajustar los `slug` a los tipos de
   evento reales.

## Medios

Las imágenes de `public/media/*.webp` están generadas y optimizadas desde las
fotos del zip (recortes 16:9, 4:5 y 4:3). Cuando lleguen las fotografías
profesionales, sustitúyelas manteniendo nombres, proporciones y `alt`, o ajusta
los `width`/`height` del HTML. El bloque del mapa es un marcador de posición con
enlace a Google Maps.

## Publicación

- El sitio listo para publicar es el **`index.html` de la raíz** (junto a `cal.html`).
  Es autosuficiente: estilos y scripts inline y las imágenes en `public/media/`.
- **GitHub Pages**: Settings → Pages → Deploy from a branch → rama `main` →
  carpeta **`/` (root)**.
- `npm run build` sigue disponible para la app Vite (`dist/`), pero **ya no se
  usa `/docs`**: se eliminó la copia publicada en `/docs` para evitar duplicados
  y desajustes entre dos copias del sitio.

## Próxima fase

Convertir esta maqueta en una **plantilla editable de WordPress**, manteniendo
el diseño y conectando Cal.com y WhatsApp Business en producción.
