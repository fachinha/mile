import { motion } from 'framer-motion'
import type { Foto } from '../../content/tipos'
import { Imagen } from './Imagen'

interface Props {
  foto: Foto
  rotacion?: number
  cinta?: boolean
  className?: string
  onClick?: () => void
  aspecto?: string
  loading?: 'lazy' | 'eager'
}

export function Polaroid({ foto, rotacion = 0, cinta = true, className = '', onClick, aspecto = 'aspect-[4/5]', loading }: Props) {
  const Comp = onClick ? motion.button : motion.div
  return (
    <Comp
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      style={{ rotate: rotacion }}
      whileTap={onClick ? { scale: 0.97, rotate: 0 } : undefined}
      whileHover={onClick ? { rotate: 0, y: -4 } : undefined}
      className={`relative block bg-[#fffdf8] p-2.5 pb-0 text-left sombra-polaroid ${className}`}
    >
      {cinta && <span className="cinta absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 rotate-[-4deg]" aria-hidden />}
      <div className={`relative overflow-hidden bg-crema-200 ${aspecto}`}>
        <Imagen src={foto.src} alt={foto.alt ?? foto.pie ?? ''} className="h-full w-full" loading={loading} />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_30px_rgba(60,20,20,.18)]" />
      </div>
      <p className="flex min-h-12 items-center justify-center px-1 py-2 text-center font-script text-xl leading-none text-bordo-800">
        {foto.pie}
      </p>
    </Comp>
  )
}
