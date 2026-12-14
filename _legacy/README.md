# _legacy · Versiones anteriores

Esta carpeta guarda material histórico de KOOL Center. **No forma parte del sitio publicado** y ninguna página de la web actual enlaza a estos archivos.

## Contenido

| Archivo | Qué es |
| --- | --- |
| `a.html` | Versión anterior (v2, Aeonik + Tailwind) de la home. Depende de Vite y de `src/`; no funciona como HTML suelto. |
| `propuesta-b.html` | Propuesta visual B sobre la base v3. Es autónoma: se puede abrir directamente. |
| `propuesta-c.html` | Propuesta visual C sobre la base v3. Es autónoma: se puede abrir directamente. |
| `KOOL_Center_Proposta_2_Revista.html` | Propuesta editorial antigua, autónoma (carga Lenis desde CDN). |
| `design-tokens.json` | Tokens del sistema visual v2 (ya no es la fuente de verdad de la web actual). |
| `src/`, `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js` | Flujo antiguo con Vite/Tailwind que solo usaba `a.html`. |
| `dist/` | Build antiguo con Vite (artefacto, no versionado). |
| `node_modules/` | Dependencias del flujo antiguo (no versionado). |

## Notas

- `propuesta-b.html` y `propuesta-c.html` usan rutas relativas `../public/media/...`, así que siguen mostrando las fotos.
- `a.html` necesita su build histórico. Si quieres recuperarlo:
  ```bash
  cd _legacy
  npm install
  npm run dev
  ```
  (El `vite.config.js` de esta carpeta apunta a `a.html`.)
- El sitio actual vive en la raíz del repositorio: `index.html`, `cal.html` y `public/`.
