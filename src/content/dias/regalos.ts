/**
 * Días con un regalo en persona (sushi y caja misteriosa).
 * Lo que empiece con ✎ no se muestra.
 */
export const SUSHI = {
  intro: '✎ Línea opcional para abrir el día.',
  icono: 'sushi' as const,
  titulo: 'Esta noche, sushi',
  texto: 'Hoy salimos a comer sushi, vos y yo.',
  /** Frase misteriosa que se revela al tocarla. */
  secreto: { frase: 'お箸を準備しておいてね。', lectura: 'Ohashi wo junbi shite oite ne', traduccion: 'Andá preparando los palillos.' },
  pista: '✎ Hora o lugar (opcional).',
  boton: '',
  alEncontrar: '',
}

export const CAJA = {
  intro: '✎ Línea opcional para abrir el día.',
  icono: 'caja' as const,
  titulo: 'Una caja misteriosa',
  texto: 'Hay una caja esperando que la abras.',
  secreto: null,
  /** Pista para encontrarla (se muestra al tocar "Ver pista"). */
  pista: '✎ Dónde está la caja (opcional).',
  boton: '¡La abrí!',
  alEncontrar: '✎ Mensaje para cuando la abra (opcional).',
}

export const TELO = {
  intro: '✎ Línea opcional para abrir el día.',
  icono: 'telo' as const,
  titulo: 'Una noche en el telo',
  texto: 'Esta noche es solo nuestra. Vos, yo y nuestros juguetitos nuevos.',
  secreto: null,
  pista: '✎ Hora o lugar (opcional).',
  boton: 'Acepto 😏',
  alEncontrar: 'Sabía que ibas a decir que sí. Preparate.',
}
