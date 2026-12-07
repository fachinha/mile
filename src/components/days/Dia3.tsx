import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'
import c from '../../content/dias/dia3'
import { Pagina } from './Pagina'
import type { PropsDia } from './tipos'
import { Seccion } from '../ui/Seccion'
import { Reproductor } from '../ui/Reproductor'
import { Galeria } from '../ui/Galeria'
import { Imagen } from '../ui/Imagen'
import { Explosion } from '../ui/Particulas'
import { Corazon } from '../ui/Formas'
import { vibrar } from '../../lib/vibrar'

export default function Dia3({ dia, onVolver }: PropsDia) {
  return (
    <Pagina dia={dia} intro={c.intro} onVolver={onVolver}>
      <Seccion className="pt-4">
        <Reproductor video={c.video} />
      </Seccion>
      <Seccion titulo={c.galeriaTitulo} sobre="Álbum de viajes">
        <Galeria fotos={c.galeria} />
      </Seccion>
      <Seccion titulo={c.juego.titulo} sobre="Juego">
        <p className="-mt-2 mb-6 text-center text-sm text-tinta-suave">{c.juego.bajada}</p>
        <Juego />
      </Seccion>
    </Pagina>
  )
}

function Juego() {
  const preguntas = c.juego.preguntas
  const [i, setI] = useState(0)
  const [elegida, setElegida] = useState<number | null>(null)
  const [aciertos, setAciertos] = useState(0)
  const terminado = i >= preguntas.length
  const q = preguntas[i]

  const elegir = (k: number) => {
    if (elegida !== null) return
    setElegida(k)
    if (k === q.correcta) {
      setAciertos((a) => a + 1)
      vibrar([15, 30, 15])
    } else vibrar(60)
  }
  const siguiente = () => {
    setElegida(null)
    setI((v) => v + 1)
  }
  const reiniciar = () => {
    setI(0)
    setElegida(null)
    setAciertos(0)
  }

  if (terminado) {
    const n = preguntas.length
    const msg = aciertos === n ? c.juego.resultados.todas : aciertos >= Math.ceil(n * 0.6) ? c.juego.resultados.muchas : c.juego.resultados.pocas
    return (
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative rounded-3xl papel-oscuro px-6 py-10 text-center sombra-polaroid">
        <Explosion radio={200} />
        <p className="text-[11px] uppercase tracking-[0.3em] text-oro-300/80">Resultado</p>
        <p className="mt-2 font-display text-6xl font-light text-crema-50">
          {aciertos}
          <span className="text-3xl text-oro-300/70">/{n}</span>
        </p>
        <div className="mt-3 flex justify-center gap-1">
          {Array.from({ length: n }, (_, k) => (
            <Corazon key={k} className={`h-4 w-4 ${k < aciertos ? 'text-rosa-300' : 'text-white/15'}`} />
          ))}
        </div>
        <p className="mt-5 font-display text-xl italic leading-snug text-crema-100">{msg}</p>
        <button onClick={reiniciar} className="mx-auto mt-6 flex items-center gap-2 text-xs uppercase tracking-widest text-oro-300/80">
          <RotateCcw className="h-3.5 w-3.5" /> Jugar de nuevo
        </button>
      </motion.div>
    )
  }

  return (
    <div className="rounded-3xl bg-white/60 p-5 borde-oro sombra-suave">
      <div className="mb-4 flex items-center gap-1.5">
        {preguntas.map((_, k) => (
          <span key={k} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${k < i ? 'bg-bordo-600' : k === i ? 'bg-oro-400' : 'bg-crema-300'}`} />
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }}>
          <p className="text-[11px] uppercase tracking-[0.22em] text-oro-600">Pregunta {i + 1}</p>
          <p className="mt-1 font-display text-[1.55rem] leading-tight text-bordo-800">{q.pregunta}</p>
          {q.foto && (
            <div className="mt-4 overflow-hidden rounded-xl">
              <Imagen src={q.foto.src} alt="" className="aspect-[4/3] w-full" />
            </div>
          )}
          <div className="mt-4 space-y-2.5">
            {q.opciones.map((op, k) => {
              const correcta = elegida !== null && k === q.correcta
              const mal = elegida === k && k !== q.correcta
              return (
                <motion.button
                  key={k}
                  whileTap={elegida === null ? { scale: 0.98 } : undefined}
                  animate={mal ? { x: [0, -6, 6, -3, 0] } : {}}
                  onClick={() => elegir(k)}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-[15px] transition-colors duration-300 ${
                    correcta
                      ? 'border-bordo-600 bg-bordo-700 text-crema-50'
                      : mal
                        ? 'border-rosa-400 bg-rosa-200 text-bordo-800'
                        : elegida !== null
                          ? 'border-crema-300 bg-crema-50/60 text-tinta-suave/60'
                          : 'border-crema-300 bg-crema-50 text-tinta'
                  }`}
                >
                  {op}
                  {correcta && <Check className="h-4 w-4" />}
                  {mal && <X className="h-4 w-4" />}
                </motion.button>
              )
            })}
          </div>
          <AnimatePresence>
            {elegida !== null && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
                <div className="mt-4 rounded-2xl bg-rosa-100 px-4 py-3.5">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-bordo-600">{elegida === q.correcta ? '¡Exacto!' : 'Casi…'}</p>
                  <p className="mt-1 font-display text-lg italic leading-snug text-bordo-800">{q.recuerdo}</p>
                </div>
                <button onClick={siguiente} className="mt-4 w-full rounded-full bg-bordo-700 py-3.5 text-sm font-semibold text-crema-50">
                  {i === preguntas.length - 1 ? 'Ver resultado' : 'Siguiente'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
