import type { Video, Cancion } from '../tipos'

/** DÍA 2 — 8 de diciembre — Por fin juntos */
export default {
  intro: '✎ Bienvenida. Una línea para el día que vuelve.',

  video: {
    src: '/media/videos/dia2-video.mp4', // ✎ tu video (MP4, vertical, ideal < 40 MB)
    poster: '/media/fotos/dia2-poster.jpg',
    titulo: 'Un video para vos',
  } satisfies Video,

  extranioTitulo: 'Lo que te extrañé',
  extranio: [
    '✎ Mensaje sobre cuánto la extrañaste. Detalles chiquitos: qué notabas que faltaba en casa, en tus días.',
    '✎ Segundo párrafo opcional.',
  ],

  sorpresa: {
    titulo: 'Hay algo esperándote',
    texto: '✎ Contale que dejaste una sorpresa (flores, chocolates, una carta) sin decir qué es.',
    /** La pista para encontrarla. Aparece al tocar "Ver pista". */
    pista: '✎ Pista: dónde la va a encontrar. Ej: "Donde dejás las llaves cuando llegás cansada".',
    /** Mensaje al tocar "¡La encontré!" */
    encontrada: '✎ Mensaje para cuando la encuentre.',
  },

  cancion: { titulo: '✎ Canción del día', artista: '✎ Artista', url: '' } satisfies Cancion,
}
