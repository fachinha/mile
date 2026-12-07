import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { MapPin, Pause, Play, RotateCcw } from 'lucide-react'
import type { FotoRecap } from '../../content/tipos'
import { listo } from '../../lib/contenido'
import { Corazon, Destello } from './Formas'
import { vibrar } from '../../lib/vibrar'

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const DURACION = 3600

function partes(fecha: string) {
  const [a, m, d] = fecha.split('-').map(Number)
  return { anio: a, mes: MESES[m - 1], dia: d }
}

/**
 * Recap tipo "historias": las fotos avanzan solas con su fecha.
 * Tocar a la derecha/izquierda para avanzar/retroceder, mantener apretado para pausar.
 */
const INTRO = '__intro__'

export function Recap({ fotos, titulo, intro }: { fotos: FotoRecap[]; titulo: string; intro?: string }) {
  // La primera historia puede ser un mensaje de texto
  const conIntro = listo(intro)
  const slides: FotoRecap[] = conIntro ? [{ src: INTRO, fecha: fotos[0].fecha }, ...fotos] : fotos
  const durIntro = conIntro ? Math.max(9000, intro!.split(/\s+/).length * 300) : DURACION
  const [estado, setEstado] = useState<'inicio' | 'viendo' | 'fin'>('inicio')
  const [i, setI] = useState(0)
  const [pausa, setPausa] = useState(false)
  const [progreso, setProgreso] = useState(0)
  const raf = useRef<number>(0)
  const acumulado = useRef(0)
  const ultimo = useRef(0)
  const presionado = useRef<number | null>(null)

  const ir = useCallback(
    (n: number) => {
      acumulado.current = 0
      setProgreso(0)
      if (n >= slides.length) {
        setEstado('fin')
        vibrar([20, 50, 20])
      } else setI(Math.max(0, n))
    },
    [slides.length],
  )

  // Precargar la siguiente foto
  useEffect(() => {
    const sig = slides[i + 1]
    if (sig && sig.src !== INTRO) {
      const img = new Image()
      img.src = sig.src
    }
  }, [i, slides])

  // Reloj de avance
  useEffect(() => {
    if (estado !== 'viendo' || pausa) return
    ultimo.current = performance.now()
    const tick = (t: number) => {
      acumulado.current += t - ultimo.current
      ultimo.current = t
      const p = Math.min(1, acumulado.current / (slides[i]?.src === INTRO ? durIntro : DURACION))
      setProgreso(p)
      if (p >= 1) ir(i + 1)
      else raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [estado, pausa, i, ir, slides, durIntro])

  // Pausar si sale de la pantalla o cambia de pestaña
  const caja = useRef<HTMLDivElement>(null)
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
    caja.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setI(0)
    acumulado.current = 0
    setProgreso(0)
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
    const x = e.clientX - r.left
    ir(x < r.width * 0.3 ? i - 1 : i + 1)
  }

  const f = slides[i]
  const esIntro = f.src === INTRO
  const p = partes(f.fecha)
  const primero = partes(fotos[0].fecha)

  return (
    <div
      ref={caja}
      className="relative mx-auto aspect-[9/16] max-h-[78dvh] w-full max-w-sm select-none overflow-hidden rounded-[1.6rem] bg-bordo-950 sombra-polaroid"
    >
      {/* PORTADA DEL RECAP */}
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
              {fotos.slice(0, 9).map((x) => (
                <div key={x.src} className="bg-cover bg-center" style={{ backgroundImage: `url(${x.src})` }} />
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-bordo-950/70 via-bordo-950/85 to-bordo-950" />
            <Destello className="relative h-6 w-6 animate-twinkle text-oro-300" />
            <p className="relative mt-4 text-[11px] uppercase tracking-[0.35em] text-oro-300/80">
              {primero.mes} {primero.anio} — hoy
            </p>
            <p className="texto-oro relative mt-2 animate-shimmer pb-2 font-script text-[3.4rem] leading-[1.1]">{titulo}</p>
            <p className="relative mt-1 text-sm text-crema-100/70">{fotos.length} momentos, uno detrás del otro</p>
            <motion.span
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="relative mt-8 grid h-16 w-16 place-items-center rounded-full bg-crema-50 text-bordo-700 shadow-2xl"
            >
              <Play className="ml-1 h-7 w-7" fill="currentColor" />
            </motion.span>
            <p className="relative mt-4 text-[11px] text-crema-100/50">Tocá a la derecha para avanzar · mantené para pausar</p>
          </motion.button>
        )}
      </AnimatePresence>

      {/* HISTORIAS */}
      {estado !== 'inicio' && (
        <div className="absolute inset-0 touch-none" onPointerDown={abajo} onPointerUp={arriba} onPointerCancel={() => setPausa(false)}>
          <AnimatePresence initial={false}>
            <motion.div
              key={f.src}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              {esIntro ? (
                <MensajeIntro texto={intro!} />
              ) : (
                <>
                  {/* fondo desenfocado (para fotos horizontales) */}
                  <div className="absolute inset-0 scale-125 bg-cover bg-center opacity-60 blur-2xl" style={{ backgroundImage: `url(${f.src})` }} />
                  <motion.img
                    src={f.src}
                    alt=""
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-contain"
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: DURACION / 1000 + 1, ease: 'linear' }}
                  />
                </>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/55 to-transparent" />
          {!esIntro && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bordo-950/90 via-bordo-950/40 to-transparent" />}

          {/* barras de progreso */}
          <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex gap-[3px]">
            {slides.map((_, k) => (
              <span key={k} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
                <span
                  className="block h-full rounded-full bg-white"
                  style={{ width: `${k < i || estado === 'fin' ? 100 : k === i ? progreso * 100 : 0}%` }}
                />
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute left-4 top-7 z-10 flex items-center gap-2 text-[11px] font-semibold text-white/90">
            <Corazon className="h-3.5 w-3.5 text-rosa-300" />
            {titulo}
            {pausa && estado === 'viendo' && <Pause className="h-3 w-3" />}
          </div>

          {/* fecha */}
          <AnimatePresence mode="wait">
            {!esIntro && <motion.div
              key={f.src + '-txt'}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-6 pb-7 text-center"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {listo(f.evento) && (
                <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-oro-300/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-bordo-900 shadow-lg">
                  <Destello className="h-2.5 w-2.5" /> {f.evento}
                </p>
              )}
              {listo(f.texto) && <p className="mb-1 font-display text-xl italic leading-snug text-crema-50">{f.texto}</p>}
              <p className="font-script text-[2.6rem] leading-none text-oro-200 drop-shadow">{p.mes}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.4em] text-crema-100/80">
                {p.dia} · {p.anio}
              </p>
              {listo(f.lugar) && (
                <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] text-crema-50 backdrop-blur">
                  <MapPin className="h-3 w-3" /> {f.lugar}
                </p>
              )}
            </motion.div>}
          </AnimatePresence>
        </div>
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
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-bordo-950/80 px-8 text-center backdrop-blur-md"
          >
            <motion.span initial={{ scale: 0 }} animate={{ scale: [0, 1.3, 1] }} transition={{ duration: 0.8, delay: 0.2 }}>
              <Corazon className="h-12 w-12 text-rosa-300" />
            </motion.span>
            <p className="mt-5 font-display text-[1.9rem] font-light leading-tight text-crema-50">
              Y esto
              <br />
              <span className="italic">recién empieza.</span>
            </p>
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

/** Primera historia: un mensaje de texto, con un corazón abajo. */
function MensajeIntro({ texto }: { texto: string }) {
  const parrafos = texto.split(/\n\s*\n/)
  return (
    <div className="papel-oscuro absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-7 pb-10 pt-14 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rosa-400/10 blur-3xl" />
      {[...Array(14)].map((_, k) => (
        <Destello
          key={k}
          className="absolute animate-twinkle text-oro-300/60"
          style={{ top: `${(k * 37) % 95}%`, left: `${(k * 61) % 95}%`, width: 4 + (k % 3) * 3, height: 4 + (k % 3) * 3, animationDelay: `${(k % 5) * 0.6}s` }}
        />
      ))}
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="relative text-[10px] uppercase tracking-[0.4em] text-oro-300/80"
      >
        Antes de empezar
      </motion.p>
      <div className="relative mt-4 space-y-3">
        {parrafos.map((par, k) => (
          <motion.p
            key={k}
            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.5 + k * 0.9, duration: 0.9 }}
            className={`font-display leading-snug text-crema-50 ${k === parrafos.length - 1 ? 'text-[1.35rem] italic text-rosa-100' : 'text-[1.12rem]'}`}
          >
            {par}
          </motion.p>
        ))}
      </div>
      <motion.div
        className="relative mt-6"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6 + parrafos.length * 0.9, type: 'spring', stiffness: 160, damping: 12 }}
      >
        <motion.div animate={{ scale: [1, 1.12, 1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 1.6, delay: 1 }} className="relative">
          <span className="absolute inset-0 -m-3 rounded-full bg-rosa-300/25 blur-xl" />
          <svg viewBox="0 0 64 58" className="relative h-14 w-16 drop-shadow-[0_0_12px_rgba(231,195,192,.7)]" aria-hidden>
            <defs>
              <linearGradient id="gcor" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f1d9d5" />
                <stop offset=".55" stopColor="#d7a19e" />
                <stop offset="1" stopColor="#96384f" />
              </linearGradient>
            </defs>
            <path d="M32 55C14 42 3 32 3 18.5 3 9.6 10 3 18.4 3c5.6 0 10.4 3 13.6 7.6C35.2 6 40 3 45.6 3 54 3 61 9.6 61 18.5 61 32 50 42 32 55z" fill="url(#gcor)" stroke="#e3c98f" strokeWidth="1.6" />
            <path d="M14 15c1.5-4 5-6 9-5.5" stroke="#fff" strokeOpacity=".7" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  )
}
