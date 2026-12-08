import type { Carta, VideoRecap } from '../tipos'

/** DÍA 2 — 8 de diciembre — En movimiento (recap de videos) */
export default {
  intro: '✎ Una línea para presentar el recap de videos (opcional).',

  recapTitulo: 'Nuestros videos',
  /** Frase de la última pantalla del recap. */
  cierre: 'Y vamos por muchos más.',

  /** Los videos, en orden. evento = etiqueta dorada, lugar = ubicación. */
  videos: [
    { src: '/media/videos/video-2024-07-01-2131.mp4', poster: '/media/videos/video-2024-07-01-2131.jpg', fecha: '2024-07-01' },
    { src: '/media/videos/video-2024-12-07-1407.mp4', poster: '/media/videos/video-2024-12-07-1407.jpg', fecha: '2024-12-07', evento: 'El día que empezamos' },
    { src: '/media/videos/video-2024-12-07-1410.mp4', poster: '/media/videos/video-2024-12-07-1410.jpg', fecha: '2024-12-07', evento: 'El día que empezamos' },
    { src: '/media/videos/video-2025-01-10-2112.mp4', poster: '/media/videos/video-2025-01-10-2112.jpg', fecha: '2025-01-10', evento: 'Tu cumple' },
    { src: '/media/videos/video-2025-01-12-1854.mp4', poster: '/media/videos/video-2025-01-12-1854.jpg', fecha: '2025-01-12' },
    { src: '/media/videos/video-2025-02-12-2028.mp4', poster: '/media/videos/video-2025-02-12-2028.jpg', fecha: '2025-02-12' },
    { src: '/media/videos/video-2025-02-25-1938.mp4', poster: '/media/videos/video-2025-02-25-1938.jpg', fecha: '2025-02-25' },
    { src: '/media/videos/video-2025-02-25-1939.mp4', poster: '/media/videos/video-2025-02-25-1939.jpg', fecha: '2025-02-25' },
    { src: '/media/videos/video-2025-02-25-2000.mp4', poster: '/media/videos/video-2025-02-25-2000.jpg', fecha: '2025-02-25' },
    { src: '/media/videos/video-2025-04-05-2309.mp4', poster: '/media/videos/video-2025-04-05-2309.jpg', fecha: '2025-04-05' },
    { src: '/media/videos/video-2025-04-06-1427.mp4', poster: '/media/videos/video-2025-04-06-1427.jpg', fecha: '2025-04-06' },
    { src: '/media/videos/video-2025-04-06-1611.mp4', poster: '/media/videos/video-2025-04-06-1611.jpg', fecha: '2025-04-06' },
    { src: '/media/videos/video-2025-04-19-1506.mp4', poster: '/media/videos/video-2025-04-19-1506.jpg', fecha: '2025-04-19' },
    { src: '/media/videos/video-2025-08-14-2359.mp4', poster: '/media/videos/video-2025-08-14-2359.jpg', fecha: '2025-08-14' },
    { src: '/media/videos/video-2026-01-27-1532.mp4', poster: '/media/videos/video-2026-01-27-1532.jpg', fecha: '2026-01-27' },
    { src: '/media/videos/video-2026-02-13-1546.mp4', poster: '/media/videos/video-2026-02-13-1546.jpg', fecha: '2026-02-13' },
    { src: '/media/videos/video-2026-02-14-1034.mp4', poster: '/media/videos/video-2026-02-14-1034.jpg', fecha: '2026-02-14', lugar: 'Cataratas del Iguazú' },
    { src: '/media/videos/video-2026-02-14-1036.mp4', poster: '/media/videos/video-2026-02-14-1036.jpg', fecha: '2026-02-14', lugar: 'Cataratas del Iguazú' },
    { src: '/media/videos/video-2026-02-15-1153.mp4', poster: '/media/videos/video-2026-02-15-1153.jpg', fecha: '2026-02-15' },
    { src: '/media/videos/video-2026-02-15-1204.mp4', poster: '/media/videos/video-2026-02-15-1204.jpg', fecha: '2026-02-15' },
    { src: '/media/videos/video-2026-02-17-1318.mp4', poster: '/media/videos/video-2026-02-17-1318.jpg', fecha: '2026-02-17' },
    { src: '/media/videos/video-2026-04-12-1523.mp4', poster: '/media/videos/video-2026-04-12-1523.jpg', fecha: '2026-04-12' },
    { src: '/media/videos/video-2026-07-12-1814.mp4', poster: '/media/videos/video-2026-07-12-1814.jpg', fecha: '2026-07-12' },
    { src: '/media/videos/video-2026-08-08-2354.mp4', poster: '/media/videos/video-2026-08-08-2354.jpg', fecha: '2026-08-08' },
    { src: '/media/videos/video-2026-08-09-1058.mp4', poster: '/media/videos/video-2026-08-09-1058.jpg', fecha: '2026-08-09' },
    { src: '/media/videos/video-2026-08-21-1403.mp4', poster: '/media/videos/video-2026-08-21-1403.jpg', fecha: '2026-08-21' },
    { src: '/media/videos/video-2026-11-14-1652.mp4', poster: '/media/videos/video-2026-11-14-1652.jpg', fecha: '2026-11-14' },
    { src: '/media/videos/video-2026-11-28-2055.mp4', poster: '/media/videos/video-2026-11-28-2055.jpg', fecha: '2026-11-28' },
  ] satisfies VideoRecap[],

  /** Carta opcional debajo del recap (no se muestra mientras tenga ✎). */
  carta: {
    saludo: '✎ Mile:',
    parrafos: ['✎ Carta opcional del día 2.'],
    despedida: '✎',
    firma: 'Lucas',
  } satisfies Carta,
}
