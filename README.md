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

## v6 · Capa inmersiva 3D
- `immersive.js` + `immersive.css` (se cargan después de los archivos originales; no cambian contenido).
- Fondo WebGL "viaje por el túnel": la cámara avanza con el scroll, núcleo holográfico con shaders, anillos hexagonales, rejilla synthwave e hitos 3D por sección. Clic en cualquier parte = pulso de energía.
- Secuencia de arranque (1 vez por sesión, clic para saltar), HUD con sección/progreso/reloj, navegación por puntos, retícula de cursor, tarjetas holográficas, botones magnéticos y títulos que se "decodifican".
- Respeta `prefers-reduced-motion`, baja la resolución sola si el equipo va lento y, sin WebGL, vuelve a la escena anterior.
- Para quitarla: borra las dos líneas de `immersive.*` en `index.html`.
