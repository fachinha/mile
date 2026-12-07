/**
 * Un texto que empieza con ✎ es un borrador: no se muestra en la página.
 * Así se puede publicar con partes sin completar.
 */
export const listo = (s?: string | null): s is string => !!s && !s.trim().startsWith('✎')
