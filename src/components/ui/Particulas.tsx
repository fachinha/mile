import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { Corazon, Destello } from './Formas'

interface Props {
  cantidad?: number
  /** Distancia máxima en px. */
  radio?: number
  colores?: string[]
  duracion?: number
  demora?: number
}

/** Explosión de corazones y destellos desde el centro del contenedor. */
export function Explosion({ cantidad = 22, radio = 180, colores = ['#d4b072', '#e7c3c0', '#f0dfb4', '#c2807e'], duracion = 1.4, demora = 0 }: Props) {
  const parts = useMemo(
    () =>
      Array.from({ length: cantidad }, (_, i) => {
        const ang = (i / cantidad) * Math.PI * 2 + Math.random() * 0.5
        const dist = radio * (0.45 + Math.random() * 0.55)
        return {
          x: Math.cos(ang) * dist,
          y: Math.sin(ang) * dist,
          s: 0.6 + Math.random() * 0.9,
          r: Math.random() * 120 - 60,
          c: colores[i % colores.length],
          corazon: i % 3 !== 0,
        }
      }),
    [cantidad, radio, colores],
  )
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden>
      {parts.map((p, i) => {
        const F = p.corazon ? Corazon : Destello
        return (
          <motion.span
            key={i}
            className="absolute -ml-2 -mt-2"
            initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
            animate={{ x: p.x, y: p.y, scale: p.s, opacity: 0, rotate: p.r }}
            transition={{ duration: duracion, delay: demora, ease: [0.15, 0.8, 0.3, 1] }}
            style={{ color: p.c }}
          >
            <F className="h-4 w-4" />
          </motion.span>
        )
      })}
    </div>
  )
}

/** Corazones y estrellas que caen/flotan por toda la pantalla (celebraciones). */
export function Lluvia({ cantidad = 28, subir = false }: { cantidad?: number; subir?: boolean }) {
  const parts = useMemo(
    () =>
      Array.from({ length: cantidad }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 4,
        dur: 5 + Math.random() * 5,
        size: 8 + Math.random() * 16,
        drift: Math.random() * 60 - 30,
        corazon: i % 3 !== 0,
        color: ['#d4b072', '#e7c3c0', '#f0dfb4', '#c2807e', '#fdf9f3'][i % 5],
      })),
    [cantidad],
  )
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
      {parts.map((p, i) => {
        const F = p.corazon ? Corazon : Destello
        return (
          <motion.span
            key={i}
            className="absolute"
            style={{ left: `${p.left}%`, color: p.color, width: p.size, height: p.size, top: subir ? '105%' : '-5%' }}
            animate={{ y: subir ? ['0vh', '-115vh'] : ['0vh', '115vh'], x: [0, p.drift, 0], rotate: [0, 180], opacity: [0, 1, 1, 0] }}
            transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'linear' }}
          >
            <F className="h-full w-full" />
          </motion.span>
        )
      })}
    </div>
  )
}
