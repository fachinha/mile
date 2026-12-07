import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { GENERAL } from '../../content/general'
import { Oso } from '../ui/Formas'
import { vibrar } from '../../lib/vibrar'

/** Pupilo espiando desde el costado. Al tocarlo, dice algo. */
export function PupiloEspia() {
  const [i, setI] = useState(-1)
  const tocar = () => {
    vibrar(10)
    setI((v) => (v + 1) % GENERAL.pupilo.length)
  }
  return (
    <div className="pointer-events-none absolute -right-1 bottom-24 z-10">
      <AnimatePresence>
        {i >= 0 && (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-16 right-10 w-44 rounded-2xl rounded-br-sm bg-white px-3 py-2 text-[12px] leading-snug text-bordo-800 sombra-suave"
          >
            {GENERAL.pupilo[i]}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        onClick={tocar}
        className="pointer-events-auto block"
        initial={{ x: 60, rotate: -20 }}
        whileInView={{ x: 22, rotate: -18 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 60 }}
        whileTap={{ rotate: -8, x: 12 }}
        aria-label="Pupilo"
      >
        <Oso className="h-20 w-20 drop-shadow-md" />
      </motion.button>
    </div>
  )
}
