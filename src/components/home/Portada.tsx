import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, RotateCw } from 'lucide-react'
import { useRef, useState } from 'react'
import { GENERAL } from '../../content/general'
import { Estrellas } from '../ui/Estrellas'
import { Corazon, Destello, Ornamento } from '../ui/Formas'
import { Imagen } from '../ui/Imagen'
import { Modal } from '../ui/Modal'
import { CuentaRegresiva } from './CuentaRegresiva'
import { vibrar } from '../../lib/vibrar'
import { listo } from '../../lib/contenido'

const conDorso = listo(GENERAL.portada.dorsoFoto)

const p = GENERAL.portada
const suave = [0.22, 1, 0.36, 1] as const

export function Portada({ onComenzar }: { onComenzar: () => void }) {
  const [volteada, setVolteada] = useState(false)
  const [secreto, setSecreto] = useState(false)
  const toques = useRef<{ n: number; t: number }>({ n: 0, t: 0 })

  const tocarTitulo = () => {
    const ahora = Date.now()
    toques.current.n = ahora - toques.current.t < 900 ? toques.current.n + 1 : 1
    toques.current.t = ahora
    if (toques.current.n >= 7 && listo(GENERAL.secretoTitulo)) {
      toques.current.n = 0
      vibrar([20, 60, 20, 60, 40])
      setSecreto(true)
    }
  }

  return (
    <header className="papel-oscuro relative flex min-h-[100dvh] flex-col items-center overflow-hidden px-6 pb-10 pt-[max(3.5rem,env(safe-area-inset-top))] text-center">
      <Estrellas cantidad={55} />
      <div className="pointer-events-none absolute left-1/2 top-[38%] h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rosa-400/10 blur-3xl" />

      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 1 }}
        className="relative text-[11px] uppercase tracking-[0.4em] text-oro-300/90"
      >
        Para {GENERAL.ella} · 7 de diciembre
      </motion.p>

      {/* Título (tocarlo 7 veces revela un secreto) */}
      <h1 onClick={tocarTitulo} className="relative mt-4 select-none">
        <motion.span
          initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.4, duration: 1.2, ease: suave }}
          className="block font-display text-[2.6rem] font-light leading-none tracking-tight text-crema-50"
        >
          Nuestro pequeño
        </motion.span>
        <motion.span
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 1.4, ease: suave }}
          className="texto-oro -mt-1 block animate-shimmer px-4 pb-2 font-script text-[4.4rem] leading-[1.15]"
        >
          universo
        </motion.span>
      </h1>

      {/* Foto con órbita */}
      <motion.div
        initial={{ opacity: 0, y: 50, rotate: -12, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, rotate: -4, scale: 1 }}
        transition={{ delay: 1.3, duration: 1.3, ease: suave }}
        className="relative mt-4 w-[64%] max-w-[15.5rem]"
      >
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[175%]"
          style={{ transform: 'translate(-50%,-50%) rotate(-14deg) scaleY(0.62)' }}
          aria-hidden
        >
          <div className="absolute inset-0 rounded-full border border-oro-300/25" />
          <div className="absolute inset-0 animate-[spin_16s_linear_infinite]">
            <span className="absolute -top-2 left-1/2 -ml-2 block">
              <Corazon className="h-4 w-4 text-rosa-300 drop-shadow-[0_0_6px_rgba(231,195,192,.9)]" />
            </span>
          </div>
        </div>

        <motion.button
          type="button"
          onClick={() => {
            if (!conDorso) return
            vibrar(8)
            setVolteada((v) => !v)
          }}
          animate={{ rotateY: volteada ? 180 : 0 }}
          transition={{ duration: 0.8, ease: suave }}
          className="relative block w-full animate-float [transform-style:preserve-3d]"
          aria-label="Dar vuelta la foto"
        >
          <div className="relative bg-[#fffdf8] p-2.5 pb-0 sombra-polaroid [backface-visibility:hidden]">
            <span className="cinta absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-3" />
            <div className="aspect-[4/5] overflow-hidden bg-crema-200">
              <Imagen src={p.foto.src} alt={p.foto.alt} className="h-full w-full" etiqueta="Foto de portada" loading="eager" />
            </div>
            <p className="py-2.5 font-script text-2xl leading-none text-bordo-800">{p.foto.pie}</p>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#fbf6ec] p-6 sombra-polaroid [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="font-script text-[1.65rem] leading-snug text-bordo-800">{p.dorsoFoto}</p>
            <Corazon className="mt-4 h-4 w-4 text-rosa-400" />
          </div>
        </motion.button>
        {conDorso && <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute -right-3 -bottom-6 flex items-center gap-1 text-[10px] tracking-wide text-oro-200/70"
        >
          <RotateCw className="h-3 w-3" /> tocala
        </motion.span>}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1, ease: suave }}
        className="relative mt-10 max-w-sm"
      >
        <p className="font-display text-[1.45rem] italic leading-snug text-oro-200">{p.subtitulo}</p>
        <Ornamento className="my-4" claro />
        <p className="text-[15px] leading-relaxed text-crema-100/80">{p.dedicatoria}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.4, duration: 1, ease: suave }}
        className="relative mt-8 w-full"
      >
        <CuentaRegresiva />
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8, duration: 1, ease: suave }}
        whileTap={{ scale: 0.96 }}
        onClick={() => {
          vibrar(15)
          onComenzar()
        }}
        className="group relative mt-9 overflow-hidden rounded-full bg-gradient-to-r from-oro-500 via-oro-300 to-oro-500 px-8 py-4 font-display text-xl font-semibold tracking-wide text-bordo-900 shadow-[0_10px_40px_-10px_rgba(212,176,114,.7)]"
      >
        <span className="absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,.55)_50%,transparent_70%)] bg-[length:200%_100%]" />
        <span className="relative flex items-center gap-2.5">
          <Destello className="h-3.5 w-3.5" />
          {p.boton}
          <Destello className="h-3.5 w-3.5" />
        </span>
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 3.5 }, y: { repeat: Infinity, duration: 2.2 } }}
        className="relative mt-8 text-oro-300/60"
        aria-hidden
      >
        <ChevronDown className="h-5 w-5" />
      </motion.div>

      <Modal abierto={secreto} onCerrar={() => setSecreto(false)} oscuro>
        <div className="relative overflow-hidden rounded-2xl papel px-7 py-10 text-center sombra-polaroid">
          <AnimatePresence>
            <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', delay: 0.2 }}>
              <Destello className="mx-auto h-8 w-8 text-oro-500" />
            </motion.div>
          </AnimatePresence>
          <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-oro-600">Mensaje secreto</p>
          <p className="mt-4 font-display text-2xl italic leading-snug text-bordo-800">{GENERAL.secretoTitulo}</p>
        </div>
      </Modal>
    </header>
  )
}
