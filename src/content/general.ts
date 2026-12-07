/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURACIÓN GENERAL
 *  Todo lo que dice ✎ es para que lo reemplaces vos.
 *  Las fotos, videos y audios van en /public/media/...
 * ─────────────────────────────────────────────────────────────
 */

export const GENERAL = {
  ella: 'Mile',
  yo: 'Lucas',

  /** Año del calendario. Las fechas exactas de cada día están en calendario.ts */
  anio: 2026,

  /**
   * Cuándo vuelve de Buenos Aires (hora Argentina, -03:00).
   * ✎ Ajustá la hora real de llegada.
   */
  regreso: '2026-12-08T20:00:00-03:00',

  portada: {
    titulo: 'Nuestro pequeño universo',
    subtitulo: '7 días para celebrar nuestra historia',
    foto: {
      src: '/media/fotos/foto-2026-11-14-1800.jpg', // foto de ustedes dos (vertical queda mejor)
      alt: 'Mile y Lucas',
      pie: 'nosotros', // ✎ texto escrito a mano debajo de la foto
    },
    /** Lo que aparece cuando ella da vuelta la Polaroid de la portada (detalle sorpresa). */
    dorsoFoto: '✎ Escribí acá algo cortito, como si lo escribieras atrás de una foto de verdad.',
    dedicatoria:
      'Armé este rincón para que, durante siete días, siempre tengas algo nuevo para abrir. Hay cartas, fotos, algún misterio y un oso con una misión. Abrilo sin apuro.',
    boton: 'Comenzar nuestra aventura',
  },

  cuentaRegresiva: {
    antes: 'Faltan para volver a abrazarte',
    despues: 'Ya estás acá.',
    despuesBajada: 'Bienvenida a casa. Lo que sigue lo vivimos juntos.',
  },

  musica: {
    /** ✎ Poné tu canción en /public/media/audio/ con este nombre (mp3, ideal < 5 MB). */
    src: '/media/audio/nuestra-cancion.mp3',
    titulo: '✎ Nombre de la canción',
    artista: '✎ Artista',
  },

  /** Mensaje secreto: aparece si ella toca el título 7 veces seguidas. */
  secretoTitulo: '✎ Encontraste el mensaje escondido. Escribí acá algo que solo ella entienda.',

  /** Frases que dice Pupilo cuando ella lo toca (aparece espiando desde el día 4). */
  pupilo: [
    'Shhh. Yo no sé nada de ningún regalo.',
    'Estoy cuidando algo. No pregunten qué.',
    'Lucas me pidió que te diga que te quiere. Mucho.',
    '¿Ya abriste el sobre de hoy?',
  ],

  /** Mensajes que aparecen al tocar un día que todavía no se abrió. */
  bloqueados: [
    'Todavía no. La paciencia también es romántica.',
    'Ey, curiosa. Este se abre más adelante.',
    'Si lo abro antes, se arruina la sorpresa.',
    'Este día está guardado bajo llave (y bajo Pupilo).',
    'Casi. Un par de amaneceres más.',
  ],

  final: {
    frase: 'Después de estos siete días, hay algo que no cambia:',
    fraseRemate: 'te volvería a elegir una y mil veces.',
  },

  pie: 'Hecho a mano, línea por línea, por Lucas.',
}
