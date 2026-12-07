export function vibrar(patron: number | number[] = 12) {
  try {
    navigator.vibrate?.(patron)
  } catch {
    /* no soportado */
  }
}
