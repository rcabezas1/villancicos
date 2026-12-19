/* Motor: lista de canciones, vista de canción y karaoke por tempo. */
const NOTAS = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const BEMOL = { Db: "C#", Eb: "D#", Gb: "F#", Ab: "G#", Bb: "A#" };
const $ = id => document.getElementById(id);
const vista = $("vista"), controles = $("controles");

let cancion = null, lineas = [], items = [], fin = 0;
let bpm = 100, trans = 0, tam = 1, pos = 0, previo = 0, ultimo = 0;
let sonando = false, metro = false, actual = -1, audio = null, bloqueo = null;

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
function mostrarLista() {
  detener();
  cancion = null;
  $("atras").hidden = true; $("titulo").textContent = "Villancicos";
  controles.hidden = true; document.title = "Villancicos";
  document.body.classList.remove("en-cancion");
  vista.innerHTML = '<div class="portada"><h1>Villancicos</h1><p>Letra con acordes y karaoke</p></div><ul class="lista" id="lista"></ul>' +
    '<a class="enlace" href="https://rcabezas1.github.io/novena-aguinaldos/">&#8592; Novena de Aguinaldos</a>';
  const ul = $("lista");
  CANCIONES.forEach(c => {
    const li = document.createElement("li");
    if (c.pendiente) li.innerHTML = '<span class="pend"><span></span><small></small></span>';
    else li.innerHTML = '<a><span></span><small>Karaoke &#9654;</small></a>';
    const el = li.firstChild;
    el.querySelector("span").textContent = c.titulo;
    if (c.pendiente) el.querySelector("small").textContent = "Próximamente";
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
  detener();
  cancion = c; lineas = []; items = [];
  $("atras").hidden = false; $("titulo").textContent = c.titulo; document.title = c.titulo + " · Villancicos";
  vista.innerHTML = ""; controles.hidden = false;
  document.body.classList.add("en-cancion");
  let t = 0; const secs = [];
  c.secciones.forEach(s => {
    const sec = document.createElement("section"); sec.className = "sec";
    const et = document.createElement("div"); et.className = "etiqueta"; et.textContent = s.n; sec.appendChild(et);
    const its = [];
    s.lineas.forEach(l => {
      const L = crearLinea(l.t, l.bis); const idx = lineas.length;
      L.el.addEventListener("click", () => saltar(idx));
      sec.appendChild(L.el); lineas.push(L);
      const reps = l.bis ? 2 : 1;
      for (let r = 0; r < reps; r++) its.push({ l: idx, dur: l.b });
    });
    vista.appendChild(sec);
    secs.push({ its, pausa: s.pausa == null ? 2 : s.pausa });
  });
  /* "orden" (opcional): secuencia de secciones que se cantan; permite repetir una sección (p. ej. el coro) sin mostrarla varias veces. */
  (c.orden || secs.map((_, k) => k)).forEach(k => {
    secs[k].its.forEach(it => { items.push({ l: it.l, ini: t, dur: it.dur }); t += it.dur; });
    t += secs[k].pausa;
  });
  fin = t;
  bpm = Number(leer("bpm_" + c.id)) || c.bpm; trans = 0;
  tam = Number(leer("tam")) || 1;
  document.documentElement.style.setProperty("--k", tam);
  pintarControles(); reiniciar();
  $("play").focus({ preventScroll: true });
}

function setP(L, p) {
  if (L.p === p) return; L.p = p;
  const x = p * L.chars.length;
  L.chars.forEach((c, k) => c.style.setProperty("--f", Math.min(1, Math.max(0, x - k)).toFixed(3)));
}

const CANTO = 0.88; // parte de la línea que dura el canto; el resto es respiro
function actualizar() {
  const prog = lineas.map(() => 0); let cur = -1;
  items.forEach(it => {
    if (pos < it.ini) return;
    const f = Math.min(1, (pos - it.ini) / (it.dur * CANTO));
    prog[it.l] = f; if (pos < it.ini + it.dur) cur = it.l;
  });
  if (cur < 0 && pos >= 0 && pos < fin) { cur = actual; }
  lineas.forEach((L, i) => setP(L, prog[i]));
  if (cur !== actual) {
    if (actual >= 0 && lineas[actual]) lineas[actual].el.classList.remove("actual");
    actual = cur;
    if (cur >= 0) {
      lineas[cur].el.classList.add("actual");
      if (sonando && !document.documentElement.classList.contains("tv")) lineas[cur].el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }
  const cont = Math.ceil(-pos);
  let el = document.querySelector(".conteo");
  if (pos < 0) {
    if (!el) { el = document.createElement("div"); el.className = "conteo"; document.body.appendChild(el); }
    el.textContent = cont;
  } else if (el) el.remove();
}

function clic(acento) {
  if (!audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.frequency.value = acento ? 1500 : 1000; o.type = "square";
  g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
  o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + 0.07);
}

function cuadro(ahora) {
  if (!sonando) return;
  const dt = Math.min(0.1, (ahora - ultimo) / 1000); ultimo = ahora;
  previo = pos; pos += dt * bpm / 60;
  if (metro && Math.floor(pos) !== Math.floor(previo)) clic(((Math.floor(pos) % cancion.compas) + cancion.compas) % cancion.compas === 0);
  if (pos >= fin) { pos = fin; actualizar(); detener(); return; }
  actualizar(); requestAnimationFrame(cuadro);
}

async function pedirPantalla() {
  try { if (navigator.wakeLock) bloqueo = await navigator.wakeLock.request("screen"); } catch (e) {}
}
function empezar() {
  if (!cancion) return;
  if (pos >= fin) reiniciar();
  if (!audio) { try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  if (audio && audio.state === "suspended") audio.resume();
  sonando = true; ultimo = performance.now(); previo = pos;
  $("play").innerHTML = "&#10074;&#10074; Pausa"; pedirPantalla();
  requestAnimationFrame(cuadro);
}
function detener() {
  sonando = false;
  const p = $("play"); if (p) p.innerHTML = "&#9654; " + (pos > 0 && pos < fin ? "Seguir" : "Empezar");
  try { if (bloqueo) { bloqueo.release(); bloqueo = null; } } catch (e) {}
}
function reiniciar() {
  const era = sonando; sonando = false;
  pos = -cancion.compas; actual = -1; lineas.forEach(L => L.el.classList.remove("actual"));
  actualizar(); window.scrollTo({ top: 0 });
  $("play").innerHTML = "&#9654; Empezar";
  if (era) empezar();
}
function saltar(i) {
  const it = items.find(x => x.l === i); if (!it) return;
  pos = it.ini; actualizar();
  if (!sonando) { $("play").innerHTML = "&#9654; Seguir"; }
}

/* ---------- Controles ---------- */
function pintarControles() {
  $("bpm").textContent = bpm;
  $("tono").textContent = transponer(cancion.tono, trans) + (trans ? ` (${trans > 0 ? "+" : ""}${trans})` : "");
  lineas.forEach(L => L.acordes.forEach(a => a.textContent = transponer(a.dataset.ac, trans)));
  const sin = leer("acordes") === "0";
  document.body.classList.toggle("sin-acordes", sin);
  $("acordes").setAttribute("aria-pressed", String(!sin));
  $("metro").setAttribute("aria-pressed", String(metro));
}
$("play").onclick = () => sonando ? detener() : empezar();
$("reiniciar").onclick = reiniciar;
$("bpm-").onclick = () => { bpm = Math.max(40, bpm - 5); guardar("bpm_" + cancion.id, bpm); pintarControles(); };
$("bpm+").onclick = () => { bpm = Math.min(220, bpm + 5); guardar("bpm_" + cancion.id, bpm); pintarControles(); };
$("tono-").onclick = () => { trans = Math.max(-11, trans - 1); pintarControles(); };
$("tono+").onclick = () => { trans = Math.min(11, trans + 1); pintarControles(); };
$("acordes").onclick = () => { guardar("acordes", leer("acordes") === "0" ? "1" : "0"); pintarControles(); };
$("metro").onclick = () => { metro = !metro; pintarControles(); };
function cambiarTam(d) {
  tam = Math.min(2.2, Math.max(0.7, +(tam + d).toFixed(2))); guardar("tam", tam);
  document.documentElement.style.setProperty("--k", tam);
}
$("menos").onclick = () => cambiarTam(-0.1);
$("mas").onclick = () => cambiarTam(0.1);
document.addEventListener("keydown", e => {
  if (!cancion || (e.target.closest && e.target.closest("button,a"))) return;
  if (e.key === " " || e.key === "MediaPlayPause") { e.preventDefault(); sonando ? detener() : empezar(); }
  else if (e.key === "r" || e.key === "R") reiniciar();
});

/* ---------- Rutas ---------- */
function ruta() {
  const id = decodeURIComponent((location.hash || "").replace(/^#\/?/, ""));
  const c = CANCIONES.find(x => x.id === id && !x.pendiente);
  if (c) abrirCancion(c); else mostrarLista();
}
window.addEventListener("hashchange", ruta);
ruta();
