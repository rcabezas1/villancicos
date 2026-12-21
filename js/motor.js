/* Motor: lista de canciones y vista de letra con acordes (transponer, ocultar acordes, tamaño). */
const NOTAS = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const BEMOL = { Db: "C#", Eb: "D#", Gb: "F#", Ab: "G#", Bb: "A#" };
const $ = id => document.getElementById(id);
const vista = $("vista"), controles = $("controles");

let cancion = null, lineas = [], trans = 0, tam = 1;

function guardar(k, v) { try { localStorage.setItem("vill_" + k, v); } catch (e) {} }
function leer(k) { try { return localStorage.getItem("vill_" + k); } catch (e) { return null; } }

function transponer(ac, n) {
  if (!n) return ac;
  return ac.replace(/[A-G][#b]?/g, m => {
    const i = NOTAS.indexOf(BEMOL[m] || m);
    return i < 0 ? m : NOTAS[(i + n + 120) % 12];
  });
}

/* ---------- Lista ---------- */
/* Imagen de la tarjeta de portada: la misma del favicon de la pagina. */
function iconoSitio() {
  const l = document.querySelector("link[rel~=icon]");
  return l ? l.getAttribute("href").replace(/"/g, "&quot;") : "";
}

function mostrarLista() {
  cancion = null;
  $("atras").hidden = true; $("titulo").textContent = "Villancicos";
  controles.hidden = true; document.title = "Villancicos";
  document.body.classList.remove("en-cancion");
  vista.removeAttribute("data-cols");
  vista.innerHTML = '<div class="portada hero"><img class="hero-img" alt="" src="' + iconoSitio() + '"><div><h1>Villancicos</h1><p>Letra con acordes</p></div></div><ul class="lista" id="lista"></ul>' +
    '<a class="enlace" href="https://rcabezas1.github.io/novena-aguinaldos/">&#8592; Novena de Aguinaldos</a>';
  const ul = $("lista");
  /* Los inventados van al final de la lista. */
  [...CANCIONES].sort((a, b) => !!a.inventado - !!b.inventado).forEach(c => {
    const li = document.createElement("li");
    if (c.pendiente) li.innerHTML = '<span class="pend"><span></span><small></small></span>';
    else li.innerHTML = '<a><span></span><small>Ver letra &#9654;</small></a>';
    const el = li.firstChild;
    el.querySelector("span").textContent = (c.icono ? c.icono + "  " : "") + c.titulo;
    if (c.inventado) el.classList.add("inventado");
    if (c.pendiente) el.querySelector("small").textContent = "Próximamente";
    else if (c.enlace) { el.href = c.enlace; el.target = "_blank"; el.rel = "noopener"; el.querySelector("small").textContent = "Ver en LaCuerda \u2197"; }
    else el.href = "#/" + c.id;
    ul.appendChild(li);
  });
  const a = ul.querySelector("a"); if (a) a.focus({ preventScroll: true });
}

/* ---------- Canción ---------- */
function crearLinea(txt, bis) {
  const partes = txt.split(/\[([^\]]*)\]/);
  const unidades = []; // {ch, ac}
  if (partes[0]) for (const ch of partes[0]) unidades.push({ ch, ac: "" });
  for (let i = 1; i < partes.length; i += 2) {
    const t = partes[i + 1] || "";
    if (!t) unidades.push({ ch: "", ac: partes[i] });
    else [...t].forEach((ch, k) => unidades.push({ ch, ac: k === 0 ? partes[i] : "" }));
  }
  const el = document.createElement("div"); el.className = "linea";
  const chars = [], acordes = [];
  let pal = null, seg = null, tx = null;
  const nuevoSeg = ac => {
    if (!pal) { pal = document.createElement("span"); pal.className = "pal"; el.appendChild(pal); }
    seg = document.createElement("span"); seg.className = "seg" + (ac ? " con" : "");
    const a = document.createElement("span"); a.className = "ac";
    if (ac) { a.dataset.ac = ac; a.textContent = ac; acordes.push(a); } else a.innerHTML = "&nbsp;";
    tx = document.createElement("span"); tx.className = "tx";
    seg.append(a, tx); pal.appendChild(seg);
  };
  for (const u of unidades) {
    if (u.ch === " ") { pal = seg = tx = null; el.appendChild(document.createTextNode(" ")); continue; }
    if (u.ac || !seg) nuevoSeg(u.ac);
    if (!u.ch) { tx.innerHTML = "&nbsp;&nbsp;"; continue; }
    const c = document.createElement("span"); c.className = "c"; c.textContent = u.ch;
    tx.appendChild(c); chars.push(c);
  }
  if (!acordes.length) el.classList.add("sin-ac");
  if (bis) { const b = document.createElement("span"); b.className = "bis"; b.textContent = "(bis)"; el.appendChild(b); }
  return { el, chars, acordes, p: -1 };
}

function abrirCancion(c) {
  cancion = c; lineas = [];
  $("atras").hidden = false; $("titulo").textContent = c.titulo; document.title = c.titulo + " · Villancicos";
  vista.innerHTML = ""; controles.hidden = false;
  /* Canciones largas (18 lineas o mas) en 3 columnas en la TV; las cortas en 2. */
  const total = c.secciones.reduce((a, s) => a + s.lineas.length, 0);
  const cols = c.columnas || (total >= 18 ? 3 : 0);
  if (cols) vista.setAttribute("data-cols", cols); else vista.removeAttribute("data-cols");
  document.body.classList.add("en-cancion");
  c.secciones.forEach(s => {
    const sec = document.createElement("section"); sec.className = "sec";
    const et = document.createElement("div"); et.className = "etiqueta"; et.textContent = s.n; sec.appendChild(et);
    s.lineas.forEach(l => {
      const L = crearLinea(l.t, l.bis);
      sec.appendChild(L.el); lineas.push(L);
    });
    vista.appendChild(sec);
  });
  trans = 0;
  tam = Number(leer("tam")) || 1;
  document.documentElement.style.setProperty("--k", tam);
  pintarControles();
  window.scrollTo({ top: 0 });
  $("tono+").focus({ preventScroll: true });
}

/* ---------- Controles ---------- */
function pintarControles() {
  $("tono").textContent = transponer(cancion.tono, trans) + (trans ? ` (${trans > 0 ? "+" : ""}${trans})` : "");
  lineas.forEach(L => L.acordes.forEach(a => a.textContent = transponer(a.dataset.ac, trans)));
  const sin = leer("acordes") === "0";
  document.body.classList.toggle("sin-acordes", sin);
  $("acordes").setAttribute("aria-pressed", String(!sin));
}
$("tono-").onclick = () => { trans = Math.max(-11, trans - 1); pintarControles(); };
$("tono+").onclick = () => { trans = Math.min(11, trans + 1); pintarControles(); };
$("acordes").onclick = () => { guardar("acordes", leer("acordes") === "0" ? "1" : "0"); pintarControles(); };
function cambiarTam(d) {
  tam = Math.min(2.2, Math.max(0.7, +(tam + d).toFixed(2))); guardar("tam", tam);
  document.documentElement.style.setProperty("--k", tam);
}
$("menos").onclick = () => cambiarTam(-0.1);
$("mas").onclick = () => cambiarTam(0.1);

/* ---------- Rutas ---------- */
function ruta() {
  const id = decodeURIComponent((location.hash || "").replace(/^#\/?/, ""));
  const c = CANCIONES.find(x => x.id === id && !x.pendiente && !x.enlace);
  if (c) abrirCancion(c); else mostrarLista();
}
window.addEventListener("hashchange", ruta);
ruta();
