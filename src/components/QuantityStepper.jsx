import { Minus, Plus } from 'lucide-react'
import { MAX_QTY } from '../utils/cart'

const button = 'grid size-9 place-items-center rounded-full bg-cream transition hover:bg-gold disabled:pointer-events-none disabled:opacity-40'

export default function QuantityStepper({ value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center gap-2 rounded-full border border-cream bg-white p-1">
      <button type="button" className={button} onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="زود قطعة">
        <Plus className="size-4" aria-hidden="true" />
      </button>
      <span aria-live="polite" className="w-8 text-center font-extrabold">{value}</span>
      <button type="button" className={button} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="قلل قطعة">
        <Minus className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
