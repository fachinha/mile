import { useEffect, useState } from 'react'
import { ahora } from '../lib/tiempo'

/** Hora actual (sincronizada con el servidor), refrescada cada `cada` ms. */
export function useAhora(cada = 1000): number {
  const [t, setT] = useState(ahora)
  useEffect(() => {
    const id = setInterval(() => setT(ahora()), cada)
    const alVolver = () => setT(ahora())
    document.addEventListener('visibilitychange', alVolver)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', alVolver)
    }
  }, [cada])
  return t
}
