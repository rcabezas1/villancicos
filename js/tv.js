/* Modo TV: letra a dos columnas lo más grande posible (sin scroll), solo el botón de empezar
   y navegación con el control remoto (flechas, OK, Atrás, teclas de reproducción). */
(function () {
  const raiz = document.documentElement;
  const vista = document.getElementById("vista");

  function debeSerTV() {
    const q = new URLSearchParams(location.search).get("tv");
    if (q === "1") return true;
    if (q === "0") return false;
    return innerWidth >= 1600 ||
      /Tizen|Web0S|WebOS|SmartTV|SMART-TV|Android TV|BRAVIA|HbbTV|CrKey|Roku|AFT/i.test(navigator.userAgent);
  }

  const desborda = m => m.scrollHeight > m.clientHeight + 1 || m.scrollWidth > m.clientWidth + 1;

  let ajustando = 0;
  function ajustar() {
    cancelAnimationFrame(ajustando);
    ajustando = requestAnimationFrame(() => {
      if (!raiz.classList.contains("tv") || !document.body.classList.contains("en-cancion")) return;
      let lo = 16, hi = 140;
      while (lo < hi) {
        const mid = Math.ceil((lo + hi) / 2);
        vista.style.setProperty("--tvm", mid + "px");
        if (desborda(vista)) hi = mid - 1; else lo = mid;
      }
      vista.style.setProperty("--tvm", lo + "px");
    });
  }

  function aplicar() {
    raiz.classList.toggle("tv", debeSerTV());
    ajustar();
  }

  function enfocables() {
    return [...document.querySelectorAll("a[href],button")].filter(e => !e.hidden && e.getClientRects().length > 0);
  }
  function mover(d) {
    const l = enfocables(); if (!l.length) return;
    const i = l.indexOf(document.activeElement);
    const n = i < 0 ? 0 : Math.min(l.length - 1, Math.max(0, i + d));
    l[n].focus();
  }

  function teclas(e) {
    if (!raiz.classList.contains("tv")) return;
    const k = e.key, c = e.keyCode;
    const enCancion = document.body.classList.contains("en-cancion");
    const play = document.getElementById("play");
    if (k === "ArrowDown" || k === "ArrowRight") { e.preventDefault(); mover(1); }
    else if (k === "ArrowUp" || k === "ArrowLeft") { e.preventDefault(); mover(-1); }
    else if (k === "Escape" || k === "Backspace" || c === 10009 || c === 461) {
      if (enCancion) { e.preventDefault(); location.hash = "#/"; }
    } else if (enCancion && (k === "MediaPlayPause" || k === "MediaPlay" || k === "MediaPause" || c === 415 || c === 19 || c === 10252)) {
      e.preventDefault(); play.click();
    } else if (enCancion && k === "Enter" && document.activeElement === document.body) {
      e.preventDefault(); play.click();
    }
  }

  document.addEventListener("keydown", teclas, true);
  window.addEventListener("resize", aplicar);
  new MutationObserver(ajustar).observe(vista, { childList: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustar);
  aplicar();
})();
