import c from '../../content/dias/dia2'
import { Pagina } from './Pagina'
import type { PropsDia } from './tipos'
import { Seccion } from '../ui/Seccion'
import { RecapVideos } from '../ui/RecapVideos'
import { Carta } from '../ui/Carta'
import { listo } from '../../lib/contenido'

export default function Dia2({ dia, onVolver }: PropsDia) {
  const cartaLista = c.carta.parrafos.some(listo)
  return (
    <Pagina dia={dia} intro={c.intro} onVolver={onVolver}>
      <Seccion className="pt-2">
        <RecapVideos videos={c.videos} titulo={c.recapTitulo} cierre={listo(c.cierre) ? c.cierre : undefined} />
      </Seccion>
      {cartaLista && (
        <Seccion>
          <Carta carta={{ ...c.carta, parrafos: c.carta.parrafos.filter(listo) }} destinatario="Para vos" />
        </Seccion>
      )}
    </Pagina>
  )
}
