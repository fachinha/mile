import { ExternalLink, Music2 } from 'lucide-react'
import type { Cancion as TCancion } from '../../content/tipos'

/** Tarjetita "canción del día" con un vinilo girando. */
export function Cancion({ cancion }: { cancion?: TCancion }) {
  if (!cancion) return null
  const Comp = cancion.url ? 'a' : 'div'
  return (
    <Comp
      {...(cancion.url ? { href: cancion.url, target: '_blank', rel: 'noreferrer' } : {})}
      className="mx-auto flex max-w-sm items-center gap-4 rounded-2xl bg-white/60 p-3 pr-4 borde-oro sombra-suave"
    >
      <span className="relative grid h-14 w-14 shrink-0 animate-[spin_6s_linear_infinite] place-items-center rounded-full bg-[radial-gradient(circle,#2a1a1a_0_30%,#140c0c_31%_100%)]">
        <span className="absolute inset-1.5 rounded-full border border-white/10" />
        <span className="absolute inset-3 rounded-full border border-white/5" />
        <span className="h-4 w-4 rounded-full bg-rosa-400" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-oro-600">
          <Music2 className="h-3 w-3" /> Canción del día
        </span>
        <span className="mt-0.5 block truncate font-display text-lg leading-tight text-bordo-800">{cancion.titulo}</span>
        <span className="block truncate text-xs text-tinta-suave">{cancion.artista}</span>
      </span>
      {cancion.url && <ExternalLink className="h-4 w-4 text-bordo-600/60" />}
    </Comp>
  )
}
