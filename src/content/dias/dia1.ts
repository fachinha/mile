import type { Carta, Foto, HitoLineaDeTiempo, Cancion, FotoRecap } from '../tipos'

/** DÍA 1 — 7 de diciembre — El comienzo de todo */
export default {
  intro: '✎ Una o dos líneas para abrir el día. Ej: por qué elegiste empezar por acá.',

  /**
   * Recap tipo "historias": las fotos pasan solas, en orden, con su fecha.
   * `texto` es opcional (una frase corta sobre la foto). Si no hay texto, se muestra solo la fecha.
   */
  recapTitulo: 'Nuestro recap',
  recap: [
    { src: '/media/fotos/recap-01.jpg', fecha: '2024-06-30' },
    { src: '/media/fotos/recap-02.jpg', fecha: '2024-07-06' },
    { src: '/media/fotos/recap-03.jpg', fecha: '2024-10-06' },
    { src: '/media/fotos/recap-04.jpg', fecha: '2024-12-07' },
    { src: '/media/fotos/recap-05.jpg', fecha: '2025-01-02' },
    { src: '/media/fotos/recap-06.jpg', fecha: '2025-01-19' },
    { src: '/media/fotos/recap-07.jpg', fecha: '2025-01-29' },
    { src: '/media/fotos/recap-08.jpg', fecha: '2025-02-13' },
    { src: '/media/fotos/recap-09.jpg', fecha: '2025-03-22' },
    { src: '/media/fotos/recap-10.jpg', fecha: '2025-04-06' },
    { src: '/media/fotos/recap-11.jpg', fecha: '2025-08-03' },
    { src: '/media/fotos/recap-12.jpg', fecha: '2025-09-15' },
    { src: '/media/fotos/recap-13.jpg', fecha: '2025-10-18' },
    { src: '/media/fotos/recap-14.jpg', fecha: '2026-01-03' },
    { src: '/media/fotos/recap-15.jpg', fecha: '2026-01-24' },
    { src: '/media/fotos/recap-16.jpg', fecha: '2026-02-14' },
    { src: '/media/fotos/recap-17.jpg', fecha: '2026-04-10' },
    { src: '/media/fotos/recap-18.jpg', fecha: '2026-04-11' },
    { src: '/media/fotos/recap-19.jpg', fecha: '2026-08-08' },
    { src: '/media/fotos/recap-20.jpg', fecha: '2026-10-10' },
    { src: '/media/fotos/recap-21.jpg', fecha: '2026-11-27' },
    { src: '/media/fotos/recap-22.jpg', fecha: '2026-12-01' },
  ] satisfies FotoRecap[],

  carta: {
    saludo: '✎ Mile:',
    parrafos: [
      '✎ Carta de aniversario — primer párrafo. Contale cómo te acordás del principio: dónde estaban, qué pensaste.',
      '✎ Segundo párrafo. Algo concreto que te haya enamorado y que nadie más sepa.',
      '✎ Tercer párrafo. Qué cambió en vos desde que están juntos.',
    ],
    despedida: '✎ Con todo lo que soy,',
    firma: 'Lucas',
    posdata: '✎ Posdata opcional (borrala si no la querés).',
  } satisfies Carta,

  galeriaTitulo: 'Nuestros primeros momentos',
  galeria: [
    { src: '/media/fotos/dia1-01.jpg', pie: '✎ primera foto juntos', fecha: '✎ fecha / lugar', anecdota: '✎ La historia detrás de esta foto.' },
    { src: '/media/fotos/dia1-02.jpg', pie: '✎ pie de foto', fecha: '✎ fecha / lugar', anecdota: '✎ La historia detrás de esta foto.' },
    { src: '/media/fotos/dia1-03.jpg', pie: '✎ pie de foto', fecha: '✎ fecha / lugar', anecdota: '✎ La historia detrás de esta foto.' },
    { src: '/media/fotos/dia1-04.jpg', pie: '✎ pie de foto', fecha: '✎ fecha / lugar', anecdota: '✎ La historia detrás de esta foto.' },
  ] satisfies Foto[],

  lineaDeTiempoTitulo: 'Cómo llegamos hasta acá',
  lineaDeTiempo: [
    { fecha: '✎ Fecha', titulo: '✎ El día que nos conocimos', texto: '✎ Qué pasó.' },
    { fecha: '✎ Fecha', titulo: '✎ La primera salida', texto: '✎ Qué pasó.' },
    { fecha: '✎ Fecha', titulo: '✎ El primer beso', texto: '✎ Qué pasó.' },
    { fecha: '7 de diciembre', titulo: '✎ Hoy', texto: '✎ Un año más (o los que sean) y contando.' },
  ] satisfies HitoLineaDeTiempo[],

  mensajeEspecialTitulo: 'Lo que significa estar con vos',
  mensajeEspecial: '✎ Mensaje especial: qué significa para vos estar con ella. Escribilo como se lo dirías mirándola.',

  cancion: { titulo: '✎ Canción del día', artista: '✎ Artista', url: '' } satisfies Cancion,
}
