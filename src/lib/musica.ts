import { GENERAL } from '../content/general'

/**
 * Música de fondo. Nunca arranca sola: solo se reproduce cuando ella toca el botón.
 * Se crea un único <audio> para toda la app.
 */
type Estado = 'apagada' | 'sonando' | 'no-disponible'
let audio: HTMLAudioElement | null = null
let estado: Estado = 'apagada'
const oyentes = new Set<(e: Estado) => void>()
let fade: ReturnType<typeof setInterval> | null = null

function emitir(e: Estado) {
  estado = e
  oyentes.forEach((f) => f(e))
}

function obtener(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio(GENERAL.musica.src)
    audio.loop = true
    audio.preload = 'none'
    audio.volume = 0
    audio.addEventListener('error', () => emitir('no-disponible'))
  }
  return audio
}

function fundir(a: HTMLAudioElement, hasta: number, alTerminar?: () => void) {
  if (fade) clearInterval(fade)
  fade = setInterval(() => {
    const paso = hasta > a.volume ? 0.04 : -0.06
    const v = Math.min(1, Math.max(0, a.volume + paso))
    a.volume = v
    if ((paso > 0 && v >= hasta) || (paso < 0 && v <= hasta)) {
      if (fade) clearInterval(fade)
      fade = null
      alTerminar?.()
    }
  }, 60)
}

export function alternarMusica() {
  const a = obtener()
  if (estado === 'sonando') {
    fundir(a, 0, () => a.pause())
    emitir('apagada')
  } else {
    a.play()
      .then(() => {
        fundir(a, 0.55)
        emitir('sonando')
      })
      .catch(() => emitir('no-disponible'))
  }
}

export function pausarMusica() {
  if (audio && estado === 'sonando') {
    fundir(audio, 0, () => audio?.pause())
    emitir('apagada')
  }
}

export function suscribirMusica(f: (e: Estado) => void) {
  oyentes.add(f)
  f(estado)
  return () => {
    oyentes.delete(f)
  }
}
export type { Estado as EstadoMusica }
