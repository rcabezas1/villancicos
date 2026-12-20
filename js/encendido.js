/* Pantalla siempre encendida mientras la página está abierta (evita el reposo del televisor). */
/* Evita el reposo de la pantalla con la API Wake Lock.
   No se usa un video oculto en bucle: en televisores Samsung el reproductor se queda con las teclas
   del control remoto y dejan de llegar a la pagina. */
function mantenerPantallaEncendida() {
  let candado = null;

  async function pedirCandado() {
    if (!("wakeLock" in navigator) || document.visibilityState !== "visible") return;
    try {
      candado = await navigator.wakeLock.request("screen");
      candado.addEventListener("release", () => { candado = null; });
    } catch (e) { candado = null; }
  }

  pedirCandado();
  ["keydown", "pointerdown", "click"].forEach(ev => window.addEventListener(ev, () => {
    if (!candado) pedirCandado();
  }, true));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") pedirCandado();
  });
  setInterval(() => { if (document.visibilityState === "visible" && !candado) pedirCandado(); }, 15000);
}

mantenerPantallaEncendida();
