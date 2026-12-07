import { motion } from 'framer-motion'
import { Compass, Mail, MailOpen, PawPrint, Plane } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { DiaMeta } from '../../content/tipos'
import { Explosion, Lluvia } from '../ui/Particulas'
import { Corazon, Destello } from '../ui/Formas'
import { Estrellas } from '../ui/Estrellas'
import { fechaLarga } from '../../lib/tiempo'
import { vibrar } from '../../lib/vibrar'

interface Props {
  dia: DiaMeta
  /** Si ya lo abrió antes, la animación es más corta. */
  rapida: boolean
  onFin: () => void
}

/** Animación de pantalla completa al abrir un día. Cada día tiene la suya. */
export function Apertura({ dia, rapida, onFin }: Props) {
  const [fase, setFase] = useState<0 | 1>(0)
  const t1 = rapida ? 700 : 1500
  const t2 = rapida ? 1500 : 3000

  useEffect(() => {
    const a = setTimeout(() => {
      setFase(1)
      vibrar([15, 30, 25])
    }, t1)
    const b = setTimeout(onFin, t2)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [t1, t2, onFin])

  return (
    <motion.div
      className="papel-oscuro fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(8px)' }}
      transition={{ duration: 0.45 }}
      onClick={onFin}
    >
      <Estrellas cantidad={35} />
      <div className="relative grid h-56 w-56 place-items-center">
        <Escena tipo={dia.apertura} fase={fase} rapida={rapida} />
        {fase === 1 && <Explosion cantidad={dia.numero === 7 ? 40 : 24} radio={dia.numero === 7 ? 260 : 190} />}
      </div>

      <motion.div
        className="relative mt-6 px-8 text-center"
        initial={{ opacity: 0, y: 14 }}
        animate={fase === 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[11px] uppercase tracking-[0.35em] text-oro-300/80">
          Día {dia.numero} · {fechaLarga(dia.fecha)}
        </p>
        <p className="mt-2 font-display text-[2.1rem] font-light leading-tight text-crema-50">{dia.titulo}</p>
      </motion.div>
      {dia.numero === 7 && fase === 1 && <Lluvia cantidad={30} />}
      <p className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] text-[10px] tracking-widest text-crema-100/30">tocá para saltar</p>
    </motion.div>
  )
}

function Escena({ tipo, fase, rapida }: { tipo: DiaMeta['apertura']; fase: 0 | 1; rapida: boolean }) {
  const d = rapida ? 0.5 : 1
  const icono = 'h-20 w-20 text-oro-300'
  switch (tipo) {
    case 'sobre':
      return (
        <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: fase ? 1.15 : 1, rotate: fase ? 0 : [-20, 8, -4, 0] }} transition={{ duration: 0.9 * d }}>
          {fase ? <MailOpen className={icono} strokeWidth={1.2} /> : <Mail className={icono} strokeWidth={1.2} />}
        </motion.div>
      )
    case 'avion':
      return (
        <>
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 224 224" aria-hidden>
            <motion.path
              d="M10 200 C 60 160, 40 90, 112 112"
              stroke="#e3c98f"
              strokeWidth="2"
              strokeDasharray="5 7"
              fill="none"
              initial={{ pathLength: 0, opacity: 0.8 }}
              animate={{ pathLength: 1, opacity: fase ? 0 : 0.8 }}
              transition={{ duration: 1.1 * d }}
            />
          </svg>
          <motion.div
            initial={{ x: -110, y: 100, rotate: -10, scale: 0.6 }}
            animate={fase ? { scale: 0, opacity: 0 } : { x: 0, y: 0, rotate: 15, scale: 1 }}
            transition={{ duration: 1.1 * d, ease: 'easeOut' }}
          >
            <Plane className={icono} strokeWidth={1.2} />
          </motion.div>
          {fase === 1 && (
            <motion.div className="absolute" initial={{ scale: 0 }} animate={{ scale: [0, 1.3, 1] }} transition={{ duration: 0.6 }}>
              <Corazon className="h-20 w-20 text-rosa-300" />
            </motion.div>
          )}
        </>
      )
    case 'polaroid':
      return (
        <motion.div
          initial={{ y: 80, rotate: -15, opacity: 0 }}
          animate={{ y: 0, rotate: fase ? 0 : -6, opacity: 1, scale: fase ? 1.08 : 1 }}
          transition={{ duration: 0.8 * d, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#fffdf8] p-2.5 pb-8 shadow-2xl"
        >
          <motion.div
            className="h-32 w-28"
            initial={{ background: '#2a1a1a' }}
            animate={{ background: fase ? 'linear-gradient(135deg,#e7c3c0,#f0dfb4 50%,#c2807e)' : '#4a3030' }}
            transition={{ duration: 1.2 * d }}
          />
        </motion.div>
      )
    case 'huella':
      return (
        <>
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{ left: 20 + i * 42, top: 160 - i * 34 - (i % 2) * 14, rotate: 30 }}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: fase ? 0 : [0, 1, 0.6], scale: 1 }}
              transition={{ delay: i * 0.28 * d, duration: 0.4 }}
            >
              <PawPrint className="h-8 w-8 text-oro-300/80" />
            </motion.div>
          ))}
          {fase === 1 && (
            <motion.div initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 200 }}>
              <PawPrint className="h-24 w-24 text-oro-300" strokeWidth={1.2} />
            </motion.div>
          )}
        </>
      )
    case 'frasco':
      return (
        <motion.div
          animate={fase ? { y: -6, rotate: 0 } : { rotate: [0, -8, 8, -6, 6, 0] }}
          transition={{ duration: 1 * d }}
          className="relative h-32 w-24"
        >
          <div className="absolute -top-2 left-1/2 h-4 w-16 -translate-x-1/2 rounded-sm bg-oro-500" />
          <div className="absolute inset-x-0 bottom-0 top-2 rounded-[1.4rem_1.4rem_1.8rem_1.8rem] border-2 border-oro-200/60 bg-white/10 backdrop-blur-sm">
            {['#e7c3c0', '#f0dfb4', '#fdf9f3', '#d7a19e', '#e3c98f'].map((c, i) => (
              <motion.span
                key={i}
                className="absolute h-4 w-6 rounded-sm"
                style={{ background: c, left: 10 + ((i * 17) % 50), bottom: 8 + Math.floor(i / 2) * 14, rotate: i * 23 }}
                animate={fase ? { y: -140 - i * 20, x: (i - 2) * 40, rotate: 200, opacity: 0 } : {}}
                transition={{ duration: 1.1, delay: i * 0.05 }}
              />
            ))}
          </div>
        </motion.div>
      )
    case 'brujula':
      return (
        <motion.div
          initial={{ rotate: 0, scale: 0.5, opacity: 0 }}
          animate={{ rotate: fase ? 720 + 35 : 540, scale: 1, opacity: 1 }}
          transition={{ duration: (fase ? 0.8 : 1.4) * d, ease: fase ? [0.2, 1.6, 0.4, 1] : 'easeIn' }}
        >
          <Compass className="h-24 w-24 text-oro-300" strokeWidth={1.1} />
        </motion.div>
      )
    case 'estrella':
    default:
      return (
        <>
          <motion.div
            className="absolute h-40 w-40 rounded-full bg-oro-300/20 blur-2xl"
            animate={{ scale: fase ? 3 : [1, 1.3, 1], opacity: fase ? 0.9 : 0.6 }}
            transition={{ duration: fase ? 0.8 : 1.5 }}
          />
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: fase ? 1.6 : 1, rotate: fase ? 45 : 0 }}
            transition={{ duration: 1.2 * d, ease: [0.22, 1, 0.36, 1] }}
          >
            <Destello className="h-24 w-24 text-oro-200 drop-shadow-[0_0_20px_rgba(240,223,180,.8)]" />
          </motion.div>
        </>
      )
  }
}
