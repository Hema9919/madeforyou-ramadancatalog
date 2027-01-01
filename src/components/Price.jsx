import { motion } from 'framer-motion'
import { Gift } from 'lucide-react'
import usePrize from '../hooks/usePrize'
import { PRICE_NOTE } from '../data/products'
import { openWheel } from '../utils/prize'
import { discounted, priceOptions } from '../utils/price'

export default function Price({ price, large = false }) {
  const prize = usePrize()

  // الميداليات: سعر ثابت من غير خصم
  if (price && typeof price === 'object' && 'fixed' in price) {
    return (
      <p className={`font-extrabold text-orange ${large ? 'text-2xl' : 'text-sm'}`}>
        {price.fixed == null ? PRICE_NOTE : `${price.fixed} جنيه`}
      </p>
    )
  }

  if (!prize) {
    return (
      // relative z-10 عشان الزرار يشتغل فوق رابط الكارت
      <button type="button" onClick={openWheel}
        className={`relative z-10 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gold bg-cream/40 px-2 font-bold transition hover:bg-cream ${large ? 'py-4 text-base' : 'py-2 text-xs'}`}>
        <Gift className="size-4 shrink-0 text-orange" aria-hidden="true" />
        لفّ العجلة واعرف السعر
      </button>
    )
  }

  const options = priceOptions(price)
  const badge = prize.discount ? `خصم ${prize.discount}%` : `هديتك: ${prize.label}`

  if (!options.length) {
    return (
      <p className={`font-extrabold text-orange ${large ? 'text-xl' : 'text-sm'}`}>
        {PRICE_NOTE} <span className="block text-xs text-navy/70">{badge}</span>
      </p>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
      <p className="mb-1 inline-block rounded-full bg-orange px-2 py-0.5 text-[11px] font-bold text-white">
        {badge}
      </p>
      <ul className={`space-y-1 ${large ? 'text-lg' : 'text-xs'}`}>
        {options.map(({ label, value }) => (
          <li key={label} className="flex flex-wrap items-baseline justify-between gap-x-2">
            <span className="font-bold">{label}</span>
            <span className="flex items-baseline gap-1.5">
              {prize.discount > 0 && (
                <del className="text-navy/60"><span className="sr-only">السعر الأصلي </span>{value}</del>
              )}
              <ins className={`font-extrabold text-orange no-underline ${large ? 'text-2xl' : 'text-sm'}`}>
                {prize.discount > 0 && <span className="sr-only">بعد الخصم </span>}
                {discounted(value, prize.discount)} جنيه
              </ins>
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}