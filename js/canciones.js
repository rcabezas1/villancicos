/* Canciones. Formato: acordes entre corchetes justo antes de la sílaba, [G]Letra.
   b = pulsos que dura la línea · bis = se canta dos veces · pausa = pulsos de silencio tras la sección.
   Para añadir una canción, copia un bloque y rellénalo. pendiente:true la muestra como "Próximamente". */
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
  { id: "los-peces-en-el-rio", titulo: "Los peces en el río", pendiente: true },
  { id: "mi-burrito-sabanero", titulo: "Mi burrito sabanero", pendiente: true },
  { id: "anton-tiruliruli", titulo: "Antón tiruliruli", pendiente: true }
];
