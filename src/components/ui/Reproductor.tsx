import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Film } from 'lucide-react'
import type { Video } from '../../content/tipos'
import { Imagen } from './Imagen'
import { pausarMusica } from '../../lib/musica'

function aEmbed(url: string): string {
  const yt = url.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/)
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&playsinline=1`
  const drive = url.match(/drive\.google\.com\/file\/d\/([^/]+)/)
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`
  return url
}

/** Reproductor de video con portada propia. Pausa la música de fondo al reproducir. */
export function Reproductor({ video, oscuro = false }: { video: Video; oscuro?: boolean }) {
  const [iniciado, setIniciado] = useState(false)
  const [falta, setFalta] = useState(!video.src && !video.embed)
  const ref = useRef<HTMLVideoElement>(null)

  const play = () => {
    pausarMusica()
    setIniciado(true)
    requestAnimationFrame(() => ref.current?.play().catch(() => {}))
  }

  const marco = `relative mx-auto aspect-[9/14] max-h-[70dvh] w-full max-w-sm overflow-hidden rounded-2xl ${
    oscuro ? 'bg-bordo-950 ring-1 ring-oro-400/30' : 'bg-bordo-900'
  } sombra-polaroid`

  if (falta) {
    return (
      <div className={`${marco} grid place-items-center`}>
        <div className="flex flex-col items-center gap-3 px-6 text-center text-crema-100/80">
          <Film className="h-8 w-8 text-oro-300" strokeWidth={1.3} />
          <p className="font-display text-lg italic">Video pendiente</p>
          <code className="rounded bg-white/10 px-2 py-1 text-[11px]">{(video.src ?? 'agregá src o embed').replace('/media/', '')}</code>
        </div>
      </div>
    )
  }

  return (
    <div className={marco}>
      {video.src ? (
        <video
          ref={ref}
          src={video.src}
          poster={video.poster}
          controls={iniciado}
          playsInline
          preload="none"
          onError={() => setFalta(true)}
          onPlay={pausarMusica}
          className="h-full w-full bg-black object-contain"
        />
      ) : iniciado && video.embed ? (
        <iframe
          src={aEmbed(video.embed)}
          className="h-full w-full"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          title={video.titulo ?? 'Video'}
        />
      ) : null}

      {!iniciado && (
        <button onClick={play} className="absolute inset-0 grid place-items-center" aria-label="Reproducir video">
          {video.poster && <Imagen src={video.poster} className="absolute inset-0 h-full w-full" etiqueta="Portada del video" />}
          <span className="absolute inset-0 bg-gradient-to-t from-bordo-950/80 via-bordo-950/10 to-transparent" />
          <motion.span
            className="relative grid h-20 w-20 place-items-center rounded-full bg-crema-50/95 text-bordo-700 shadow-2xl"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-crema-50/30" />
            <Play className="ml-1 h-8 w-8" fill="currentColor" />
          </motion.span>
          {video.titulo && (
            <span className="absolute bottom-6 left-0 right-0 px-6 text-center font-display text-2xl italic text-crema-50">
              {video.titulo}
              {video.duracion && <span className="mt-1 block font-sans text-xs not-italic tracking-widest text-oro-200">{video.duracion}</span>}
            </span>
          )}
        </button>
      )}
    </div>
  )
}
