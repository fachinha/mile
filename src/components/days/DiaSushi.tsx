import { SUSHI } from '../../content/dias/regalos'
import { DiaRegalo } from './DiaRegalo'
import type { PropsDia } from './tipos'
export default function DiaSushi(p: PropsDia) {
  return <DiaRegalo {...p} c={SUSHI} />
}
