import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import c from '../../content/dias/dia5'
import { Pagina } from './Pagina'
import type { PropsDia } from './tipos'
import { Seccion } from '../ui/Seccion'
import { Modal } from '../ui/Modal'
import { Corazon } from '../ui/Formas'
import { Lluvia } from '../ui/Particulas'
import { useGuardado } from '../../hooks/useGuardado'
import { vibrar } from '../../lib/vibrar'

const COLORES = ['#f1d9d5', '#f0dfb4', '#fdf9f3', '#e7c3c0', '#e3c98f', '#f8ebe8']

export default function Dia5({ dia, onVolver }: PropsDia) {
  const total = c.razones.length
  const [abiertos, setAbiertos] = useGuardado<number[]>('dia5:abiertos', [])
  const [actual, setActual] = useState<number | null>(null)
  const [agitar, setAgitar] = useState(0)

  const papelitos = useMemo(() => {
    let s = 11
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
    return c.razones.map((_, i) => {
      const fila = Math.floor(i / 4)
      return {
        left: 10 + (i % 4) * 19 + r() * 8,
        bottom: 5 + fila * 12.5 + r() * 5,
        rot: r() * 70 - 35,
        color: COLORES[i % COLORES.length],
      }
    })
  }, [])

  const abrir = (i: number) => {
    vibrar(14)
    setActual(i)
    if (!abiertos.includes(i)) setAbiertos([...abiertos, i])
  }
  const sacarAlAzar = () => {
    const quedan = c.razones.map((_, i) => i).filter((i) => !abiertos.includes(i))
    setAgitar((v) => v + 1)
    if (quedan.length === 0) return
    setTimeout(() => abrir(quedan[Math.floor(Math.random() * quedan.length)]), 450)
  }
  const completo = abiertos.length >= total

  return (
    <Pagina dia={dia} intro={c.intro} onVolver={onVolver}>
      <Seccion className="pt-2">
        <div className="relative mx-auto w-[78%] max-w-72">
          {/* tapa */}
          <div className="relative z-20 mx-auto h-8 w-[72%] rounded-md bg-gradient-to-b from-oro-300 via-oro-500 to-oro-600 shadow-md">
            <div className="absolute inset-x-0 top-1/2 h-px bg-oro-600/50" />
          </div>
          <div className="relative z-10 mx-auto -mt-1 h-4 w-[64%] bg-gradient-to-b from-white/50 to-white/20" />
          {/* etiqueta */}
          <motion.div
            className="absolute -right-4 top-6 z-30 origin-top-left rounded-sm bg-crema-50 px-2.5 py-1.5 font-script text-lg leading-none text-bordo-700 shadow-md"
            animate={{ rotate: [8, 12, 8] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            20 razones
          </motion.div>
          {/* frasco */}
          <motion.div
            key={agitar}
            animate={agitar ? { rotate: [0, -6, 6, -4, 4, 0] } : {}}
            transition={{ duration: 0.45 }}
            className="relative -mt-1 aspect-[3/3.6] w-full overflow-hidden rounded-[2.2rem_2.2rem_3rem_3rem] border-2 border-white/80 bg-gradient-to-br from-white/50 via-rosa-100/30 to-white/20 shadow-[inset_0_0_30px_rgba(255,255,255,.7),0_20px_40px_-15px_rgba(74,20,36,.35)]"
          >
            <div className="absolute left-[10%] top-[8%] h-[70%] w-[9%] rounded-full bg-white/60 blur-[2px]" />
            {papelitos.map((p, i) => (
              <AnimatePresence key={i}>
                {!abiertos.includes(i) && (
                  <motion.button
                    exit={{ y: -260, rotate: p.rot + 180, opacity: 0, transition: { duration: 0.7 } }}
                    whileTap={{ scale: 1.15 }}
                    onClick={() => abrir(i)}
                    className="absolute h-[9%] w-[20%] rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,.18)]"
                    style={{ left: `${p.left}%`, bottom: `${p.bottom}%`, rotate: p.rot, background: p.color }}
                    aria-label={`Papelito ${i + 1}`}
                  >
                    <span className="absolute inset-y-0 left-1/2 w-px bg-black/10" />
                  </motion.button>
                )}
              </AnimatePresence>
            ))}
            {completo && (
              <div className="absolute inset-0 grid place-items-center">
                <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                  <Corazon className="h-14 w-14 text-rosa-400/80" />
                </motion.span>
              </div>
            )}
          </motion.div>
        </div>

        <div className="mt-6 text-center">
          <p className="font-display text-2xl text-bordo-800">
            {abiertos.length} <span className="text-base text-tinta-suave">de {total}</span>
          </p>
          {!completo ? (
            <button onClick={sacarAlAzar} className="mt-3 rounded-full bg-bordo-700 px-6 py-3 text-sm font-semibold text-crema-50 sombra-suave">
              Sacar un papelito
            </button>
          ) : (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto mt-3 max-w-xs font-display text-xl italic leading-snug text-bordo-800">
              {c.alTerminar}
            </motion.p>
          )}
          <p className="mt-2 text-xs text-tinta-suave/80">También podés tocar los papelitos directamente.</p>
        </div>
      </Seccion>

      {abiertos.length > 0 && (
        <Seccion titulo="Los que ya leíste" sobre="Guardados">
          <div className="grid grid-cols-2 gap-3">
            {[...abiertos].sort((a, b) => a - b).map((i) => (
              <motion.button
                layout
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setActual(i)}
                className="rounded-lg px-3 py-3 text-left sombra-suave"
                style={{ background: COLORES[i % COLORES.length], rotate: (i % 3) - 1 }}
              >
                <span className="text-[10px] font-bold tracking-widest text-bordo-600">N.º {i + 1}</span>
                <span className="mt-1 line-clamp-3 block font-display text-[15px] leading-snug text-bordo-900">{c.razones[i]}</span>
              </motion.button>
            ))}
          </div>
        </Seccion>
      )}

      <Modal abierto={actual !== null} onCerrar={() => setActual(null)}>
        {actual !== null && (
          <motion.div
            key={actual}
            initial={{ scaleY: 0.08, rotateX: 70 }}
            animate={{ scaleY: 1, rotateX: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-sm origin-center rounded-md px-7 py-10 text-center shadow-2xl"
            style={{ background: COLORES[actual % COLORES.length] }}
          >
            <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-black/10" />
            <div className="pointer-events-none absolute inset-0 opacity-50 [background:linear-gradient(180deg,rgba(255,255,255,.4),transparent_48%,rgba(0,0,0,.05)_50%,transparent_52%)]" />
            <p className="relative text-[11px] font-bold uppercase tracking-[0.3em] text-bordo-600">Razón N.º {actual + 1}</p>
            <motion.p
              initial={{ opacity: 0, filter: 'blur(5px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="relative mt-4 font-display text-[1.7rem] italic leading-snug text-bordo-900"
            >
              {c.razones[actual]}
            </motion.p>
            <Corazon className="relative mx-auto mt-5 h-4 w-4 text-bordo-600/70" />
          </motion.div>
        )}
      </Modal>
      {completo && actual === null && <Lluvia cantidad={14} />}
    </Pagina>
  )
}
