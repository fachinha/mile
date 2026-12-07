import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Foto } from '../../content/tipos'
import { Polaroid } from './Polaroid'
import { Modal } from './Modal'
import { Imagen } from './Imagen'

const ROT = [-3, 2.5, -1.5, 3, -2.5, 1.5]

/** Carrusel de Polaroids; al tocar una se abre con su anécdota. */
export function Galeria({ fotos }: { fotos: Foto[] }) {
  const [activa, setActiva] = useState<number | null>(null)
  const foto = activa !== null ? fotos[activa] : null

  return (
    <>
      <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-8 pb-6 pt-5 no-scrollbar">
        {fotos.map((f, i) => (
          <motion.div
            key={f.src + i}
            className="w-[62%] max-w-60 shrink-0 snap-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.06 }}
          >
            <Polaroid foto={f} rotacion={ROT[i % ROT.length]} onClick={() => setActiva(i)} />
          </motion.div>
        ))}
      </div>
      <p className="-mt-2 text-center text-xs tracking-wide text-tinta-suave/80">Deslizá y tocá una foto para ver su historia</p>

      <Modal abierto={foto !== null} onCerrar={() => setActiva(null)}>
        {foto && (
          <div className="bg-[#fffdf8] p-3 sombra-polaroid">
            <div className="overflow-hidden bg-crema-200">
              <Imagen src={foto.src} alt={foto.alt ?? foto.pie ?? ''} className="max-h-[55dvh] w-full" loading="eager" />
            </div>
            <div className="px-2 pb-3 pt-4">
              {foto.fecha && <p className="text-[11px] uppercase tracking-[0.2em] text-oro-600">{foto.fecha}</p>}
              {foto.pie && <p className="mt-1 font-script text-3xl leading-tight text-bordo-800">{foto.pie}</p>}
              {foto.anecdota && <p className="mt-3 text-[15px] leading-relaxed text-tinta">{foto.anecdota}</p>}
            </div>
            {activa !== null && fotos.length > 1 && (
              <div className="flex items-center justify-between border-t border-crema-300 px-2 pt-3 text-sm text-bordo-700">
                <button onClick={() => setActiva((activa - 1 + fotos.length) % fotos.length)} className="px-2 py-1">← Anterior</button>
                <span className="text-xs text-tinta-suave">{activa + 1} / {fotos.length}</span>
                <button onClick={() => setActiva((activa + 1) % fotos.length)} className="px-2 py-1">Siguiente →</button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </>
  )
}
