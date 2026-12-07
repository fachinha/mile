/**
 * Manejo de fechas en hora de Argentina (UTC-3, sin horario de verano).
 *
 * Para evitar que se "adelanten" los días cambiando la hora del celular,
 * se toma la hora del servidor (header `Date` de Cloudflare) y se calcula
 * la diferencia con el reloj del dispositivo. Si no hay red, se usa el reloj local.
 */

const OFFSET_ARGENTINA_MS = -3 * 60 * 60 * 1000

let desfaseServidor = 0
let sincronizado = false

/** Solo en desarrollo: ?fecha=2026-12-10 o ?fecha=2026-12-10T21:30 para probar días. */
let simulado: { base: number; desde: number } | null = null
if (import.meta.env.DEV && typeof window !== 'undefined') {
  const p = new URLSearchParams(window.location.search).get('fecha')
  if (p) {
    const iso = p.length === 10 ? `${p}T09:00:00-03:00` : `${p}:00-03:00`
    const base = Date.parse(iso)
    if (!Number.isNaN(base)) simulado = { base, desde: Date.now() }
  }
}

export async function sincronizarHora(): Promise<void> {
  if (sincronizado || simulado) return
  try {
    const ctrl = new AbortController()
    const t = setTimeout(() => ctrl.abort(), 3500)
    const inicio = Date.now()
    const res = await fetch(`/?_t=${inicio}`, { method: 'HEAD', cache: 'no-store', signal: ctrl.signal })
    clearTimeout(t)
    const fin = Date.now()
    const header = res.headers.get('date')
    if (header) {
      const servidor = Date.parse(header)
      if (!Number.isNaN(servidor)) {
        // El header tiene resolución de 1s; compensamos la mitad del viaje.
        desfaseServidor = servidor + 500 - (inicio + fin) / 2
        sincronizado = true
      }
    }
  } catch {
    /* sin red: se usa el reloj del dispositivo */
  }
}

export function ahora(): number {
  if (simulado) return simulado.base + (Date.now() - simulado.desde)
  return Date.now() + desfaseServidor
}

export const modoSimulado = () => simulado !== null

/** "AAAA-MM-DD" del día actual en Argentina. */
export function claveDiaArgentina(ms: number = ahora()): string {
  const d = new Date(ms + OFFSET_ARGENTINA_MS)
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0')
  const dd = String(d.getUTCDate()).padStart(2, '0')
  return `${d.getUTCFullYear()}-${mm}-${dd}`
}

/** Milisegundos del comienzo (00:00 hora Argentina) de una fecha AAAA-MM-DD. */
export function inicioDiaArgentina(fecha: string): number {
  return Date.parse(`${fecha}T00:00:00-03:00`)
}

export function estaDesbloqueado(fecha: string, ms: number = ahora()): boolean {
  return ms >= inicioDiaArgentina(fecha)
}

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const DIAS_SEMANA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']

export function fechaLarga(fecha: string): string {
  const d = new Date(`${fecha}T12:00:00Z`)
  return `${DIAS_SEMANA[d.getUTCDay()]} ${d.getUTCDate()} de ${MESES[d.getUTCMonth()]}`
}

export function fechaCorta(fecha: string): string {
  const d = new Date(`${fecha}T12:00:00Z`)
  return `${d.getUTCDate()} dic`
}

export function diasHasta(fecha: string, ms: number = ahora()): number {
  const hoy = inicioDiaArgentina(claveDiaArgentina(ms))
  return Math.round((inicioDiaArgentina(fecha) - hoy) / 86_400_000)
}
