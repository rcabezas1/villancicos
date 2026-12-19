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
  { t: "Y An[D]tón tiruliruliru y An[A7]tón tiruliru[D]lá", b: 6, bis: true },
  { t: "¡Je[G]sús al pe[D]sebre [A7]vamos a ado[D]rar!", b: 5, bis: true }
] });

const CANCIONES = [
  {
    id: "tutaina", titulo: "Tutaina", tono: "G", bpm: 95, compas: 4,
    secciones: [
      { n: "Estrofa", lineas: [
        { t: "[G]Los pastores de Belén", b: 4 },
        { t: "Vienen a adorar al niño", b: 4 },
        { t: "[C]La virgen y san José", b: 4 },
        { t: "[D]Lo reciben con [G]cariño.", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Tutaina tuturu[C]ma,", b: 4 },
        { t: "Tuta[D]ina tuturu[G]maina", b: 4 },
        { t: "Tutaina tuturu[C]ma, turuma,", b: 4 },
        { t: "[D]Tutaina tuturu[G]maina.", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[G]Tres reyes vienen también", b: 4 },
        { t: "Con incienso mirra y oro", b: 4 },
        { t: "A ofren[C]dar a Dios su bien", b: 4 },
        { t: "[D]Con el más grande [G]tesoro", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Tutaina tuturu[C]ma,", b: 4 },
        { t: "Tuta[D]ina tuturu[G]maina", b: 4 },
        { t: "Tutaina tuturu[C]ma, turuma,", b: 4 },
        { t: "[D]Tutaina tuturu[G]maina.", b: 4 }
      ] },
      { n: "Estrofa", lineas: [
        { t: "[G]Vamos todos a cantar", b: 4 },
        { t: "[G]Con amor y alegría", b: 4 },
        { t: "[C]Porque acaba [D7]de llegar", b: 4 },
        { t: "De los cielos el Me[G]sías", b: 4 }
      ] },
      { n: "Coro", lineas: [
        { t: "[G]Tutaina tuturu[C]ma,", b: 4 },
        { t: "Tuta[D]ina tuturu[G]maina", b: 4 },
        { t: "Tutaina tuturu[C]ma, turuma,", b: 4 },
        { t: "[D]Tutaina tuturu[G]maina.", b: 4 }
      ] }
    ]
  },
  {
    id: "los-peces-en-el-rio", titulo: "Los peces en el río", tono: "Am", bpm: 100, compas: 4,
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
    id: "pollito-parrillero", titulo: "Pollito parrillero", tono: "G", bpm: 100, compas: 4,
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
    id: "anton-tiruliru-liru", titulo: "Antón Tiruliru Liru", tono: "D", bpm: 90, compas: 4,
    secciones: [
      ESTRIBILLO_ANTON(),
      { n: "Estrofa 1", lineas: [
        { t: "[D]Duérmete [G]Niño chi[A7]qui[D]to [A7]que la noche viene [D]ya;", b: 6 },
        { t: "cierra pron[G]to tus [A7]oji[D]tos [A7]que el viento te arrullará.", b: 6 }
      ] },
      ESTRIBILLO_ANTON(),
      { n: "Estrofa 2", lineas: [
        { t: "Duérmete Niño chiquito que tu Madre velará;", b: 6 },
        { t: "cierra pronto tus ojitos porque la entristecerás.", b: 6 }
      ] },
      ESTRIBILLO_ANTON(),
      { n: "Estrofa 3", lineas: [
        { t: "Ya dormido en el regazo de María el Salvador,", b: 6 },
        { t: "va soñando dulcemente, música y cantos de amor.", b: 6 }
      ] },
      ESTRIBILLO_ANTON(),
      { n: "Estrofa 4", lineas: [
        { t: "Dios como un niño chiquito apareció en Belén;", b: 6 },
        { t: "se hizo tan pequeñito: «Dios con nosotros» ¡Es Él!", b: 6 }
      ] },
      ESTRIBILLO_ANTON(),
      { n: "Estrofa 5", lineas: [
        { t: "Madre, tu niño chiquito hemos venido a adorar;", b: 6 },
        { t: "de todos es hermanito, el mundo viene a salvar.", b: 6 }
      ] },
      ESTRIBILLO_ANTON()
    ]
  }
];
