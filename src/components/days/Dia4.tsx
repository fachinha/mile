import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Lock } from 'lucide-react'
import c from '../../content/dias/dia4'
import { Pagina } from './Pagina'
import type { PropsDia } from './tipos'
import { Seccion } from '../ui/Seccion'
import { Corazon, Oso } from '../ui/Formas'
import { Explosion, Lluvia } from '../ui/Particulas'
import { useGuardado } from '../../hooks/useGuardado'
import { vibrar } from '../../lib/vibrar'
import type { Pista } from '../../content/tipos'

export default function Dia4({ dia, onVolver }: PropsDia) {
  const todas: Pista[] = [...c.pistas, c.pistaFinal]
  const [abiertas, setAbiertas] = useGuardado<number>('dia4:abiertas', 0)
  const [encontrado, setEncontrado] = useGuardado('dia4:encontrado', false)
  const [festejo, setFestejo] = useState(false)

  return (
    <Pagina dia={dia} intro={c.intro} onVolver={onVolver}>
      <Seccion className="pt-2">
        <div className="mb-8 flex items-center justify-center gap-2">
          <motion.div animate={{ rotate: [-4, 4, -4] }} transition={{ repeat: Infinity, duration: 3 }}>
            <Oso className="h-28 w-28 drop-shadow-lg" />
          </motion.div>
          <span className="w-32 -translate-y-6 rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-[12px] leading-snug text-bordo-800 sombra-suave">
            Agente Pupilo, reportándose para la misión.
          </span>
        </div>

        <div className="space-y-4">
          {todas.map((p, i) => (
            <SobrePista
              key={i}
              pista={p}
              numero={i + 1}
              final={i === todas.length - 1}
              estado={i < abiertas ? 'abierta' : i === abiertas ? 'lista' : 'bloqueada'}
              onAbrir={() => {
                vibrar([10, 30, 10])
                setAbiertas(Math.max(abiertas, i + 1))
              }}
            />
          ))}
        </div>
      </Seccion>

      <AnimatePresence>
        {abiertas >= todas.length && (
          <Seccion>
            <div className="relative text-center">
              {!encontrado ? (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ repeat: Infinity, duration: 1.8 }}
                  onClick={() => {
                    vibrar([30, 50, 30, 50, 80])
                    setEncontrado(true)
                    setFestejo(true)
                  }}
                  className="rounded-full bg-gradient-to-r from-oro-500 via-oro-300 to-oro-500 px-9 py-4 font-display text-xl font-semibold text-bordo-900 shadow-lg"
                >
                  {c.encontrado.boton}
                </motion.button>
              ) : (
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="papel-oscuro relative rounded-3xl px-6 py-10 sombra-polaroid">
                  <Oso className="mx-auto h-20 w-20" />
                  <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-oro-300/80">{c.encontrado.titulo}</p>
                  <p className="mt-3 font-display text-xl italic leading-snug text-crema-50">{c.encontrado.texto}</p>
                </motion.div>
              )}
              {festejo && <Explosion radio={240} cantidad={30} />}
            </div>
          </Seccion>
        )}
      </AnimatePresence>
      {festejo && <Lluvia cantidad={18} />}
    </Pagina>
  )
}

function SobrePista({
  pista,
  numero,
  final,
  estado,
  onAbrir,
}: {
  pista: Pista
  numero: number
  final: boolean
  estado: 'abierta' | 'lista' | 'bloqueada'
  onAbrir: () => void
}) {
  return (
    <motion.div layout className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {estado !== 'abierta' ? (
          <motion.button
            key="cerrado"
            exit={{ rotateX: 90, opacity: 0, transition: { duration: 0.3 } }}
            whileTap={estado === 'lista' ? { scale: 0.97 } : undefined}
            onClick={estado === 'lista' ? onAbrir : undefined}
            disabled={estado === 'bloqueada'}
            className={`relative flex h-24 w-full items-center gap-4 overflow-hidden rounded-xl px-5 text-left ${
              estado === 'lista' ? (final ? 'bg-bordo-700 sombra-polaroid' : 'bg-rosa-300 sombra-polaroid') : 'bg-crema-200/80'
            }`}
          >
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 96" preserveAspectRatio="none" aria-hidden>
              <path d="M0 0 L150 56 L300 0" fill="none" stroke={estado === 'lista' ? 'rgba(0,0,0,.12)' : 'rgba(0,0,0,.06)'} strokeWidth="1.5" />
            </svg>
            <span
              className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-full ${
                estado === 'lista' ? 'bg-[radial-gradient(circle_at_35%_30%,#b5485f,#7a2840_55%,#4a1424)] shadow-md' : 'bg-crema-300/80'
              }`}
            >
              {estado === 'lista' ? <span className="font-display text-lg font-semibold text-oro-200">{numero}</span> : <Lock className="h-4 w-4 text-tinta-suave/50" />}
            </span>
            <span className="relative">
              <span className={`block font-display text-xl ${estado === 'lista' ? (final ? 'text-crema-50' : 'text-bordo-900') : 'text-tinta-suave/60'}`}>
                {pista.titulo}
              </span>
              <span className={`text-[11px] uppercase tracking-[0.18em] ${estado === 'lista' ? (final ? 'text-oro-300' : 'text-bordo-700/70') : 'text-tinta-suave/50'}`}>
                {estado === 'lista' ? 'Tocá para abrir' : 'Primero abrí la anterior'}
              </span>
            </span>
            {estado === 'lista' && (
              <motion.span className="absolute right-5" animate={{ scale: [1, 1.25, 1] }} transition={{ repeat: Infinity, duration: 1.4 }}>
                <Corazon className={`h-4 w-4 ${final ? 'text-oro-300' : 'text-bordo-700'}`} />
              </motion.span>
            )}
          </motion.button>
        ) : (
          <motion.div
            key="abierto"
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`relative rounded-xl px-5 py-5 sombra-suave ${final ? 'papel-oscuro' : 'papel'}`}
          >
            <p className={`text-[10px] uppercase tracking-[0.22em] ${final ? 'text-oro-300' : 'text-oro-600'}`}>
              {pista.titulo}
            </p>
            <p className={`mt-1.5 font-display text-[1.3rem] leading-snug ${final ? 'italic text-crema-50' : 'text-bordo-800'}`}>{pista.texto}</p>
            {pista.ayuda && <p className={`mt-3 text-[13px] italic ${final ? 'text-crema-100/70' : 'text-tinta-suave'}`}>{pista.ayuda}</p>}
            {final && <Oso className="absolute -right-2 -top-6 h-14 w-14 rotate-12" />}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
