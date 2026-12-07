import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { Check, Lock } from 'lucide-react'
import { useState } from 'react'
import type { DiaMeta } from '../../content/tipos'
import { fechaLarga, diasHasta } from '../../lib/tiempo'
import { Corazon, Destello } from '../ui/Formas'
import { GENERAL } from '../../content/general'
import { vibrar } from '../../lib/vibrar'

export type EstadoPuerta = 'bloqueada' | 'disponible' | 'abierta'

interface Props {
  dia: DiaMeta
  estado: EstadoPuerta
  ahora: number
  indice: number
  onAbrir: () => void
}

let msgIdx = 0

export function Puerta({ dia, estado, ahora, indice, onAbrir }: Props) {
  const controls = useAnimationControls()
  const [aviso, setAviso] = useState<string | null>(null)
  const grande = dia.numero === 7

  const tocar = () => {
    if (estado === 'bloqueada') {
      vibrar([30, 40, 30])
      controls.start({ x: [0, -7, 7, -5, 5, -2, 0], rotate: [0, -1.5, 1.5, -1, 1, 0, 0], transition: { duration: 0.5 } })
      setAviso(GENERAL.bloqueados[msgIdx++ % GENERAL.bloqueados.length])
      setTimeout(() => setAviso(null), 2400)
      return
    }
    vibrar(18)
    onAbrir()
  }

  const faltan = diasHasta(dia.fecha, ahora)
  const cuando = faltan === 1 ? 'Se abre mañana' : `Se abre el ${fechaLarga(dia.fecha).split(' ').slice(0, 2).join(' ')}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: (indice % 2) * 0.08 + 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={grande ? 'col-span-2' : ''}
    >
      <motion.button
        animate={controls}
        whileTap={{ scale: 0.96 }}
        onClick={tocar}
        className={`group relative block w-full overflow-hidden rounded-[1.4rem] text-left transition-shadow ${
          grande ? 'aspect-[2/1.15]' : 'aspect-[3/4]'
        } ${estado === 'bloqueada' ? 'sombra-suave' : 'sombra-polaroid'}`}
        aria-label={estado === 'bloqueada' ? `Día ${dia.numero}, bloqueado` : `Abrir día ${dia.numero}: ${dia.titulo}`}
      >
        {estado === 'bloqueada' && <CaraBloqueada dia={dia} cuando={cuando} grande={grande} />}
        {estado === 'disponible' && <CaraDisponible dia={dia} grande={grande} etiqueta={faltan === 0 ? '¡Se abre hoy!' : 'Te espera'} />}
        {estado === 'abierta' && <CaraAbierta dia={dia} grande={grande} />}
      </motion.button>

      <AnimatePresence>
        {aviso && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 px-1 text-center text-[12px] italic leading-snug text-bordo-600"
          >
            {aviso}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function Numero({ n, className = '' }: { n: number; className?: string }) {
  return <span className={`font-display font-light leading-none tabular-nums ${className}`}>{n}</span>
}

function CaraBloqueada({ dia, cuando, grande }: { dia: DiaMeta; cuando: string; grande: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-crema-200 to-crema-300/80 p-4">
      <div className="absolute inset-2 rounded-[1.05rem] border border-dashed border-bordo-700/15" />
      <div className="relative flex items-start justify-between">
        <span className="text-[10px] uppercase tracking-[0.22em] text-tinta-suave/70">Día</span>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-white/50">
          <Lock className="h-3.5 w-3.5 text-bordo-700/50" />
        </span>
      </div>
      <Numero n={dia.numero} className={`relative text-bordo-800/25 ${grande ? 'text-7xl' : 'text-[4.5rem]'}`} />
      <div className="relative">
        <p className="font-display text-[15px] italic leading-tight text-bordo-800/60">{dia.adelanto}</p>
        <p className="mt-1.5 text-[10px] uppercase tracking-[0.1em] text-tinta-suave/70">{cuando}</p>
      </div>
    </div>
  )
}

function CaraDisponible({ dia, grande, etiqueta }: { dia: DiaMeta; grande: boolean; etiqueta: string }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-bordo-600 via-bordo-700 to-bordo-900">
      <div className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_30%_20%,rgba(255,220,200,.35),transparent_50%)]" />
      {/* cinta de regalo */}
      <div className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-gradient-to-r from-oro-600 via-oro-300 to-oro-600 opacity-90" />
      <div className="absolute inset-x-0 top-[42%] h-5 bg-gradient-to-b from-oro-600 via-oro-300 to-oro-600 opacity-90" />
      {/* moño */}
      <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-[35%]">
        <motion.div animate={{ rotate: [0, -4, 4, 0] }} transition={{ repeat: Infinity, duration: 3, repeatDelay: 1 }} className="relative h-12 w-20">
          <span className="absolute left-0 top-1 h-9 w-10 rounded-[50%_40%_40%_50%] border-[5px] border-oro-300 bg-oro-400/20 [transform:rotate(-20deg)]" />
          <span className="absolute right-0 top-1 h-9 w-10 rounded-[40%_50%_50%_40%] border-[5px] border-oro-300 bg-oro-400/20 [transform:rotate(20deg)]" />
          <span className="absolute left-1/2 top-3.5 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full bg-gradient-to-br from-oro-300 to-oro-600 font-display text-base font-semibold text-bordo-900 shadow">
            {dia.numero}
          </span>
        </motion.div>
      </div>
      <motion.div
        className="absolute inset-0 rounded-[1.4rem] ring-2 ring-oro-300/70"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 2 }}
      />
      <Destello className="absolute right-4 top-4 h-3 w-3 animate-twinkle text-oro-200" />
      <Destello className="absolute bottom-16 left-4 h-2 w-2 animate-twinkle text-oro-200 [animation-delay:1s]" />
      <div className={`absolute inset-x-0 bottom-0 p-4 text-center ${grande ? 'pb-5' : ''}`}>
        <span className="inline-block rounded-full bg-crema-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-bordo-700 shadow">
          {etiqueta}
        </span>
      </div>
    </div>
  )
}

function CaraAbierta({ dia, grande }: { dia: DiaMeta; grande: boolean }) {
  return (
    <div className="papel absolute inset-0 flex flex-col justify-between p-4">
      <div className="absolute inset-2 rounded-[1.05rem] border border-oro-400/40" />
      <div className="relative flex items-start justify-between">
        <span className="text-[10px] uppercase tracking-[0.22em] text-oro-600">Día {dia.numero}</span>
        <span className="grid h-6 w-6 place-items-center rounded-full bg-bordo-700 text-crema-50">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
      </div>
      <div className="relative">
        <Corazon className="mb-2 h-4 w-4 text-rosa-400" />
        <p className={`font-display font-medium leading-[1.05] text-bordo-800 ${grande ? 'text-[1.9rem]' : 'text-[1.35rem]'}`}>{dia.titulo}</p>
        {grande && <p className="mt-1.5 text-[13px] text-tinta-suave">{dia.bajada}</p>}
        <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-bordo-600/70 group-hover:text-bordo-700">Volver a abrir →</p>
      </div>
    </div>
  )
}
