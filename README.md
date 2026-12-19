# Villancicos

Letra con acordes para villancicos. Solo HTML, CSS y JavaScript, sin dependencias.

- Abrir `index.html` con un servidor estático (o GitHub Pages).
- Se puede transponer el tono, ocultar los acordes y cambiar el tamaño de la letra. En pantallas de TV se activa solo un modo de dos columnas con letra lo más grande posible (`?tv=1` lo fuerza, `?tv=0` lo desactiva) y se maneja con las flechas del control.
- Las canciones están en `js/canciones.js`. Los acordes van entre corchetes antes de la sílaba: `[G]Los pastores`. Una línea con `bis: true` muestra "(bis)".
- Estructura: `index.html`, `css/estilos.css`, `js/canciones.js` (datos), `js/motor.js` (lógica).
