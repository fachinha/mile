import type { GrupoSuenos } from '../tipos'

/** DÍA 6 — 12 de diciembre — Nuestra próxima aventura */
export default {
  intro: '✎ Una línea sobre todo lo que les falta vivir juntos. Cuando cumplan un sueño, tocalo y queda sellado.',

  grupos: [
    {
      titulo: 'Lugares que queremos conocer',
      icono: 'lugares',
      items: [
        { id: 'l1', texto: '✎ Lugar 1', detalle: '✎ por qué' },
        { id: 'l2', texto: '✎ Lugar 2', detalle: '✎ por qué' },
        { id: 'l3', texto: '✎ Lugar 3' },
      ],
    },
    {
      titulo: 'Experiencias para vivir',
      icono: 'experiencias',
      items: [
        { id: 'e1', texto: '✎ Experiencia 1' },
        { id: 'e2', texto: '✎ Experiencia 2' },
        { id: 'e3', texto: '✎ Experiencia 3' },
      ],
    },
    {
      titulo: 'Cosas que tenemos pendientes',
      icono: 'pendientes',
      items: [
        { id: 'p1', texto: '✎ Pendiente 1' },
        { id: 'p2', texto: '✎ Pendiente 2' },
        { id: 'p3', texto: '✎ Pendiente 3' },
      ],
    },
  ] satisfies GrupoSuenos[],

  vale: {
    titulo: 'Vale por una cita sorpresa',
    detalle: 'Yo elijo el lugar, vos solo tenés que aparecer linda (o sea, como siempre).',
    condiciones: 'Válido para siempre. No vence, no se transfiere, se canjea con un beso.',
    numero: 'N.º 0001',
  },
}
