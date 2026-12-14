# KOOL Center · Espacio de formación y eventos

Web de **KOOL Center** (Manresa): home de una página y página de reserva conectada a **Cal.com**.

El sitio es **HTML estático autocontenido**: no hay que compilar ni instalar dependencias para publicarlo. Cada página lleva su CSS y su JS incrustados y comparte las fotos, fuentes y logos de `public/`.

## Stack

- HTML5 semántico + CSS propio + JavaScript vanilla (todo inline en cada página).
- Tipografía **Manrope** (Google Fonts), con Aeonik/Arial como respaldo.
- Identidad: fondo cálido `#f3e9e4`, tinta `#2a1d19`, terracota `#c4694f`, tarjetas `#fbf6f3`.
- Sin frameworks, sin build, sin dependencias locales.

## Estructura

```
index.html      Home de una página (hero, espacios, formación, tarifas, reserva…)
cal.html        Página de reserva con el calendario de Cal.com
public/         Fotos (WebP), fuentes y logos compartidos
  favicon.png
  fonts/
  media/
  media/logos/
_legacy/        Versiones y flujo antiguos (no se publican, ver _legacy/README.md)
_material_cliente/  Material original del cliente (no versionado)
deploy/         Demos de WordPress/Cal.com ajenas al sitio publicado
```

Todo el sitio usa rutas **relativas** (`./public/media/...`), así funciona igual en local, en GitHub Pages y en cualquier subcarpeta.

## Ver el sitio en local

No hace falta `npm install` ni `npm run dev`. Sirve la raíz del repositorio con cualquier servidor estático:

```bash
python3 -m http.server 8080
# http://localhost:8080/
```

Abre también `http://localhost:8080/cal.html`. El embed de Cal.com necesita un origen `http(s)`, por eso no se previsualiza bien abriendo el archivo con `file://`.

## Publicación

GitHub Pages sirve **la raíz de la rama `main`** tal cual:

- `index.html` es la portada.
- `.nojekyll` evita el procesado de Jekyll (necesario para `_legacy/` y rutas con `_`).
- No hay paso de build: lo que hay en el repositorio es lo que se publica.

## Páginas

### `index.html` — Home

Secciones: hero fotográfico, presentación, espacios (bento), galería, formación beauty, puestos de peluquería, reseñas, tarifas (media jornada / jornada completa), FAQ, cierre de reserva y footer. El CTA **“Reservar online”** enlaza a `./cal.html`.

Incluye selector ES/CA, menú a pantalla completa, carrusel, parallax y animaciones de scroll, todo con JS propio y respetando `prefers-reduced-motion`.

### `cal.html` — Reserva

Página centrada en la reserva: logo y enlace de vuelta, una línea discreta de precios, el embed de Cal.com como protagonista y un pie con dirección, horario y “Cómo llegar”.

- La cuenta y el evento se definen al inicio del `<script>`: `CAL_USER` y `CAL_EVENT`.
- Con `CAL_EVENT` vacío se muestra el listado del perfil para que el usuario elija qué reservar; con un slug (`sala-privada`, `sala-equipada`, `formacion-beauty`…) se abre ese evento directamente.
- La paleta del embed se define en `uiOptions.cssVarsPerTheme` dentro del `<script>` de la propia página (tema claro y `cal-brand` terracota).

Para producción:

1. Confirmar el usuario real de Cal.com en `CAL_USER`.
2. Revisar los tipos de evento y sus slugs en Cal.com.
3. Opcional: fijar `CAL_EVENT` a un evento concreto; dejar `''` para mostrar el listado.

## Contenido pendiente (`[REEMPLAZAR]`)

- Teléfono, email, horarios definitivos y redes sociales (ahora hay un WhatsApp de ejemplo `34600000000`).
- Dominio definitivo (`koolcenter.example` en canonical/Open Graph/JSON-LD).
- Textos legales (aviso legal, privacidad, cookies).
- Sustituir la cuenta de prueba de Cal.com por la del cliente.

## Histórico

Las propuestas anteriores (`a.html`, `propuesta-b.html`, `propuesta-c.html`, `KOOL_Center_Proposta_2_Revista.html`), los tokens v2 y el flujo con Vite/Tailwind están archivados en **`_legacy/`**. No forman parte del sitio ni de la publicación.
