import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { GENERAL } from '../../content/general'
import { Estrellas } from '../ui/Estrellas'
import { Corazon, Ornamento } from '../ui/Formas'
import { Lluvia, Explosion } from '../ui/Particulas'
import { vibrar } from '../../lib/vibrar'

/** Pantalla final: corazones, estrellas y la frase de cierre. */
export function Final({ onCerrar }: { onCerrar: () => void }) {
  const [paso, setPaso] = useState(0)
  useEffect(() => {
    const ts = [setTimeout(() => setPaso(1), 900), setTimeout(() => setPaso(2), 3600), setTimeout(() => setPaso(3), 6000)]
    vibrar([40, 80, 40, 80, 120])
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      ts.forEach(clearTimeout)
      document.body.style.overflow = prev
    }
  }, [])

  const palabras = GENERAL.final.frase.split(' ')

  return (
    <motion.div
      className="papel-oscuro fixed inset-0 z-[95] flex flex-col items-center justify-center overflow-hidden px-7 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
    >
      <Estrellas cantidad={80} />
      <Lluvia cantidad={26} subir />
      <div className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rosa-400/10 blur-3xl" />

      <motion.div
        className="relative"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.25, 1] }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
      >
        <motion.div animate={{ scale: [1, 1.12, 1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 1.8, delay: 1.2 }}>
          <Corazon className="h-20 w-20 text-rosa-300 drop-shadow-[0_0_30px_rgba(231,195,192,.6)]" />
        </motion.div>
        <Explosion cantidad={36} radio={240} demora={0.3} duracion={1.8} />
      </motion.div>

      <p className="relative mt-10 max-w-sm font-display text-[1.65rem] font-light leading-snug text-crema-50">
        {paso >= 1 &&
          palabras.map((w, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: i * 0.18, duration: 0.6 }}
            >
              {w}&nbsp;
            </motion.span>
          ))}
      </p>
      <motion.p
        className="texto-oro relative mt-3 max-w-sm animate-shimmer px-2 pb-2 font-script text-[2.9rem] leading-[1.15]"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={paso >= 2 ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {GENERAL.final.fraseRemate}
      </motion.p>

      <motion.div initial={{ opacity: 0 }} animate={paso >= 3 ? { opacity: 1 } : {}} transition={{ duration: 1.2 }} className="relative mt-8">
        <Ornamento claro />
        <p className="mt-3 text-[11px] uppercase tracking-[0.4em] text-oro-300/80">
          {GENERAL.ella} &amp; {GENERAL.yo}
        </p>
      </motion.div>

      <button
        onClick={onCerrar}
        className="absolute left-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-crema-100"
        style={{ top: 'max(1rem, env(safe-area-inset-top))' }}
        aria-label="Cerrar"
      >
        <X className="h-5 w-5" />
      </button>
    </motion.div>
  )
}
