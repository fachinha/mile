import type { SVGProps } from 'react'

/** Corazón dibujado a mano (trazo levemente irregular). */
export function Corazon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 21.2c-.3 0-.6-.1-.8-.3C6.4 17 2.6 13.6 2.6 9.1 2.6 6 5 3.6 8 3.6c1.7 0 3.1.8 4 2.1.9-1.3 2.3-2.1 4-2.1 3 0 5.4 2.4 5.4 5.5 0 4.5-3.8 7.9-8.6 11.8-.2.2-.5.3-.8.3z" />
    </svg>
  )
}

/** Destello de 4 puntas. */
export function Destello(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 0c.6 5.6 2.4 8.9 8.4 11.4.4.2.4.9 0 1.1C14.4 15.1 12.6 18.4 12 24c-.6-5.6-2.4-8.9-8.4-11.5-.4-.2-.4-.9 0-1.1C9.6 8.9 11.4 5.6 12 0z" />
    </svg>
  )
}

/** Separador ornamental dorado. */
export function Ornamento({ className = '', claro = false }: { className?: string; claro?: boolean }) {
  const c = claro ? 'text-oro-300' : 'text-oro-500'
  return (
    <div className={`flex items-center justify-center gap-3 ${c} ${className}`} aria-hidden>
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-current opacity-70" />
      <Destello className="h-2.5 w-2.5 opacity-80" />
      <Corazon className="h-3.5 w-3.5" />
      <Destello className="h-2.5 w-2.5 opacity-80" />
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-current opacity-70" />
    </div>
  )
}

/** Oso de peluche genérico (Pupilo). Ilustración propia, simple. */
export function Oso(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden {...props}>
      <g>
        <circle cx="30" cy="30" r="16" fill="#8a5a3b" />
        <circle cx="90" cy="30" r="16" fill="#8a5a3b" />
        <circle cx="30" cy="30" r="8" fill="#d7a98a" />
        <circle cx="90" cy="30" r="8" fill="#d7a98a" />
        <ellipse cx="60" cy="62" rx="40" ry="38" fill="#9c6a47" />
        <ellipse cx="60" cy="76" rx="18" ry="14" fill="#e3c0a2" />
        <ellipse cx="60" cy="70" rx="6" ry="4.5" fill="#3b2626" />
        <path d="M60 74.5v5M54 82c3 3 9 3 12 0" stroke="#3b2626" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <circle cx="45" cy="56" r="4.5" fill="#3b2626" />
        <circle cx="75" cy="56" r="4.5" fill="#3b2626" />
        <circle cx="46.4" cy="54.6" r="1.4" fill="#fff" />
        <circle cx="76.4" cy="54.6" r="1.4" fill="#fff" />
        <ellipse cx="38" cy="70" rx="5" ry="3" fill="#e79b9b" opacity=".55" />
        <ellipse cx="82" cy="70" rx="5" ry="3" fill="#e79b9b" opacity=".55" />
        <path d="M48 100l12 8 12-8-12-4z" fill="#7a2840" />
        <circle cx="60" cy="102" r="3.5" fill="#96384f" />
      </g>
    </svg>
  )
}
