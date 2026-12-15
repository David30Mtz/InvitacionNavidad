# Una Navidad para recordar · Red Orbe Studio

Invitación web de muestra, React + Vite. No requiere servicios externos para el diseño. Decoraciones SVG, animaciones CSS, nieve, apertura de regalo, calendario, cuenta regresiva y RSVP de 1 a 6 asistentes.

## Ejecutar
Requiere Node.js compatible con Vite 8 (20.19+ o 22.12+).

```bash
npm install
npm run dev
```

Para producción: `npm run build` (salida `dist`). En Vercel selecciona Vite, raíz `./`, comando `npm run build` y salida `dist`.

## Personalizar
En `src/data/invitation.js`: `host`, `date` (fecha ISO con zona horaria), `venue`, `address`, `mapUrl`, `agenda`, `dress`, `message`. La fecha, horario y agenda son ejemplos de una cena del 24 de diciembre de 2026. No son datos de un evento real. Edita `index.html` para título y metadatos. El favicon ya está incluido.

Para habilitar WhatsApp, escribe el número internacional sin + ni espacios (52 y diez dígitos en México) en `whatsapp` y cambia `demo` a `false`. Sin teléfono, el formulario prepara y permite copiar el mensaje; no envía datos a terceros. El selector cuenta al invitado y sus acompañantes, no controla cupo general.

Música: pon un MP3 autorizado en `public/audio/musica.mp3` y cambia `music` a `'/audio/musica.mp3'`. No se incluye audio. La música comienza al abrir el regalo, si el navegador lo permite.

Personaliza los estilos en `src/styles.css` y las decoraciones en `src/components/Decor.jsx`. No incluyas `node_modules` en Git.

## Novedades V2
Pueblo invernal vectorial, estrellas, trineo, apertura con destellos, separador festivo, esfera de nieve con tres deseos interactivos y botón para compartir. Los deseos son mensajes prediseñados, no se envían ni almacenan datos. Compartir usa la función nativa del dispositivo o copia el enlace, cuando esté disponible.
