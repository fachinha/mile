import { AnimatePresence, motion } from 'framer-motion'
import { useAhora } from '../../hooks/useAhora'
import { GENERAL } from '../../content/general'
import { Corazon } from '../ui/Formas'

const objetivo = Date.parse(GENERAL.regreso)

function Caja({ valor, etiqueta }: { valor: number; etiqueta: string }) {
  const txt = String(valor).padStart(2, '0')
  return (
    <div className="flex w-[4.2rem] flex-col items-center rounded-xl border border-oro-300/25 bg-white/[0.04] py-2.5 backdrop-blur-sm">
      <div className="relative h-9 overflow-hidden font-display text-[2rem] font-medium leading-9 text-crema-50 tabular-nums">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={txt}
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="block"
          >
            {txt}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-0.5 text-[9px] uppercase tracking-[0.2em] text-oro-300/80">{etiqueta}</span>
    </div>
  )
}

/** Cuenta regresiva para el regreso. Al llegar la fecha se transforma en un mensaje de bienvenida. */
export function CuentaRegresiva() {
  const t = useAhora(1000)
  const resta = objetivo - t
  const llego = resta <= 0

  return (
    <AnimatePresence mode="wait">
      {!llego ? (
        <motion.div key="cuenta" exit={{ opacity: 0, scale: 0.9, filter: 'blur(6px)' }} className="text-center">
          <p className="mb-3 text-[11px] uppercase tracking-[0.25em] text-oro-200/80">{GENERAL.cuentaRegresiva.antes}</p>
          <div className="flex justify-center gap-2">
            <Caja valor={Math.floor(resta / 86_400_000)} etiqueta="días" />
            <Caja valor={Math.floor(resta / 3_600_000) % 24} etiqueta="horas" />
            <Caja valor={Math.floor(resta / 60_000) % 60} etiqueta="min" />
            <Caja valor={Math.floor(resta / 1000) % 60} etiqueta="seg" />
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="llego"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="mx-auto flex max-w-xs items-center gap-3 rounded-2xl border border-oro-300/25 bg-white/[0.05] px-5 py-3.5 text-left backdrop-blur-sm"
        >
          <motion.span animate={{ scale: [1, 1.18, 1, 1.12, 1] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            <Corazon className="h-7 w-7 text-rosa-300" />
          </motion.span>
          <div>
            <p className="font-display text-xl italic text-crema-50">{GENERAL.cuentaRegresiva.despues}</p>
            <p className="text-xs leading-snug text-crema-100/70">{GENERAL.cuentaRegresiva.despuesBajada}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
