import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { BedDouble, Fish, MapPin, Package } from 'lucide-react'
import { Pagina } from './Pagina'
import type { PropsDia } from './tipos'
import { Seccion } from '../ui/Seccion'
import { Explosion } from '../ui/Particulas'
import { listo } from '../../lib/contenido'
import { useGuardado } from '../../hooks/useGuardado'
import { vibrar } from '../../lib/vibrar'

export interface ContenidoRegalo {
  intro: string
  icono: 'sushi' | 'caja' | 'telo'
  titulo: string
  texto: string
  secreto: { frase: string; lectura: string; traduccion: string } | null
  pista: string
  boton: string
  alEncontrar: string
}

/** Día con un regalo en persona: tarjeta principal, frase secreta y pista opcionales. */
export function DiaRegalo({ dia, onVolver, c }: PropsDia & { c: ContenidoRegalo }) {
  const [verSecreto, setVerSecreto] = useState(false)
  const [verPista, setVerPista] = useState(false)
  const [hecho, setHecho] = useGuardado(`regalo-${dia.numero}`, false)
  const [festejo, setFestejo] = useState(false)
  const Icono = c.icono === 'sushi' ? Fish : c.icono === 'telo' ? BedDouble : Package

  return (
    <Pagina dia={dia} intro={c.intro} onVolver={onVolver}>
      <Seccion className="pt-2">
        <div className="papel-oscuro relative overflow-hidden rounded-[1.8rem] px-7 py-12 text-center sombra-polaroid">
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', delay: 0.3, stiffness: 140 }}
            className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-oro-300 to-oro-600 text-bordo-900 shadow-[0_15px_40px_-10px_rgba(212,176,114,.6)]"
          >
            <motion.span animate={{ rotate: [0, -8, 8, -4, 0] }} transition={{ repeat: Infinity, duration: 2.6, repeatDelay: 1.2 }}>
              <Icono className="h-11 w-11" strokeWidth={1.4} />
            </motion.span>
          </motion.div>
          <p className="mt-7 font-display text-[2.2rem] font-light leading-tight text-crema-50">{c.titulo}</p>
          <p className="mx-auto mt-3 max-w-xs font-display text-xl italic leading-snug text-oro-200">{c.texto}</p>

          {c.secreto && (
            <button onClick={() => { vibrar(12); setVerSecreto((v) => !v) }} className="mx-auto mt-8 block w-full max-w-xs rounded-2xl border border-oro-300/30 bg-white/5 px-5 py-4">
              <p className="text-2xl text-crema-50">{c.secreto.frase}</p>
              <AnimatePresence initial={false} mode="wait">
                {verSecreto ? (
                  <motion.div key="t" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <p className="mt-2 text-xs italic text-crema-100/60">{c.secreto.lectura}</p>
                    <p className="mt-1 font-display text-lg italic text-rosa-200">{c.secreto.traduccion}</p>
                  </motion.div>
                ) : (
                  <motion.p key="h" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-2 text-[11px] uppercase tracking-[0.25em] text-oro-300/70">
                    ¿Ya lo tradujiste? Tocá para ver
                  </motion.p>
                )}
              </AnimatePresence>
            </button>
          )}

          {listo(c.pista) && (
            <div className="mt-7">
              {!verPista ? (
                <button onClick={() => { vibrar(12); setVerPista(true) }} className="rounded-full bg-crema-50 px-6 py-3 text-sm font-semibold text-bordo-700">
                  Ver la pista
                </button>
              ) : (
                <motion.div initial={{ opacity: 0, rotateX: -60 }} animate={{ opacity: 1, rotateX: 0 }} className="mx-auto max-w-xs rounded-xl bg-crema-50 px-5 py-4 text-left">
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-oro-600">
                    <MapPin className="h-3 w-3" /> Pista
                  </p>
                  <p className="mt-1.5 font-display text-xl italic leading-snug text-bordo-800">{c.pista}</p>
                </motion.div>
              )}
            </div>
          )}

          {listo(c.boton) && (
            <div className="relative mt-7">
              {!hecho ? (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ repeat: Infinity, duration: 1.8 }}
                  onClick={() => { vibrar([30, 50, 80]); setHecho(true); setFestejo(true) }}
                  className="rounded-full bg-gradient-to-r from-oro-500 via-oro-300 to-oro-500 px-8 py-3.5 font-display text-lg font-semibold text-bordo-900"
                >
                  {c.boton}
                </motion.button>
              ) : (
                listo(c.alEncontrar) && <p className="font-display text-xl italic text-crema-50">{c.alEncontrar}</p>
              )}
              {festejo && <Explosion radio={220} />}
            </div>
          )}
        </div>
      </Seccion>
    </Pagina>
  )
}
