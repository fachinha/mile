import type { DiaMeta } from './tipos'

/**
 * Los 7 días. La fecha manda: cada día se desbloquea a las 00:00 (hora de Argentina).
 * `adelanto` es lo único que se ve mientras el día está bloqueado: que dé intriga sin contar nada.
 * El contenido de cada día está en /src/content/dias/diaN.ts
 */
export const DIAS: DiaMeta[] = [
  {
    numero: 1,
    fecha: '2026-12-07',
    titulo: 'El comienzo de todo',
    bajada: 'Nuestro recap, foto por foto.',
    adelanto: 'Hoy empieza todo.',
    apertura: 'sobre',
  },
  {
    numero: 2,
    fecha: '2026-12-08',
    titulo: 'En movimiento',
    bajada: 'Un recap de nuestros videos más lindos.',
    adelanto: 'Las fotos cobran vida.',
    apertura: 'polaroid',
  },
  {
    numero: 3,
    fecha: '2026-12-09',
    titulo: 'La misión de Pupilo',
    bajada: 'Bienvenida a casa. Pupilo tiene algo para vos.',
    adelanto: 'Volvés a casa, y alguien te está esperando.',
    apertura: 'huella',
  },
  {
    numero: 4,
    fecha: '2026-12-10',
    titulo: 'La caja sorpresa',
    bajada: 'Hay una caja esperando que la abras.',
    adelanto: 'Algo para abrir con las manos.',
    apertura: 'estrella',
  },
  {
    numero: 5,
    fecha: '2026-12-11',
    titulo: 'Noche de sushi',
    bajada: 'Hoy salimos a comer sushi, vos y yo.',
    adelanto: 'Andá preparando los palitos.',
    apertura: 'brujula',
  },
  {
    numero: 6,
    fecha: '2026-12-12',
    titulo: 'Un día para nosotros',
    bajada: 'Una sorpresa más antes del final.',
    adelanto: 'Casi llegamos al final.',
    apertura: 'frasco',
  },
  {
    numero: 7,
    fecha: '2026-12-13',
    titulo: 'Te volvería a elegir',
    bajada: 'El gran final.',
    adelanto: 'El último. El más importante.',
    apertura: 'estrella',
  },
]
