import { AnimatePresence, motion } from 'framer-motion'
import { Music, VolumeX } from 'lucide-react'
import { useEffect, useState } from 'react'
import { alternarMusica, suscribirMusica, type EstadoMusica } from '../../lib/musica'
import { GENERAL } from '../../content/general'

export function BotonMusica() {
  const [estado, setEstado] = useState<EstadoMusica>('apagada')
  const [cartel, setCartel] = useState<string | null>(null)
  useEffect(() => suscribirMusica(setEstado), [])

  useEffect(() => {
    if (estado === 'apagada') return
    setCartel(estado === 'sonando' ? `${GENERAL.musica.titulo} · ${GENERAL.musica.artista}` : 'Falta agregar la canción (media/audio)')
    const t = setTimeout(() => setCartel(null), 3200)
    return () => clearTimeout(t)
  }, [estado])

  const sonando = estado === 'sonando'
  return (
    <div className="fixed right-4 z-[70]" style={{ top: 'max(1rem, env(safe-area-inset-top))' }}>
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={alternarMusica}
        aria-label={sonando ? 'Silenciar música' : 'Activar música'}
        className="relative grid h-11 w-11 place-items-center rounded-full border border-oro-300/40 bg-bordo-900/70 text-oro-200 shadow-lg backdrop-blur-md"
      >
        {sonando ? (
          <span className="flex h-4 items-end gap-[3px]">
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="w-[3px] rounded-full bg-oro-300"
                animate={{ height: ['30%', '100%', '45%', '80%', '30%'] }}
                transition={{ repeat: Infinity, duration: 1.1, delay: i * 0.15 }}
              />
            ))}
          </span>
        ) : estado === 'no-disponible' ? (
          <VolumeX className="h-5 w-5 opacity-70" />
        ) : (
          <Music className="h-5 w-5" />
        )}
      </motion.button>
      <AnimatePresence>
        {cartel && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="absolute right-14 top-1/2 w-max max-w-[60vw] -translate-y-1/2 truncate rounded-full bg-bordo-900/85 px-3 py-1.5 text-[11px] text-crema-100 backdrop-blur"
          >
            {cartel}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
