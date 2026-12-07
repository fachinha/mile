import type { Pista } from '../tipos'

/** DÍA 4 — 10 de diciembre — La misión de Pupilo */
export default {
  intro: 'Pupilo tiene una misión secreta y necesita tu ayuda. Abrí los sobres en orden: cada uno te acerca un poco más.',

  pistas: [
    { titulo: 'Pista 1', texto: '✎ Primera pista: algo general, para arrancar a moverse por la casa.', ayuda: '✎ Ayuda opcional' },
    { titulo: 'Pista 2', texto: '✎ Segunda pista: acercala a la habitación correcta.' },
    { titulo: 'Pista 3', texto: '✎ Tercera pista: casi casi. Que piense en "quién" y no en "dónde".' },
  ] satisfies Pista[],

  /** La última pista: divertida, tierna y clarísima. */
  pistaFinal: {
    titulo: 'Última pista',
    texto:
      'Es suave, es marrón (✎ ajustá el color), nunca habla pero escucha todo, y lleva días haciéndose el distraído. Buscá a Pupilo y mirá detrás de él. Te está cubriendo la espalda… y algo más.',
    ayuda: 'Si le das un abrazo primero, no se ofende.',
  } satisfies Pista,

  encontrado: {
    boton: '¡Lo encontré!',
    titulo: 'Misión cumplida',
    texto: '✎ Mensaje cuando encuentra el regalo detrás de Pupilo.',
  },
}
