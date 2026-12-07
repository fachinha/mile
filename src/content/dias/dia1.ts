import type { Carta, Foto, HitoLineaDeTiempo, Cancion } from '../tipos'

/** DÍA 1 — 7 de diciembre — El comienzo de todo */
export default {
  intro: '✎ Una o dos líneas para abrir el día. Ej: por qué elegiste empezar por acá.',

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
