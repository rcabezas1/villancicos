/* Televisores con "bola azul" (modo puntero del navegador): las flechas mueven un cursor y OK hace clic.
   En modo TV se agrandan los botones de la barra superior para que sea facil acertarles con el cursor. */
(function () {
  const estilo = document.createElement("style");
  estilo.textContent =
    "html.tv .barra .boton{font-size:1.4rem !important;padding:.5rem 1.4rem !important}" +
    "html.tv #titulo{font-size:1.8rem}";
  document.head.appendChild(estilo);
})();
