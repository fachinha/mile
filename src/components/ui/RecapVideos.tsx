import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { MapPin, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import type { VideoRecap } from '../../content/tipos'
import { listo } from '../../lib/contenido'
import { pausarMusica } from '../../lib/musica'
import { Corazon, Destello } from './Formas'
import { vibrar } from '../../lib/vibrar'

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const partes = (fecha: string) => {
  const [a, m, d] = fecha.split('-').map(Number)
  return { anio: a, mes: MESES[m - 1], dia: d }
}

/**
 * Recap de videos tipo "historias". Usa un único <video> para que, después del
 * primer toque, los siguientes se reproduzcan con sonido también en iPhone.
 */
export function RecapVideos({ videos, titulo, cierre }: { videos: VideoRecap[]; titulo: string; cierre?: string }) {
  const [estado, setEstado] = useState<'inicio' | 'viendo' | 'fin'>('inicio')
  const [i, setI] = useState(0)
  const [pausa, setPausa] = useState(false)
  const [mute, setMute] = useState(false)
  const [progreso, setProgreso] = useState(0)
  const [cargando, setCargando] = useState(true)
  const video = useRef<HTMLVideoElement>(null)
  const caja = useRef<HTMLDivElement>(null)
  const presionado = useRef<number | null>(null)

  const ir = useCallback(
    (n: number) => {
      setProgreso(0)
      if (n >= videos.length) {
        video.current?.pause()
        setEstado('fin')
        vibrar([20, 50, 20])
      } else setI(Math.max(0, n))
    },
    [videos.length],
  )

  // Cambiar de video
  useEffect(() => {
    const v = video.current
    if (!v || estado !== 'viendo') return
    setCargando(true)
    v.src = videos[i].src
    v.play().catch(() => setPausa(true))
  }, [i, estado, videos])

  // Pausa / reanudar
  useEffect(() => {
    const v = video.current
    if (!v || estado !== 'viendo') return
    if (pausa) v.pause()
    else v.play().catch(() => {})
  }, [pausa, estado])

  useEffect(() => {
    if (video.current) video.current.muted = mute
  }, [mute])

  // Pausar si sale de la pantalla o cambia de pestaña
  useEffect(() => {
    const el = caja.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && setPausa(true), { threshold: 0.4 })
    io.observe(el)
    const vis = () => document.hidden && setPausa(true)
    document.addEventListener('visibilitychange', vis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', vis)
    }
  }, [])

  const empezar = () => {
    vibrar(15)
    pausarMusica()
    caja.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    const v = video.current
    // Desbloquear el audio dentro del toque
    if (v) {
      v.src = videos[0].src
      v.muted = mute
      v.play().catch(() => {})
    }
    setI(0)
    setPausa(false)
    setEstado('viendo')
  }

  const abajo = () => {
    presionado.current = Date.now()
    setPausa(true)
  }
  const arriba = (e: React.PointerEvent<HTMLDivElement>) => {
    const largo = presionado.current !== null && Date.now() - presionado.current > 280
    presionado.current = null
    setPausa(false)
    if (largo) return
    const r = e.currentTarget.getBoundingClientRect()
    ir(e.clientX - r.left < r.width * 0.3 ? i - 1 : i + 1)
  }

  const v = videos[i]
  const p = partes(v.fecha)
  const primero = partes(videos[0].fecha)

  return (
    <div
      ref={caja}
      className="relative mx-auto aspect-[9/16] max-h-[78dvh] w-full max-w-sm select-none overflow-hidden rounded-[1.6rem] bg-black sombra-polaroid"
    >
      {/* fondo desenfocado con la portada del video (para los horizontales) */}
      {estado === 'viendo' && v.poster && (
        <div className="absolute inset-0 scale-125 bg-cover bg-center opacity-50 blur-2xl" style={{ backgroundImage: `url(${v.poster})` }} />
      )}
      <video
        ref={video}
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-contain"
        onTimeUpdate={(e) => {
          const t = e.currentTarget
          if (t.duration) setProgreso(t.currentTime / t.duration)
        }}
        onPlaying={() => setCargando(false)}
        onWaiting={() => setCargando(true)}
        onEnded={() => ir(i + 1)}
      />

      {/* PORTADA */}
      <AnimatePresence>
        {estado === 'inicio' && (
          <motion.button
            key="inicio"
            onClick={empezar}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
            className="papel-oscuro absolute inset-0 z-30 flex flex-col items-center justify-center px-8 text-center"
          >
            <div className="absolute inset-0 grid grid-cols-3 gap-1 opacity-25">
              {videos.slice(0, 9).map((x) => (
                <div key={x.src} className="bg-cover bg-center" style={{ backgroundImage: x.poster ? `url(${x.poster})` : undefined }} />
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-bordo-950/70 via-bordo-950/85 to-bordo-950" />
            <Destello className="relative h-6 w-6 animate-twinkle text-oro-300" />
            <p className="relative mt-4 text-[11px] uppercase tracking-[0.35em] text-oro-300/80">
              {primero.mes} {primero.anio} — hoy
            </p>
            <p className="texto-oro relative mt-2 animate-shimmer pb-2 font-script text-[3.2rem] leading-[1.1]">{titulo}</p>
            <p className="relative mt-1 text-sm text-crema-100/70">{videos.length} videos, con sonido</p>
            <motion.span
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="relative mt-8 grid h-16 w-16 place-items-center rounded-full bg-crema-50 text-bordo-700 shadow-2xl"
            >
              <Play className="ml-1 h-7 w-7" fill="currentColor" />
            </motion.span>
            <p className="relative mt-4 text-[11px] text-crema-100/50">Subí el volumen · tocá a la derecha para pasar</p>
          </motion.button>
        )}
      </AnimatePresence>

      {/* CONTROLES */}
      {estado === 'viendo' && (
        <div className="absolute inset-0 z-10 touch-none" onPointerDown={abajo} onPointerUp={arriba} onPointerCancel={() => setPausa(false)}>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-bordo-950/90 via-bordo-950/30 to-transparent" />

          <div className="pointer-events-none absolute inset-x-3 top-3 flex gap-[3px]">
            {videos.map((_, k) => (
              <span key={k} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
                <span className="block h-full rounded-full bg-white" style={{ width: `${k < i ? 100 : k === i ? progreso * 100 : 0}%` }} />
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute left-4 top-7 flex items-center gap-2 text-[11px] font-semibold text-white/90">
            <Corazon className="h-3.5 w-3.5 text-rosa-300" />
            {titulo}
            {pausa && <Pause className="h-3 w-3" />}
          </div>

          {cargando && !pausa && (
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <span className="h-9 w-9 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={v.src + '-txt'}
              className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-6 text-center"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {listo(v.evento) && (
                <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-oro-300/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-bordo-900 shadow-lg">
                  <Destello className="h-2.5 w-2.5" /> {v.evento}
                </p>
              )}
              <p className="font-script text-[2.3rem] leading-none text-oro-200 drop-shadow">{p.mes}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.4em] text-crema-100/80">
                {p.dia} · {p.anio}
              </p>
              {listo(v.lugar) && (
                <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] text-crema-50 backdrop-blur">
                  <MapPin className="h-3 w-3" /> {v.lugar}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {estado === 'viendo' && (
        <button
          onClick={() => setMute((m) => !m)}
          className="absolute right-3 top-6 z-20 grid h-9 w-9 place-items-center rounded-full bg-black/35 text-white backdrop-blur"
          aria-label={mute ? 'Activar sonido' : 'Silenciar'}
        >
          {mute ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      )}

      {/* FINAL */}
      <AnimatePresence>
        {estado === 'fin' && (
          <motion.div
            key="fin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="papel-oscuro absolute inset-0 z-30 flex flex-col items-center justify-center px-8 text-center"
          >
            <motion.span initial={{ scale: 0 }} animate={{ scale: [0, 1.3, 1] }} transition={{ duration: 0.8, delay: 0.2 }}>
              <Corazon className="h-12 w-12 text-rosa-300" />
            </motion.span>
            <p className="mt-5 font-display text-[1.9rem] font-light italic leading-tight text-crema-50">{cierre ?? 'Y vamos por muchos más.'}</p>
            <button
              onClick={empezar}
              className="mt-8 flex items-center gap-2 rounded-full border border-oro-300/50 px-5 py-2.5 text-xs uppercase tracking-widest text-oro-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Ver de nuevo
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
