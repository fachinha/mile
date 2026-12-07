import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Ornamento } from './Formas'

interface Props {
  titulo?: string
  sobre?: string
  children: ReactNode
  className?: string
  oscuro?: boolean
}

/** Bloque de contenido con título y aparición suave al hacer scroll. */
export function Seccion({ titulo, sobre, children, className = '', oscuro = false }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`py-10 ${className}`}
    >
      {titulo && (
        <header className="mb-6 text-center">
          {sobre && <p className={`text-[11px] uppercase tracking-[0.28em] ${oscuro ? 'text-oro-300/80' : 'text-oro-600'}`}>{sobre}</p>}
          <h2 className={`mt-1 font-display text-[2rem] font-medium leading-tight ${oscuro ? 'text-crema-50' : 'text-bordo-800'}`}>{titulo}</h2>
          <Ornamento className="mt-3" claro={oscuro} />
        </header>
      )}
      {children}
    </motion.section>
  )
}
