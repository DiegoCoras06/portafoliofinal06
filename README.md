# Portafolio Diego Coras · v3

Sitio estático (HTML + CSS + JS, sin build). Ábrelo con un servidor local (Live Server de VS Code, o `python -m http.server`) — el modo offline (PWA) y `localStorage` necesitan http(s), no `file://`.

## Qué editar
Todo lo personal está en **`data.js`**:
- `SITE.email`, `SITE.github`, `SITE.formspreeId`, `SITE.siteUrl`
- `PROJECTS`: cada proyecto tiene `demo` y `code` (si quedan vacíos, el botón no aparece) y textos en ES y EN
- `TIMELINE`, `CERTS` (certificaciones), `DEFAULT_RECS` (recomendaciones de ejemplo)

Textos de la interfaz (ES/EN): `i18n.js`.

## Pendientes que solo tú puedes completar
1. **Demo de Taskly** y los enlaces de código de cada proyecto → `data.js`
2. **Formulario real**: crea un form en formspree.io y pega el ID en `SITE.formspreeId`. Sin ID, abre tu app de correo con el mensaje listo.
3. **Open Graph**: tras publicar, cambia en `index.html` las rutas `assets/og-image.png` por la URL absoluta (ej. `https://tu-sitio.netlify.app/assets/og-image.png`) para que WhatsApp/LinkedIn muestren la imagen.
4. **Recomendaciones**: las 3 de ejemplo están marcadas "ejemplo"; reemplázalas por reales.
5. **Certificaciones**: agrégalas en `CERTS`.

## Publicar
Arrastra la carpeta a https://app.netlify.com/drop (o Vercel / GitHub Pages).

## Atajos
`Ctrl+K` / `⌘K` paleta de comandos · botones EN/ES y ☾/☀ en la barra.
