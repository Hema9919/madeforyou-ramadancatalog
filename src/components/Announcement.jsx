import { ImagePlus, Palette, Truck } from 'lucide-react'

const ITEMS = [
  [Truck, 'التوصيل لجميع محافظات مصر'],
  [ImagePlus, 'طباعة أي اسم أو صورة على أي منتج'],
  [Palette, 'تخصيص المنتجات حسب رغبتك'],
]

export default function Announcement() {
  return (
    <section aria-label="خدماتنا" className="border-y-4 border-gold bg-navy text-cream">
      <ul className="mx-auto grid max-w-6xl gap-3 px-4 py-4 sm:grid-cols-3">
        {ITEMS.map(([Icon, text]) => (
          <li key={text} className="flex items-center gap-3 text-sm font-bold sm:justify-center">
            <Icon className="size-5 shrink-0 text-gold" aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
    </section>
  )
}
