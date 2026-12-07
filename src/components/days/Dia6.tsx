import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { ListTodo, MapPin, Sparkles, Ticket } from 'lucide-react'
import c from '../../content/dias/dia6'
import { Pagina } from './Pagina'
import type { PropsDia } from './tipos'
import { Seccion } from '../ui/Seccion'
import { Corazon, Destello } from '../ui/Formas'
import { Explosion } from '../ui/Particulas'
import { useGuardado } from '../../hooks/useGuardado'
import { vibrar } from '../../lib/vibrar'
import { claveDiaArgentina } from '../../lib/tiempo'
import type { GrupoSuenos } from '../../content/tipos'

const ICONOS = { lugares: MapPin, experiencias: Sparkles, pendientes: ListTodo }

export default function Dia6({ dia, onVolver }: PropsDia) {
  const [cumplidos, setCumplidos] = useGuardado<Record<string, string>>('dia6:cumplidos', {})

  const alternar = (id: string) => {
    setCumplidos((prev) => {
      const n = { ...prev }
      if (n[id]) delete n[id]
      else {
        n[id] = claveDiaArgentina()
        vibrar([10, 30, 20])
      }
      return n
    })
  }

  return (
    <Pagina dia={dia} intro={c.intro} onVolver={onVolver}>
      {(c.grupos as GrupoSuenos[]).map((g) => (
        <Grupo key={g.titulo} grupo={g} cumplidos={cumplidos} onAlternar={alternar} />
      ))}
      <Seccion titulo="Un regalo para canjear" sobre="Vale">
        <Vale />
      </Seccion>
    </Pagina>
  )
}

function Grupo({ grupo, cumplidos, onAlternar }: { grupo: GrupoSuenos; cumplidos: Record<string, string>; onAlternar: (id: string) => void }) {
  const Icono = ICONOS[grupo.icono]
  const hechos = grupo.items.filter((i) => cumplidos[i.id]).length
  return (
    <Seccion className="py-6">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="flex items-center gap-2 font-display text-[1.45rem] leading-tight text-bordo-800">
          <Icono className="h-5 w-5 shrink-0 text-oro-500" strokeWidth={1.6} />
          {grupo.titulo}
        </h2>
        <span className="shrink-0 pb-1 pl-2 text-[11px] text-tinta-suave">
          {hechos}/{grupo.items.length}
        </span>
      </div>
      <ul className="space-y-2.5">
        {grupo.items.map((it) => {
          const hecho = !!cumplidos[it.id]
          return (
            <li key={it.id}>
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => onAlternar(it.id)}
                className={`relative flex w-full items-center gap-3.5 overflow-hidden rounded-2xl px-4 py-3.5 text-left transition-colors duration-500 ${
                  hecho ? 'bg-bordo-700 text-crema-50' : 'bg-white/70 text-tinta borde-oro'
                }`}
              >
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition-colors ${hecho ? 'border-oro-300 bg-oro-400' : 'border-oro-400/60'}`}>
                  <AnimatePresence>
                    {hecho && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Corazon className="h-3.5 w-3.5 text-bordo-800" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[15px] font-semibold ${hecho ? 'line-through decoration-oro-300/70' : ''}`}>{it.texto}</span>
                  {it.detalle && <span className={`block text-[13px] ${hecho ? 'text-crema-100/70' : 'text-tinta-suave'}`}>{it.detalle}</span>}
                </span>
                <AnimatePresence>
                  {hecho && (
                    <motion.span
                      initial={{ scale: 2.4, opacity: 0, rotate: -30 }}
                      animate={{ scale: 1, opacity: 1, rotate: -12 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                      className="shrink-0 rounded border-2 border-oro-300 px-1.5 py-0.5 text-center text-[9px] font-black uppercase leading-tight tracking-wider text-oro-200"
                    >
                      Sueño
                      <br />
                      cumplido
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </li>
          )
        })}
      </ul>
    </Seccion>
  )
}

function Vale() {
  const [vuelta, setVuelta] = useGuardado('dia6:vale', false)
  const [chispa, setChispa] = useState(0)
  return (
    <div className="relative [perspective:1200px]">
      <motion.button
        onClick={() => {
          vibrar(15)
          if (!vuelta) setChispa((v) => v + 1)
          setVuelta(!vuelta)
        }}
        animate={{ rotateY: vuelta ? 180 : 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative block aspect-[1.7/1] w-full [transform-style:preserve-3d]"
        aria-label="Dar vuelta el vale"
      >
        {/* frente */}
        <div className="papel-oscuro absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl text-center sombra-polaroid [backface-visibility:hidden]">
          <div className="absolute inset-2.5 rounded-xl border border-dashed border-oro-300/50" />
          <span className="absolute -left-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-crema-100" />
          <span className="absolute -right-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-crema-100" />
          <Ticket className="h-7 w-7 text-oro-300" strokeWidth={1.3} />
          <p className="mt-2 px-8 font-display text-[1.75rem] leading-tight text-oro-200">{c.vale.titulo}</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-crema-100/50">Tocá para darlo vuelta</p>
        </div>
        {/* dorso */}
        <div className="papel absolute inset-0 flex flex-col justify-between rounded-2xl p-6 text-left sombra-polaroid [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="flex items-start justify-between">
            <p className="font-display text-xl leading-tight text-bordo-800">{c.vale.titulo}</p>
            <span className="text-[10px] font-bold tracking-widest text-oro-600">{c.vale.numero}</span>
          </div>
          <p className="font-display text-[1.05rem] italic leading-snug text-tinta">{c.vale.detalle}</p>
          <div className="flex items-end justify-between gap-3 border-t border-dashed border-oro-400/50 pt-2">
            <p className="text-[11px] leading-snug text-tinta-suave">{c.vale.condiciones}</p>
            <Destello className="h-5 w-5 shrink-0 text-oro-500" />
          </div>
        </div>
      </motion.button>
      {chispa > 0 && vuelta && <Explosion key={chispa} radio={200} cantidad={16} />}
    </div>
  )
}
