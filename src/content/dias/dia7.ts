import type { Carta, Foto, Video } from '../tipos'

/** DÍA 7 — 13 de diciembre — Te volvería a elegir (gran final) */
export default {
  intro: '✎ Una línea para abrir el último día.',

  carta: {
    saludo: '✎ Mile,',
    parrafos: [
      '✎ La carta más profunda. Primer párrafo.',
      '✎ Segundo párrafo: lo difícil, lo que superaron juntos, lo que aprendiste.',
      '✎ Tercer párrafo: lo que imaginás para adelante.',
      '✎ Cuarto párrafo: por qué la volverías a elegir.',
    ],
    despedida: '✎ Hoy, mañana y todos los días que vengan,',
    firma: 'Lucas',
  } satisfies Carta,

  video: {
    src: '/media/videos/dia7-video.mp4', // ✎ video final
    poster: '/media/fotos/dia7-poster.jpg',
    titulo: 'Esto quería decírtelo mirándote',
  } satisfies Video,

  fotoEspecial: {
    src: '/media/fotos/dia7-especial.jpg', // ✎ la foto especial
    pie: '✎ pie de la foto especial',
    alt: 'Nuestra foto especial',
  } satisfies Foto,

  regalo: {
    titulo: 'Tu regalo',
    texto: '✎ Texto que acompaña al regalo físico principal.',
    pista: '✎ Dónde está o cómo se lo vas a dar.',
  },
}
