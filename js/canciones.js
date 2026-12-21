/* Canciones. Formato: acordes entre corchetes justo antes de la sílaba, [G]Letra.
   b = pulsos que dura la línea · bis = se canta dos veces · pausa = pulsos de silencio tras la sección.
   Para añadir una canción, copia un bloque y rellénalo. pendiente:true la muestra como "Próximamente". */
/* Coro de "Los peces en el río" (se repite tras cada estrofa). */
const CORO_PECES = () => ({ n: "Coro", lineas: [
  { t: "[Am]Pero mira cómo beben los peces en el [E]río", b: 6 },
  { t: "[E7]Pero mira cómo beben por ver al Dios naci[Am]do", b: 6 },
  { t: "[Am]Beben y beben y vuelven a be[E]ber", b: 5 },
  { t: "[E7]Los peces en el río por ver a Dios na[Am]cer", b: 5 }
] });

/* Estribillo de "Antón Tiruliru Liru" (cada línea se canta dos veces). */
const ESTRIBILLO_ANTON = () => ({ n: "Estribillo", lineas: [
  { t: "Y An[A]tón tiruliruliru y [E]Antón tiruliru[A]lá", b: 6, bis: true },
  { t: "¡[D]Jesús al pe[A]sebre va[E]mos a ado[A]rar!", b: 5, bis: true }
] });

const CANCIONES = [
  {
    id: "tutaina", icono: "🥁", titulo: "Tutaina", columnas: 3, tono: "D", bpm: 95, compas: 4,
    secciones: [
      { n: "Estrofa", lineas: [
        { t: "[D]Los pastores de Belén", b: 4 },
        { t: "Vienen a adorar al niño", b: 4 },
        { t: "La [G]virgen y san [Em]José", b: 4 },
        { t: "Lo [A]reciben con cari[D]ño.", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[D]Tutaina tuturu[G]ma,", b: 4 },
        { t: "Tuta[A]ina tuturu[D]maina", b: 4 },
        { t: "Tutaina tuturu[G]ma, turuma,", b: 4 },
        { t: "[A]Tutaina tuturu[D]maina.", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[D]Tres reyes vienen también", b: 4 },
        { t: "Con incienso mirra y oro", b: 4 },
        { t: "A [G]ofrendar a Dios su [Em]bien", b: 4 },
        { t: "Con [A]el más grande te[D]soro", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[D]Tutaina tuturu[G]ma,", b: 4 },
        { t: "Tuta[A]ina tuturu[D]maina", b: 4 },
        { t: "Tutaina tuturu[G]ma, turuma,", b: 4 },
        { t: "[A]Tutaina tuturu[D]maina.", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[D]Vamos todos a cantar", b: 4 },
        { t: "[D]Con amor y alegría", b: 4 },
        { t: "Por[G]que acaba de lle[Em]gar", b: 4 },
        { t: "De [A]los cielos el Me[D]sías", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[D]Tutaina tuturu[G]ma,", b: 4 },
        { t: "Tuta[A]ina tuturu[D]maina", b: 4 },
        { t: "Tutaina tuturu[G]ma, turuma,", b: 4 },
        { t: "[A]Tutaina tuturu[D]maina.", b: 4 }
      ] }
    ]
  },
  {
    id: "los-peces-en-el-rio", icono: "🐟", titulo: "Los peces en el río", tono: "Am", bpm: 100, compas: 4,
    secciones: [
      { n: "Estrofa", lineas: [
        { t: "[Am]La Virgen se está pei[E]nando", b: 4 },
        { t: "[E7]Entre corti[Am]na y cortina", b: 4 },
        { t: "[Am]Sus cabellos son de o[E]ro", b: 4 },
        { t: "[E7]Y el peine de plata fi[Am]na", b: 4 }
      ] },
      CORO_PECES(),
      { n: "Estrofa", lineas: [
        { t: "[Am]La Virgen lava paña[E]les", b: 4 },
        { t: "[E7]Y los tiende en el ro[Am]mero", b: 4 },
        { t: "[Am]Los angelitos cantan[E]do", b: 4 },
        { t: "[E7]Y el romero floreci[Am]do", b: 4 }
      ] },
      CORO_PECES(),
      { n: "Estrofa", lineas: [
        { t: "[Am]La Virgen se está lavan[E]do", b: 4 },
        { t: "[E7]Con un poco de ja[Am]bón", b: 4 },
        { t: "[Am]Se le picaron las ma[E]nos", b: 4 },
        { t: "[E7]Manos de mi cora[Am]zón", b: 4 }
      ] },
      CORO_PECES()
    ]
  },
  {
    id: "mi-burrito-sabanero", icono: "🐴", titulo: "Mi burrito sabanero", enlace: "https://acordes.lacuerda.net/villancicos/burrito_sabanero.shtml"
  },
  {
    id: "pollito-parrillero", icono: "🐥", inventado: true, titulo: "Pollito parrillero", tono: "G", bpm: 100, compas: 4,
    secciones: [
      { n: "Estrofa", lineas: [
        { t: "[G]Un pollito parrillero", b: 4 },
        { t: "Se escapó de la cocina", b: 4 },
        { t: "[C]Con su bufanda de lana", b: 4 },
        { t: "[D7]Rumbo al portal se enca[G]mina", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Pío, pío, pío, pío", b: 4 },
        { t: "Vamos todos al portal", b: 4 },
        { t: "[C]Pío, pío, pío, pío", b: 4 },
        { t: "[D7]Que llegó la Navi[G]dad", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[G]Lleva un moño de colores", b: 4 },
        { t: "Y un tomate en la mochila", b: 4 },
        { t: "[C]Para el niño que ha nacido", b: 4 },
        { t: "[D7]Y su madre que lo arru[G]lla", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Pío, pío, pío, pío", b: 4 },
        { t: "Vamos todos al portal", b: 4 },
        { t: "[C]Pío, pío, pío, pío", b: 4 },
        { t: "[D7]Que llegó la Navi[G]dad", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[G]Los pastores lo invitaron", b: 4 },
        { t: "A cantar junto a la lumbre", b: 4 },
        { t: "[C]Y entre risas y villancicos", b: 4 },
        { t: "[D7]Bailó la noche en[G]tera", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Pío, pío, pío, pío", b: 4 },
        { t: "Vamos todos al portal", b: 4 },
        { t: "[C]Pío, pío, pío, pío", b: 4 },
        { t: "[D7]Que llegó la Navi[G]dad", b: 4 }
      ] }
    ]
  },
  {
    id: "villancico-del-programador", icono: "💻", inventado: true, titulo: "Villancico del programador", tono: "G", bpm: 100, compas: 4,
    secciones: [
      { n: "Estrofa", lineas: [
        { t: "[G]Ya se acabó el último sprint", b: 4 },
        { t: "Y el tablero está en verde", b: 4 },
        { t: "[C]Ni una alerta suena hoy", b: 4 },
        { t: "[D7]Que la paz nos lle[G]gue", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Deploy, deploy, deploy, deploy", b: 4 },
        { t: "Que ha llegado la Navidad", b: 4 },
        { t: "[C]Commit, commit, push y merge", b: 4 },
        { t: "[D7]Y a brindar en fami[G]lia", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[G]Los testers traen incienso y paz", b: 4 },
        { t: "Los devs traen el café", b: 4 },
        { t: "[C]Y el código heredado hoy", b: 4 },
        { t: "[D7]Descansa sin rei[G]nar", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Deploy, deploy, deploy, deploy", b: 4 },
        { t: "Que ha llegado la Navidad", b: 4 },
        { t: "[C]Commit, commit, push y merge", b: 4 },
        { t: "[D7]Y a brindar en fami[G]lia", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[G]Un año nuevo va a llegar", b: 4 },
        { t: "Sin deuda técnica ya", b: 4 },
        { t: "[C]Con tests que pasan a la primera", b: 4 },
        { t: "[D7]Y docs al día por fi[G]n", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Deploy, deploy, deploy, deploy", b: 4 },
        { t: "Que ha llegado la Navidad", b: 4 },
        { t: "[C]Commit, commit, push y merge", b: 4 },
        { t: "[D7]Y a brindar en fami[G]lia", b: 4 }
      ] }
    ]
  },
  {
    id: "adeste-fideles", icono: "⛪", titulo: "Adeste fideles", tono: "G", bpm: 80, compas: 4,
    secciones: [
      { n: "Estrofa", lineas: [
        { t: "[G]Adeste, fi[D]deles, [G]laeti tri[D]umphan[G]tes,", b: 4 },
        { t: "[G]Venite, venite in [D]Bethle[G]hem;", b: 4 },
        { t: "[C]Natum vi[G]dete [D]Regem ange[G]lorum:", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Venite adoremus, [D]venite adoremus,", b: 4 },
        { t: "[G]Venite adoremus [D]Domi[G]num", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[G]Deum de [D]Deo, [G]lumen de [D]lumi[G]ne,", b: 4 },
        { t: "[G]Gestant puel[D]lae vis[G]cera;", b: 4 },
        { t: "[C]Deum ve[G]rum, [D]genitum non fac[G]tum:", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Venite adoremus, [D]venite adoremus,", b: 4 },
        { t: "[G]Venite adoremus [D]Domi[G]num", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[G]Cantet nunc [D]io [G]chorus ange[D]lo[G]rum,", b: 4 },
        { t: "[G]Cantet nunc [D]aula cae[G]lestium:", b: 4 },
        { t: "[C]Gloria in ex[G]celsis [D]De[G]o:", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Venite adoremus, [D]venite adoremus,", b: 4 },
        { t: "[G]Venite adoremus [D]Domi[G]num", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[G]Ergo qui [D]natus [G]die ho[D]dier[G]na,", b: 4 },
        { t: "[G]Jesu, [D]tibi sit [G]gloria,", b: 4 },
        { t: "[C]Patris ae[G]terni [D]Verbum ca[G]ro factum:", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Venite adoremus, [D]venite adoremus,", b: 4 },
        { t: "[G]Venite adoremus [D]Domi[G]num", b: 4 }
      ] }
    ]
  },
  {
    id: "anton-tiruliru-liru", icono: "👶", titulo: "Antón Tiruliru Liru", tono: "A", bpm: 90, compas: 4,
    secciones: [
      ESTRIBILLO_ANTON(),
      { n: "Estrofa 1", lineas: [
        { t: "[A]Duérmete [D]Niño chiqui[A]to", b: 6 },
        { t: "[E]que la noche viene [A]ya;", b: 6 },
        { t: "[A]cierra pronto [D]tus ojito[A]s", b: 6 },
        { t: "[E]que el viento te arrulla[A]rá.", b: 6 }
      ] },
      ESTRIBILLO_ANTON(),
      { n: "Estrofa 2", lineas: [
        { t: "[A]Duérmete [D]Niño chiqui[A]to", b: 6 },
        { t: "[E]que tu Madre vela[A]rá;", b: 6 },
        { t: "[A]cierra pronto [D]tus ojito[A]s", b: 6 },
        { t: "[E]porque la entristece[A]rás.", b: 6 }
      ] },
      ESTRIBILLO_ANTON()
    ]
  },
  {
    id: "noche-de-paz", icono: "🌙", titulo: "Noche de paz", tono: "A", bpm: 60, compas: 3,
    secciones: [
      { n: "Estrofa", lineas: [
        { t: "[A]Noche de paz, noche de amor", b: 4 },
        { t: "[E]Todo duerme [A]en derred[A7]or", b: 4 },
        { t: "[D]Entre los astros [A]que esparcen [A7]su luz", b: 4 },
        { t: "[D]Bella anunciando [A]al niño Jesús", b: 4 },
        { t: "[E]Brilla la estrella [A]de paz", b: 4 },
        { t: "[A]Brilla la [E]estrella [A]de amor", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[A]Noche de paz, noche de amor", b: 4 },
        { t: "[E]Ved, que [A]bello resplandor", b: 4 },
        { t: "[D]Luz en el rostro [A]del niño [A7]Jesus", b: 4 },
        { t: "[D]En el pesebre [A]del mundo la luz", b: 4 },
        { t: "[E]Astro de eterno [A]fulgor,", b: 4 },
        { t: "[A]astro de [E]eterno [A]fulgor", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[A]Noche de paz, noche de amor", b: 4 },
        { t: "[E]Oye humilde [A]el fiel [A7]pastor", b: 4 },
        { t: "[D]Coros celestes [A]que aclaman salud", b: 4 },
        { t: "[D]Gracias y glorias en [A]gran plenitud", b: 4 },
        { t: "[E]Por nuestro [A]buen redentor", b: 4 },
        { t: "[A]Por nuestro [E]buen [A]redentor", b: 4 }
      ] }
    ]
  }
];
