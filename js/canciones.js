/* Canciones. Formato: acordes entre corchetes justo antes de la sílaba, [G]Letra.
   b = pulsos que dura la línea · bis = se canta dos veces · pausa = pulsos de silencio tras la sección.
   Para añadir una canción, copia un bloque y rellénalo. pendiente:true la muestra como "Próximamente". */
/* Coro de "Los peces en el río" (se repite tras cada estrofa). */
const CORO_PECES = () => ({ n: "Coro", lineas: [
  { t: "[Am]Pero mira cómo beben los peces en el [E7]río", b: 6 },
  { t: "[E]Pero mira cómo beben por ver al Dios naci[Am]do", b: 6 },
  { t: "[Am]Beben y beben y vuelven a be[E7]ber", b: 5 },
  { t: "[E]Los peces en el río por ver a Dios na[Am]cer", b: 5 }
] });

const CANCIONES = [
  {
    id: "tutaina", titulo: "Tutaina", tono: "G", bpm: 110, compas: 4,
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
      ] }
    ]
  },
  {
    id: "los-peces-en-el-rio", titulo: "Los peces en el río", tono: "Am", bpm: 100, compas: 4,
    secciones: [
      { n: "Estrofa", lineas: [
        { t: "[Am]La Virgen se está pei[E7]nando", b: 4 },
        { t: "[E]Entre corti[Am]na y cortina", b: 4 },
        { t: "[Am]Sus cabellos son de o[E7]ro", b: 4 },
        { t: "[Am]Y el peine de plata [E7]fina", b: 4 }
      ] },
      CORO_PECES(),
      { n: "Estrofa", lineas: [
        { t: "[Am]La Virgen lava paña[E7]les", b: 4 },
        { t: "[E]Y los tiende en el ro[Am]mero", b: 4 },
        { t: "[Am]Los angelitos cantan[E7]do", b: 4 },
        { t: "[E]Y el romero floreci[Am]do", b: 4 }
      ] },
      CORO_PECES(),
      { n: "Estrofa", lineas: [
        { t: "[Am]La Virgen se está lavan[E7]do", b: 4 },
        { t: "[E]Con un poco de ja[Am]bón", b: 4 },
        { t: "[Am]Se le picaron las ma[E7]nos", b: 4 },
        { t: "[E]Manos de mi cora[Am]zón", b: 4 }
      ] },
      CORO_PECES()
    ]
  },
  { id: "mi-burrito-sabanero", titulo: "Mi burrito sabanero", pendiente: true },
  { id: "anton-tiruliruli", titulo: "Antón tiruliruli", pendiente: true }
];
