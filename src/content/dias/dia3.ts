import type { Video, Foto, PreguntaJuego } from '../tipos'

/** DÍA 3 — 9 de diciembre — Nuestros recuerdos */
export default {
  intro: '✎ Una línea para presentar los recuerdos.',

  video: {
    src: '/media/videos/dia3-recopilatorio.mp4', // ✎ video recopilatorio
    poster: '/media/fotos/dia3-poster.jpg',
    titulo: 'Nuestros viajes y momentos',
  } satisfies Video,

  galeriaTitulo: 'Momentos que no quiero olvidar',
  /** Tocá cada foto para ver su anécdota. Agregá o quitá las que quieras. */
  galeria: [
    { src: '/media/fotos/dia3-01.jpg', pie: '✎ lugar', fecha: '✎ fecha', anecdota: '✎ Anécdota de esta foto.' },
    { src: '/media/fotos/dia3-02.jpg', pie: '✎ lugar', fecha: '✎ fecha', anecdota: '✎ Anécdota de esta foto.' },
    { src: '/media/fotos/dia3-03.jpg', pie: '✎ lugar', fecha: '✎ fecha', anecdota: '✎ Anécdota de esta foto.' },
    { src: '/media/fotos/dia3-04.jpg', pie: '✎ lugar', fecha: '✎ fecha', anecdota: '✎ Anécdota de esta foto.' },
    { src: '/media/fotos/dia3-05.jpg', pie: '✎ lugar', fecha: '✎ fecha', anecdota: '✎ Anécdota de esta foto.' },
    { src: '/media/fotos/dia3-06.jpg', pie: '✎ lugar', fecha: '✎ fecha', anecdota: '✎ Anécdota de esta foto.' },
  ] satisfies Foto[],

  juego: {
    titulo: '¿Cuánto te acordás?',
    bajada: 'Cinco preguntas sobre nosotros. Sin trampa.',
    preguntas: [
      { pregunta: '✎ Pregunta 1 (ej: ¿Dónde fue nuestra primera cita?)', opciones: ['✎ Opción A', '✎ Opción B', '✎ Opción C'], correcta: 0, recuerdo: '✎ El recuerdo detrás de la respuesta.' },
      { pregunta: '✎ Pregunta 2', opciones: ['✎ Opción A', '✎ Opción B', '✎ Opción C'], correcta: 1, recuerdo: '✎ El recuerdo detrás de la respuesta.' },
      { pregunta: '✎ Pregunta 3 (con foto)', foto: { src: '/media/fotos/dia3-juego-03.jpg' }, opciones: ['✎ Opción A', '✎ Opción B', '✎ Opción C'], correcta: 2, recuerdo: '✎ El recuerdo detrás de la respuesta.' },
      { pregunta: '✎ Pregunta 4', opciones: ['✎ Opción A', '✎ Opción B', '✎ Opción C'], correcta: 0, recuerdo: '✎ El recuerdo detrás de la respuesta.' },
      { pregunta: '✎ Pregunta 5', opciones: ['✎ Opción A', '✎ Opción B', '✎ Opción C'], correcta: 1, recuerdo: '✎ El recuerdo detrás de la respuesta.' },
    ] satisfies PreguntaJuego[],
    /** Mensaje final según cuántas acertó. */
    resultados: {
      todas: '✎ Mensaje si acierta todas.',
      muchas: '✎ Mensaje si acierta 3 o 4.',
      pocas: '✎ Mensaje si acierta 2 o menos (con humor).',
    },
  },
}
