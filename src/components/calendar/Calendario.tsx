import { motion } from 'framer-motion'
import { DIAS } from '../../content/calendario'
import { GENERAL } from '../../content/general'
import { estaDesbloqueado } from '../../lib/tiempo'
import { Corazon, Ornamento } from '../ui/Formas'
import { Puerta, type EstadoPuerta } from './Puerta'
import { PupiloEspia } from './Pupilo'
import { Sparkles } from 'lucide-react'

interface Props {
  ahora: number
  abiertos: number[]
  onAbrir: (n: number) => void
  onFinal: () => void
}

export function Calendario({ ahora, abiertos, onAbrir, onFinal }: Props) {
  const estados: EstadoPuerta[] = DIAS.map((d) =>
    !estaDesbloqueado(d.fecha, ahora) ? 'bloqueada' : abiertos.includes(d.numero) ? 'abierta' : 'disponible',
  )
  const cuantos = estados.filter((e) => e === 'abierta').length
  const completo = abiertos.includes(7)
  const pupiloVisible = estaDesbloqueado(DIAS[3].fecha, ahora)

  return (
    <section id="calendario" className="papel relative overflow-hidden px-5 pb-16 pt-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-bordo-900/10 to-transparent" />
      <header className="relative text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-oro-600">Del 7 al 13 de diciembre</p>
        <h2 className="mt-2 font-display text-[2.4rem] font-medium leading-[1.05] text-bordo-800">
          7 días,
          <br />
          <span className="italic">7 sorpresas</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[18rem] text-[14px] leading-relaxed text-tinta-suave">
          Miles de recuerdos y una historia que seguimos escribiendo juntos.
        </p>
        <Ornamento className="mt-4" />

        <div className="mt-5 flex items-center justify-center gap-1.5" aria-label={`${cuantos} de 7 días abiertos`}>
          {DIAS.map((d, i) => (
            <motion.span key={d.numero} initial={false} animate={{ scale: estados[i] === 'abierta' ? 1 : 0.8 }}>
              <Corazon className={`h-4 w-4 transition-colors duration-700 ${estados[i] === 'abierta' ? 'text-bordo-600' : estados[i] === 'disponible' ? 'text-oro-400' : 'text-crema-300'}`} />
            </motion.span>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] tracking-wide text-tinta-suave/80">
          {cuantos === 0 ? 'Ninguno abierto todavía' : cuantos === 7 ? 'Abriste los siete' : `${cuantos} de 7 abiertos`}
        </p>
      </header>

      <div className="relative mx-auto mt-8 grid max-w-md grid-cols-2 gap-4">
        {DIAS.map((d, i) => (
          <Puerta key={d.numero} dia={d} estado={estados[i]} ahora={ahora} indice={i} onAbrir={() => onAbrir(d.numero)} />
        ))}
      </div>

      {completo && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileTap={{ scale: 0.97 }}
          onClick={onFinal}
          className="papel-oscuro relative mx-auto mt-8 flex w-full max-w-md items-center justify-center gap-2 overflow-hidden rounded-2xl px-6 py-5 font-display text-xl italic text-oro-200 sombra-polaroid"
        >
          <Sparkles className="h-5 w-5" />
          Ver nuestro final
        </motion.button>
      )}

      {pupiloVisible && <PupiloEspia />}

      <footer className="relative mt-14 text-center">
        <Corazon className="mx-auto h-4 w-4 text-rosa-400" />
        <p className="mt-2 font-display text-base italic text-tinta-suave">{GENERAL.pie}</p>
      </footer>
    </section>
  )
}
