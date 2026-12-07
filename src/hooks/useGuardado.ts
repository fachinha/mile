import { useCallback, useState } from 'react'
import { guardar, leer } from '../lib/almacen'

/** useState que se recuerda entre visitas (en este celular). */
export function useGuardado<T>(clave: string, inicial: T) {
  const [valor, setValor] = useState<T>(() => leer(clave, inicial))
  const set = useCallback(
    (v: T | ((prev: T) => T)) => {
      setValor((prev) => {
        const nuevo = typeof v === 'function' ? (v as (p: T) => T)(prev) : v
        guardar(clave, nuevo)
        return nuevo
      })
    },
    [clave],
  )
  return [valor, set] as const
}
