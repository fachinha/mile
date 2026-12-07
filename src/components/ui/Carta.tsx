import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import type { Carta as TCarta } from '../../content/tipos'
import { Corazon } from './Formas'
import { vibrar } from '../../lib/vibrar'

interface Props {
  carta: TCarta
  /** Texto chiquito en el frente del sobre. */
  destinatario?: string
  especial?: boolean
}

type Estado = 'cerrada' | 'abriendo' | 'abierta'

/** Sobre que se abre al tocar el sello de lacre y despliega la carta. */
export function Carta({ carta, destinatario = 'Para vos', especial = false }: Props) {
  const [estado, setEstado] = useState<Estado>('cerrada')

  const abrir = () => {
    if (estado !== 'cerrada') return
    vibrar([10, 40, 10])
    setEstado('abriendo')
    setTimeout(() => setEstado('abierta'), 1500)
  }

  const fondoSobre = especial ? 'bg-bordo-700' : 'bg-rosa-300'
  const frenteSobre = especial ? '#5e1a2e' : '#e2b6b2'
  const solapa = especial ? '#4a1424' : '#d7a19e'

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {estado !== 'abierta' ? (
          <motion.div
            key="sobre"
            exit={{ opacity: 0, y: 30, scale: 0.9, transition: { duration: 0.4 } }}
            className="mx-auto w-full max-w-sm"
          >
            <button
              onClick={abrir}
              className="relative block aspect-[3/2] w-full [perspective:900px]"
              aria-label="Abrir la carta"
            >
              <div className={`absolute inset-0 rounded-md ${fondoSobre} sombra-polaroid`} />
              {/* carta interior */}
              <motion.div
                className="absolute inset-x-[7%] bottom-[6%] top-[8%] z-[1] rounded-sm papel p-4 shadow-md"
                animate={estado === 'abriendo' ? { y: '-42%' } : { y: 0 }}
                transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="space-y-2 opacity-50">
                  <div className="h-1.5 w-1/3 rounded bg-bordo-700/30" />
                  <div className="h-1.5 w-5/6 rounded bg-bordo-700/20" />
                  <div className="h-1.5 w-4/6 rounded bg-bordo-700/20" />
                </div>
              </motion.div>
              {/* bolsillo frontal */}
              <svg className="absolute inset-0 z-[2] h-full w-full" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden>
                <path d="M0 0 L150 112 L300 0 L300 200 L0 200 Z" fill={frenteSobre} />
                <path d="M0 200 L130 98 M300 200 L170 98" stroke="rgba(0,0,0,.08)" strokeWidth="1.2" />
              </svg>
              <span
                className={`absolute bottom-[7%] left-0 right-0 z-[3] text-center font-script text-2xl ${especial ? 'text-oro-300' : 'text-bordo-800/80'}`}
              >
                {destinatario}
              </span>
              {/* solapa */}
              <motion.div
                className="absolute inset-x-0 top-0 h-[58%] origin-top [backface-visibility:visible]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', background: solapa }}
                initial={{ rotateX: 0, zIndex: 4 }}
                animate={estado === 'abriendo' ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 4 }}
                transition={{ rotateX: { duration: 0.6, ease: 'easeInOut' }, zIndex: { delay: 0.3, duration: 0 } }}
              />
              {/* sello de lacre */}
              <AnimatePresence>
                {estado === 'cerrada' && (
                  <motion.span
                    className="absolute left-1/2 top-[58%] z-[5] grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
                    style={{
                      background: 'radial-gradient(circle at 35% 30%, #b5485f, #7a2840 55%, #4a1424)',
                      boxShadow: '0 3px 8px rgba(40,10,15,.45), inset 0 -3px 6px rgba(0,0,0,.25), inset 0 2px 3px rgba(255,255,255,.2)',
                    }}
                    exit={{ scale: 1.4, opacity: 0, rotate: 25, transition: { duration: 0.35 } }}
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ repeat: Infinity, duration: 2.4 }}
                  >
                    <span className="absolute inset-1.5 rounded-full border border-oro-300/40" />
                    <Corazon className="h-5 w-5 text-oro-300 drop-shadow" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <p className={`mt-4 text-center text-sm ${especial ? 'text-oro-200/80' : 'text-tinta-suave'}`}>
              {estado === 'cerrada' ? 'Tocá el sello para abrirla' : 'Abriendo…'}
            </p>
          </motion.div>
        ) : (
          <motion.article
            key="carta"
            initial={{ opacity: 0, y: 40, rotateX: -12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-md rounded-sm papel px-6 pb-10 pt-9 sombra-polaroid"
          >
            <div className="pointer-events-none absolute inset-2 rounded-sm border border-oro-400/30" />
            <motion.div initial="o" animate="v" variants={{ v: { transition: { staggerChildren: 0.25, delayChildren: 0.3 } } }}>
              <motion.p variants={item} className="font-display text-2xl italic text-bordo-800">
                {carta.saludo}
              </motion.p>
              {carta.parrafos.map((p, i) => (
                <motion.p key={i} variants={item} className="mt-4 font-display text-[19px] leading-[1.6] text-tinta">
                  {p}
                </motion.p>
              ))}
              <motion.p variants={item} className="mt-7 font-display text-lg italic text-tinta-suave">
                {carta.despedida}
              </motion.p>
              <motion.p variants={item} className="mt-1 font-script text-4xl text-bordo-700">
                {carta.firma}
              </motion.p>
              {carta.posdata && (
                <motion.p variants={item} className="mt-6 border-t border-dashed border-oro-400/40 pt-4 text-sm italic text-tinta-suave">
                  P.D. {carta.posdata}
                </motion.p>
              )}
            </motion.div>
            <Corazon className="absolute bottom-4 right-5 h-4 w-4 text-rosa-400" />
            <button
              onClick={() => setEstado('cerrada')}
              className="absolute bottom-3 left-5 text-[11px] uppercase tracking-widest text-tinta-suave/60"
            >
              Guardar en el sobre
            </button>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  )
}

const item = {
  o: { opacity: 0, y: 12, filter: 'blur(4px)' },
  v: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7 } },
}
