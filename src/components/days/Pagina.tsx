import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import type { DiaMeta } from '../../content/tipos'
import { fechaLarga } from '../../lib/tiempo'
import { Ornamento } from '../ui/Formas'
import { Estrellas } from '../ui/Estrellas'
import { listo } from '../../lib/contenido'

interface Props {
  dia: DiaMeta
  intro?: string
  onVolver: () => void
  children: ReactNode
  oscuro?: boolean
}

/** Estructura común de cada día: barra para volver, encabezado y contenido. */
export function Pagina({ dia, intro, onVolver, children, oscuro = false }: Props) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  return (
    <motion.main
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative min-h-[100dvh] ${oscuro ? 'papel-oscuro text-crema-100' : 'papel'}`}
    >
      <nav
        className={`sticky top-0 z-40 flex items-center gap-3 px-4 pb-3 pr-16 backdrop-blur-md ${
          oscuro ? 'bg-bordo-950/60' : 'bg-crema-100/75'
        }`}
        style={{ paddingTop: 'max(0.9rem, env(safe-area-inset-top))' }}
      >
        <button
          onClick={onVolver}
          className={`flex items-center gap-2 rounded-full py-2 pl-2.5 pr-4 text-sm font-semibold ${
            oscuro ? 'bg-white/10 text-oro-200' : 'bg-white/70 text-bordo-700 sombra-suave'
          }`}
        >
          <ArrowLeft className="h-4 w-4" />
          Calendario
        </button>
        <span className={`ml-auto text-[11px] uppercase tracking-[0.2em] ${oscuro ? 'text-oro-300/70' : 'text-oro-600'}`}>Día {dia.numero}</span>
      </nav>

      <header className={`relative overflow-hidden px-6 pb-6 pt-8 text-center ${oscuro ? '' : ''}`}>
        {oscuro && <Estrellas cantidad={30} />}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={`relative text-[11px] uppercase tracking-[0.3em] ${oscuro ? 'text-oro-300/80' : 'text-oro-600'}`}
        >
          {fechaLarga(dia.fecha)}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.4, duration: 0.9 }}
          className={`relative mt-2 font-display text-[2.7rem] font-light leading-[1.02] ${oscuro ? 'text-crema-50' : 'text-bordo-800'}`}
        >
          {dia.titulo}
        </motion.h1>
        <Ornamento className="relative mt-4" claro={oscuro} />
        {listo(intro) && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className={`relative mx-auto mt-4 max-w-sm text-[15px] leading-relaxed ${oscuro ? 'text-crema-100/80' : 'text-tinta-suave'}`}
          >
            {intro}
          </motion.p>
        )}
      </header>

      <div className="relative mx-auto max-w-md px-5">{children}</div>

      <footer className="pb-safe relative px-5 pt-6 text-center">
        <button
          onClick={onVolver}
          className={`mx-auto mb-6 flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold ${
            oscuro ? 'border border-oro-300/40 text-oro-200' : 'bg-bordo-700 text-crema-50 sombra-suave'
          }`}
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al calendario
        </button>
      </footer>
    </motion.main>
  )
}
