import { motion } from 'framer-motion'
import { useState } from 'react'
import { Gift } from 'lucide-react'
import c from '../../content/dias/dia7'
import { Pagina } from './Pagina'
import type { PropsDia } from './tipos'
import { Seccion } from '../ui/Seccion'
import { Carta } from '../ui/Carta'
import { Reproductor } from '../ui/Reproductor'
import { Polaroid } from '../ui/Polaroid'
import { Destello } from '../ui/Formas'
import { Explosion } from '../ui/Particulas'
import { vibrar } from '../../lib/vibrar'

interface Props extends PropsDia {
  onFinal?: () => void
}

export default function Dia7({ dia, onVolver, onFinal }: Props) {
  const [regalo, setRegalo] = useState(false)
  return (
    <Pagina dia={dia} intro={c.intro} onVolver={onVolver} oscuro>
      <Seccion className="pt-4">
        <Carta carta={c.carta} destinatario="Para siempre" especial />
      </Seccion>

      <Seccion titulo={c.video.titulo ?? 'Un video'} sobre="Para vos" oscuro>
        <Reproductor video={{ ...c.video, titulo: undefined }} oscuro />
      </Seccion>

      <Seccion oscuro>
        <div className="relative mx-auto w-[82%] max-w-72">
          <div className="absolute -inset-8 rounded-full bg-oro-300/10 blur-2xl" />
          <Polaroid foto={c.fotoEspecial} rotacion={-2} aspecto="aspect-[4/5]" />
        </div>
      </Seccion>

      <Seccion titulo={c.regalo.titulo} sobre="En persona" oscuro>
        <div className="relative text-center">
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              vibrar([20, 40, 60])
              setRegalo(true)
            }}
            animate={regalo ? { y: -10 } : { rotate: [0, -4, 4, -2, 0] }}
            transition={regalo ? {} : { repeat: Infinity, duration: 2.4, repeatDelay: 1 }}
            className="mx-auto grid h-28 w-28 place-items-center rounded-3xl bg-gradient-to-br from-oro-300 to-oro-600 text-bordo-900 shadow-[0_15px_40px_-10px_rgba(212,176,114,.6)]"
            aria-label="Abrir regalo"
          >
            <Gift className="h-12 w-12" strokeWidth={1.4} />
          </motion.button>
          {regalo && <Explosion radio={200} />}
          <motion.div initial={false} animate={{ opacity: regalo ? 1 : 0, height: regalo ? 'auto' : 0 }} className="overflow-hidden">
            <p className="mt-6 font-display text-xl italic leading-snug text-crema-50">{c.regalo.texto}</p>
            <p className="mt-3 text-sm text-oro-200/80">{c.regalo.pista}</p>
          </motion.div>
          {!regalo && <p className="mt-4 text-xs text-crema-100/50">Tocá la caja</p>}
        </div>
      </Seccion>

      <Seccion className="pb-4 text-center">
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onFinal}
          className="relative mx-auto flex items-center gap-2.5 overflow-hidden rounded-full bg-crema-50 px-8 py-4 font-display text-xl italic text-bordo-800 shadow-[0_0_40px_rgba(240,223,180,.35)]"
        >
          <span className="absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,transparent_30%,rgba(240,223,180,.7)_50%,transparent_70%)] bg-[length:200%_100%]" />
          <Destello className="relative h-4 w-4 text-oro-500" />
          <span className="relative">Una última cosa…</span>
        </motion.button>
      </Seccion>
    </Pagina>
  )
}
