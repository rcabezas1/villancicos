# Villancicos

Letra con acordes y karaoke para villancicos. Solo HTML, CSS y JavaScript, sin dependencias.

- Abrir `index.html` con un servidor estático (o GitHub Pages).
- El karaoke va por **tempo** (pulsos por minuto): cada línea dura `b` pulsos y la letra se colorea al ritmo. Se puede cambiar el tempo, transponer el tono, ocultar los acordes, activar un metrónomo y cambiar el tamaño de la letra. Tocar una línea salta a ella; barra espaciadora = pausa/seguir.
- Las canciones están en `js/canciones.js`. Los acordes van entre corchetes antes de la sílaba: `[G]Los pastores`. Una línea con `bis: true` se canta dos veces.
- Estructura: `index.html`, `css/estilos.css`, `js/canciones.js` (datos), `js/motor.js` (lógica).
