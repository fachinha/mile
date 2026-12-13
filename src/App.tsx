import { AnimatePresence, motion } from 'framer-motion'
import { Suspense, lazy, useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { DIAS } from './content/calendario'
import { Portada } from './components/home/Portada'
import { BotonMusica } from './components/home/BotonMusica'
import { Calendario } from './components/calendar/Calendario'
import { Apertura } from './components/calendar/Apertura'
import { Final } from './components/final/Final'
import { Corazon } from './components/ui/Formas'
import type { PropsDia } from './components/days/tipos'
import { useGuardado } from './hooks/useGuardado'
import { useAhora } from './hooks/useAhora'
import { ahora, estaDesbloqueado, modoSimulado, sincronizarHora } from './lib/tiempo'
import { listo as textoListo } from './lib/contenido'
import { GENERAL } from './content/general'

/**
 * Cada día se carga por separado (code splitting): el contenido de un día
 * recién se descarga cuando ese día está desbloqueado y ella lo abre.
 */
type CompDia = ComponentType<PropsDia & { onFinal?: () => void }>
const CARGADORES: Record<number, () => Promise<{ default: CompDia }>> = {
  1: () => import('./components/days/Dia1'),
  2: () => import('./components/days/Dia2'),
  3: () => import('./components/days/DiaSushi'),
  4: () => import('./components/days/DiaCaja'),
  5: () => import('./components/days/Dia4'), // misión de Pupilo
  6: () => import('./components/days/DiaTelo'),
  7: () => import('./components/days/Dia7'),
}
const COMPONENTES = Object.fromEntries(Object.entries(CARGADORES).map(([k, f]) => [k, lazy(f)])) as Record<string, CompDia>

type Vista = { tipo: 'inicio' } | { tipo: 'dia'; n: number }

function puedeAbrir(n: number) {
  const d = DIAS[n - 1]
  return !!d && estaDesbloqueado(d.fecha, ahora())
}

export default function App() {
  const [listo, setListo] = useState(false)
  const [vista, setVista] = useState<Vista>({ tipo: 'inicio' })
  const [apertura, setApertura] = useState<{ n: number; rapida: boolean } | null>(null)
  const [final, setFinal] = useState(false)
  const [abiertos, setAbiertos] = useGuardado<number[]>('abiertos', [])
  const aperturaRef = useRef<number | null>(null)
  const volviendo = useRef(false)
  const t = useAhora(20_000)

  // 1) Sincronizar la hora con el servidor antes de mostrar el calendario.
  useEffect(() => {
    sincronizarHora().finally(() => {
      // Si recarga estando dentro de un día, volver a ese día.
      const m = window.location.hash.match(/^#dia-(\d)$/)
      if (m && puedeAbrir(+m[1])) setVista({ tipo: 'dia', n: +m[1] })
      else if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search)
      setListo(true)
    })
  }, [])

  // 2) Botón "atrás" del celular: volver al calendario.
  useEffect(() => {
    const alVolver = () => {
      setFinal(false)
      setVista((v) => {
        if (v.tipo === 'dia') volviendo.current = true
        return { tipo: 'inicio' }
      })
    }
    window.addEventListener('popstate', alVolver)
    return () => window.removeEventListener('popstate', alVolver)
  }, [])

  // 3) Al volver al inicio, ubicar el calendario.
  useEffect(() => {
    if (vista.tipo === 'inicio' && volviendo.current) {
      volviendo.current = false
      requestAnimationFrame(() => document.getElementById('calendario')?.scrollIntoView({ behavior: 'instant' as ScrollBehavior }))
    }
  }, [vista])

  // 4) Seguridad: si por algún motivo se muestra un día bloqueado, se vuelve al inicio.
  useEffect(() => {
    if (vista.tipo === 'dia' && !puedeAbrir(vista.n)) setVista({ tipo: 'inicio' })
  }, [vista, t])

  const abrirDia = (n: number) => {
    if (!puedeAbrir(n)) return
    CARGADORES[n]() // precarga durante la animación
    aperturaRef.current = n
    setApertura({ n, rapida: abiertos.includes(n) })
  }

  const finApertura = useCallback(() => {
    const n = aperturaRef.current
    if (n === null) return
    aperturaRef.current = null
    setApertura(null)
    setAbiertos((prev) => (prev.includes(n) ? prev : [...prev, n]))
    setVista({ tipo: 'dia', n })
    history.pushState({ dia: n }, '', `#dia-${n}`)
  }, [setAbiertos])

  const volver = () => {
    if (history.state?.dia) history.back()
    else {
      volviendo.current = true
      history.replaceState(null, '', window.location.pathname + window.location.search)
      setVista({ tipo: 'inicio' })
    }
  }

  const irAlCalendario = () => document.getElementById('calendario')?.scrollIntoView({ behavior: 'smooth' })

  if (!listo) return <Cargando />

  const Dia = vista.tipo === 'dia' ? COMPONENTES[vista.n] : null

  return (
    <>
      {textoListo(GENERAL.musica.titulo) && <BotonMusica />}
      {modoSimulado() && (
        <div className="fixed bottom-2 left-2 z-[99] rounded bg-black/70 px-2 py-1 font-mono text-[10px] text-white">
          DEV · fecha simulada
        </div>
      )}

      <AnimatePresence mode="wait">
        {vista.tipo === 'inicio' ? (
          <motion.div key="inicio" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <Portada onComenzar={irAlCalendario} />
            <Calendario ahora={t} abiertos={abiertos} onAbrir={abrirDia} onFinal={() => setFinal(true)} />
          </motion.div>
        ) : (
          Dia && (
            <Suspense key={`dia-${vista.n}`} fallback={<Cargando />}>
              <Dia dia={DIAS[vista.n - 1]} onVolver={volver} onFinal={() => setFinal(true)} />
            </Suspense>
          )
        )}
      </AnimatePresence>

      <AnimatePresence>{apertura && <Apertura key={apertura.n} dia={DIAS[apertura.n - 1]} rapida={apertura.rapida} onFin={finApertura} />}</AnimatePresence>
      <AnimatePresence>{final && <Final onCerrar={() => setFinal(false)} />}</AnimatePresence>
    </>
  )
}

function Cargando() {
  return (
    <div className="papel-oscuro fixed inset-0 grid place-items-center">
      <motion.div animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }} transition={{ repeat: Infinity, duration: 1.4 }}>
        <Corazon className="h-10 w-10 text-oro-300" />
      </motion.div>
    </div>
  )
}
