import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Gift, MapPin } from 'lucide-react'
import c from '../../content/dias/dia2'
import { Pagina } from './Pagina'
import type { PropsDia } from './tipos'
import { Seccion } from '../ui/Seccion'
import { Reproductor } from '../ui/Reproductor'
import { Cancion } from '../ui/Cancion'
import { Explosion } from '../ui/Particulas'
import { useGuardado } from '../../hooks/useGuardado'
import { vibrar } from '../../lib/vibrar'

export default function Dia2({ dia, onVolver }: PropsDia) {
  const [verPista, setVerPista] = useState(false)
  const [encontrada, setEncontrada] = useGuardado('dia2:encontrada', false)
  const [festejo, setFestejo] = useState(false)

  return (
    <Pagina dia={dia} intro={c.intro} onVolver={onVolver}>
      <Seccion className="pt-4">
        <Reproductor video={c.video} />
      </Seccion>

      <Seccion titulo={c.extranioTitulo} sobre="Mientras no estabas">
        <div className="relative rounded-sm papel px-6 py-8 sombra-polaroid [transform:rotate(-0.6deg)]">
          <span className="cinta absolute -top-3 left-6 h-6 w-16 rotate-[-8deg]" />
          {c.extranio.map((p, i) => (
            <p key={i} className="mt-3 first:mt-0 font-display text-[19px] leading-[1.6] text-tinta">
              {p}
            </p>
          ))}
        </div>
      </Seccion>

      <Seccion titulo={c.sorpresa.titulo} sobre="En persona">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rosa-200 to-rosa-300/70 p-6 text-center sombra-suave">
          <motion.div animate={{ rotate: [0, -6, 6, -3, 0] }} transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1.5 }}>
            <Gift className="mx-auto h-12 w-12 text-bordo-700" strokeWidth={1.3} />
          </motion.div>
          <p className="mt-4 text-[15px] leading-relaxed text-bordo-900/80">{c.sorpresa.texto}</p>

          <AnimatePresence mode="wait">
            {!verPista ? (
              <motion.button
                key="b"
                exit={{ opacity: 0, scale: 0.9 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  vibrar(12)
                  setVerPista(true)
                }}
                className="mt-5 rounded-full bg-bordo-700 px-6 py-3 text-sm font-semibold text-crema-50 sombra-suave"
              >
                Ver la pista
              </motion.button>
            ) : (
              <motion.div key="p" initial={{ opacity: 0, y: 10, rotateX: -60 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} className="mt-5">
                <div className="rounded-xl bg-crema-50 px-5 py-4 text-left sombra-suave">
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-oro-600">
                    <MapPin className="h-3 w-3" /> Pista
                  </p>
                  <p className="mt-1.5 font-display text-xl italic leading-snug text-bordo-800">{c.sorpresa.pista}</p>
                </div>
                {!encontrada ? (
                  <button
                    onClick={() => {
                      vibrar([20, 40, 60])
                      setEncontrada(true)
                      setFestejo(true)
                    }}
                    className="mt-4 text-sm font-semibold text-bordo-700 underline decoration-oro-500 decoration-2 underline-offset-4"
                  >
                    ¡La encontré!
                  </button>
                ) : (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 font-display text-lg italic text-bordo-800">
                    {c.sorpresa.encontrada}
                  </motion.p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
          {festejo && <Explosion radio={220} />}
        </div>
      </Seccion>

      <Seccion className="pt-0">
        <Cancion cancion={c.cancion} />
      </Seccion>
    </Pagina>
  )
}
