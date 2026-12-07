import { useState } from 'react'
import { Camera } from 'lucide-react'

interface Props {
  src: string
  alt?: string
  className?: string
  /** Texto chico en el placeholder (si la foto todavía no existe). */
  etiqueta?: string
  loading?: 'lazy' | 'eager'
}

/**
 * Imagen con placeholder elegante: si el archivo todavía no está en /public/media,
 * muestra qué archivo hay que agregar en lugar de una imagen rota.
 */
export function Imagen({ src, alt = '', className = '', etiqueta, loading = 'lazy' }: Props) {
  const [error, setError] = useState(!src)
  const [cargada, setCargada] = useState(false)

  if (error) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-rosa-200 via-crema-200 to-rosa-300 p-3 text-center ${className}`}
        role="img"
        aria-label={alt || 'Foto pendiente'}
      >
        <div className="absolute inset-0 opacity-30 [background:repeating-linear-gradient(45deg,transparent_0_10px,rgba(255,255,255,.5)_10px_11px)]" />
        <Camera className="relative h-6 w-6 text-bordo-600/60" strokeWidth={1.4} />
        <span className="relative font-display text-sm italic leading-tight text-bordo-700/80">{etiqueta ?? 'Foto pendiente'}</span>
        <code className="relative max-w-full truncate rounded bg-white/50 px-1.5 py-0.5 text-[10px] text-bordo-700/70">
          {src.replace('/media/', '') || 'sin archivo'}
        </code>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setError(true)}
      onLoad={() => setCargada(true)}
      className={`object-cover transition-opacity duration-700 ${cargada ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  )
}
