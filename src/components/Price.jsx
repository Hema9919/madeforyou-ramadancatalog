import { Gift } from 'lucide-react'
import usePrize from '../hooks/usePrize'
import { PRICE_NOTE } from '../data/products'
import { openWheel } from '../utils/prize'
import { priceOptions } from '../utils/price'

// بيعرض السعر العادي بس — الخصم بيتحسب على إجمالي الأوردر في السلة
export default function Price({ price, large = false }) {
  const prize = usePrize()

  // الميداليات: سعرها ظاهر دايمًا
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

  if (!options.length) {
    return <p className={`font-extrabold text-orange ${large ? 'text-xl' : 'text-sm'}`}>{PRICE_NOTE}</p>
  }

  return (
    <ul className={`space-y-1 ${large ? 'text-lg' : 'text-xs'}`}>
      {options.map(({ label, value }) => (
        <li key={label} className="flex flex-wrap items-baseline justify-between gap-x-2">
          <span className="font-bold">{label}</span>
          <span className={`font-extrabold text-orange ${large ? 'text-2xl' : 'text-sm'}`}>{value} جنيه</span>
        </li>
      ))}
    </ul>
  )
}
