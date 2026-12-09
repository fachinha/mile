import { CAJA } from '../../content/dias/regalos'
import { DiaRegalo } from './DiaRegalo'
import type { PropsDia } from './tipos'
export default function DiaCaja(p: PropsDia) {
  return <DiaRegalo {...p} c={CAJA} />
}
