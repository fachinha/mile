import { motion } from 'framer-motion'
import c from '../../content/dias/dia1'
import { Pagina } from './Pagina'
import type { PropsDia } from './tipos'
import { Carta } from '../ui/Carta'
import { Galeria } from '../ui/Galeria'
import { Seccion } from '../ui/Seccion'
import { Cancion } from '../ui/Cancion'
import { Corazon } from '../ui/Formas'

export default function Dia1({ dia, onVolver }: PropsDia) {
  return (
    <Pagina dia={dia} intro={c.intro} onVolver={onVolver}>
      <Seccion className="pt-4">
        <Carta carta={c.carta} destinatario="Feliz aniversario" />
      </Seccion>

      <Seccion titulo={c.galeriaTitulo} sobre="Álbum">
        <Galeria fotos={c.galeria} />
      </Seccion>

      <Seccion titulo={c.lineaDeTiempoTitulo} sobre="Nuestra historia">
        <ol className="relative ml-3 border-l border-oro-400/50 pl-7">
          {c.lineaDeTiempo.map((h, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="relative pb-8 last:pb-0"
            >
              <span className="absolute -left-[2.35rem] top-0.5 grid h-5 w-5 place-items-center rounded-full bg-crema-50 ring-1 ring-oro-400">
                {i === c.lineaDeTiempo.length - 1 ? (
                  <Corazon className="h-3 w-3 text-bordo-600" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-oro-500" />
                )}
              </span>
              <p className="text-[11px] uppercase tracking-[0.2em] text-oro-600">{h.fecha}</p>
              <p className="mt-0.5 font-display text-[1.4rem] leading-tight text-bordo-800">{h.titulo}</p>
              <p className="mt-1 text-[14.5px] leading-relaxed text-tinta-suave">{h.texto}</p>
            </motion.li>
          ))}
        </ol>
      </Seccion>

      <Seccion>
        <div className="papel-oscuro relative overflow-hidden rounded-3xl px-7 py-10 text-center sombra-polaroid">
          <Corazon className="mx-auto h-6 w-6 text-rosa-300" />
          <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-oro-300/80">{c.mensajeEspecialTitulo}</p>
          <p className="mt-4 font-display text-[1.45rem] italic leading-snug text-crema-50">{c.mensajeEspecial}</p>
        </div>
      </Seccion>

      <Seccion className="pt-0">
        <Cancion cancion={c.cancion} />
      </Seccion>
    </Pagina>
  )
}
