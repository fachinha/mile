import { useMemo } from 'react'
import { Destello } from './Formas'

/** Cielo de estrellitas doradas que titilan. Posiciones pseudoaleatorias estables. */
export function Estrellas({ cantidad = 40, className = '' }: { cantidad?: number; className?: string }) {
  const estrellas = useMemo(() => {
    let s = 7
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
    return Array.from({ length: cantidad }, () => ({
      top: rnd() * 100,
      left: rnd() * 100,
      size: rnd() < 0.15 ? 9 + rnd() * 6 : 2 + rnd() * 3,
      delay: rnd() * 4,
      dur: 2.5 + rnd() * 3,
    }))
  }, [cantidad])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {estrellas.map((e, i) =>
        e.size > 8 ? (
          <Destello
            key={i}
            className="absolute animate-twinkle text-oro-300"
            style={{ top: `${e.top}%`, left: `${e.left}%`, width: e.size, height: e.size, animationDelay: `${e.delay}s`, animationDuration: `${e.dur}s` }}
          />
        ) : (
          <span
            key={i}
            className="absolute animate-twinkle rounded-full bg-oro-200"
            style={{ top: `${e.top}%`, left: `${e.left}%`, width: e.size, height: e.size, animationDelay: `${e.delay}s`, animationDuration: `${e.dur}s` }}
          />
        ),
      )}
    </div>
  )
}
