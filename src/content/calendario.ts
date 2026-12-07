import type { DiaMeta } from './tipos'

/**
 * Los 7 días. La fecha manda: cada día se desbloquea a las 00:00 (hora de Argentina).
 * El contenido de cada día está en /src/content/dias/diaN.ts
 */
export const DIAS: DiaMeta[] = [
  {
    numero: 1,
    fecha: '2026-12-07',
    titulo: 'El comienzo de todo',
    bajada: 'Una carta, nuestras primeras fotos y cómo empezó esto.',
    adelanto: 'Hoy empieza todo.',
    apertura: 'sobre',
  },
  {
    numero: 2,
    fecha: '2026-12-08',
    titulo: 'Por fin juntos',
    bajada: 'Un video, un mensaje y una sorpresa esperándote.',
    adelanto: 'Algo pasa cuando volvés.',
    apertura: 'avion',
  },
  {
    numero: 3,
    fecha: '2026-12-09',
    titulo: 'Nuestros recuerdos',
    bajada: 'Viajes, fotos y un juego para ver cuánto te acordás.',
    adelanto: 'Vas a necesitar memoria.',
    apertura: 'polaroid',
  },
  {
    numero: 4,
    fecha: '2026-12-10',
    titulo: 'La misión de Pupilo',
    bajada: 'Una búsqueda del tesoro con un cómplice peludo.',
    adelanto: 'Alguien está guardando un secreto.',
    apertura: 'huella',
  },
  {
    numero: 5,
    fecha: '2026-12-11',
    titulo: '20 razones por las que te amo',
    bajada: 'Un frasco lleno de papelitos. Abrilos de a uno.',
    adelanto: 'Algo para abrir de a poquito.',
    apertura: 'frasco',
  },
  {
    numero: 6,
    fecha: '2026-12-12',
    titulo: 'Nuestra próxima aventura',
    bajada: 'Todo lo que nos falta vivir (y un vale).',
    adelanto: 'Mirá para adelante.',
    apertura: 'brujula',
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
