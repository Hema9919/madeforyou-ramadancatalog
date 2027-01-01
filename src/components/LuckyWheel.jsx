import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import toast from 'react-hot-toast'
import { X } from 'lucide-react'
import { OPEN_EVENT, PRIZE_EVENT, PRIZES, readPrize, savePrize } from '../utils/prize'
import { whatsappLink } from '../utils/whatsapp'

const SLICE = 360 / PRIZES.length
const angleFor = (i) => i * SLICE + SLICE / 2

export default function LuckyWheel() {
  const dialog = useRef(null)
  const reduced = useReducedMotion()
  const [prize, setPrize] = useState(readPrize)
  const [done, setDone] = useState(() => Boolean(readPrize()))
  const [rotation, setRotation] = useState(() => {
    const saved = readPrize()
    return saved ? 360 - angleFor(PRIZES.indexOf(saved)) : 0
  })

  useEffect(() => {
    const open = () => {
      if (!dialog.current.open) dialog.current.showModal()
    }
    window.addEventListener(OPEN_EVENT, open)
    // العجلة بتفتح مع كل دخول للموقع
    const timer = setTimeout(open, 1500)
    return () => {
      window.removeEventListener(OPEN_EVENT, open)
      clearTimeout(timer)
    }
  }, [])

  const spin = () => {
    if (prize || readPrize()) return
    const i = Math.floor(Math.random() * PRIZES.length)
    savePrize(PRIZES[i])
    setPrize(PRIZES[i])
    setRotation(360 * 6 - angleFor(i))
  }

  const finish = () => {
    if (!prize || done) return
    setDone(true)
    window.dispatchEvent(new Event(PRIZE_EVENT))
    toast.success(`مبروك! كسبت ${prize.label}`)
  }

  return (
    <dialog ref={dialog} aria-labelledby="wheel-title" onClose={finish}
      className="w-[min(92vw,400px)] max-h-[92dvh] overflow-x-hidden rounded-3xl border-4 border-gold bg-navy p-6 text-center text-cream">
      <button type="button" onClick={() => dialog.current.close()} aria-label="إغلاق"
        className="absolute top-3 left-3 grid size-9 place-items-center rounded-full bg-cream/10 hover:bg-cream/20">
        <X className="size-5" />
      </button>
      <h2 id="wheel-title" className="mt-4 font-display text-3xl font-bold text-gold">هديتك في رمضان</h2>
      <p className="mt-1 text-sm">لفّ العجلة واعرف هديتك والأسعار</p>

      <div dir="ltr" className="relative mx-auto mt-6 size-64">
        <span className="absolute -top-2 left-1/2 z-10 h-0 w-0 -translate-x-1/2 border-x-[14px] border-t-[26px] border-x-transparent border-t-cream" />
        <motion.div initial={false} animate={{ rotate: rotation }}
          transition={{ duration: done || reduced ? 0 : 4.5, ease: [0.15, 0.85, 0.2, 1] }}
          onAnimationComplete={finish}
          className="size-full rounded-full border-8 border-cream"
          style={{ background: `conic-gradient(#eb5427 0 ${SLICE}deg, #f8ae4b 0 ${SLICE * 2}deg, #f3e4c5 0 360deg)` }}>
          {PRIZES.map((p, i) => (
            <span key={p.id} className="absolute inset-0 flex justify-center pt-8" style={{ transform: `rotate(${angleFor(i)}deg)` }}>
              <span dir="rtl" className={`h-fit text-base font-extrabold ${i === 0 ? 'text-white' : 'text-navy'}`}>{p.short}</span>
            </span>
          ))}
        </motion.div>
        <span className="absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-cream bg-navy" />
      </div>

      <div aria-live="polite" className="mt-6">
        {done && prize ? (
          <>
            <p className="text-lg font-extrabold text-gold">مبروك! {prize.label}</p>
            <p className="text-sm">{prize.discount ? 'الأسعار ظهرت دلوقتي بعد الخصم' : 'الأسعار ظهرت دلوقتي، وهديتك هتتكتب في رسالة الطلب'}</p>
            <a href={whatsappLink(`أهلًا Made For You، كسبت من عجلة الحظ: ${prize.label}`)} target="_blank" rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full bg-orange px-6 py-3 font-bold text-white hover:bg-gold hover:text-navy">
              استخدم هديتك على واتساب
            </a>
          </>
        ) : (
          <button type="button" onClick={spin} disabled={Boolean(prize)}
            className="rounded-full bg-orange px-10 py-3 font-bold text-white transition hover:bg-gold hover:text-navy disabled:opacity-60">
            {prize ? 'العجلة بتلف…' : 'لفّ العجلة'}
          </button>
        )}
      </div>
    </dialog>
  )
}
