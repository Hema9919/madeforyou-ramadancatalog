import { ShoppingBag } from 'lucide-react'
import { KEYCHAIN_OFFER } from '../data/offers'

// الأسعار بتتغير من src/data/offers.js

export default function KeychainOffer() {
  return (
    <section aria-label="عرض الميداليات" className="mx-auto max-w-6xl px-4 pb-6">
      <div className="flex flex-col items-center gap-4 rounded-3xl border-2 border-dashed border-gold bg-cream/60 px-5 py-6 text-center sm:flex-row sm:justify-between sm:text-start">
        <div>
          <p className="font-display text-2xl font-bold">عرض الميداليتين</p>
          <p className="mt-1 flex items-baseline justify-center gap-3 sm:justify-start">
            <span className="text-3xl font-extrabold text-orange">{KEYCHAIN_OFFER.price} جنيه</span>
            <span className="text-lg text-navy/60">
              بدل <del>{KEYCHAIN_OFFER.regular} جنيه</del>
            </span>
          </p>
        </div>
        <p className="flex items-center gap-2 font-bold">
          <ShoppingBag className="size-5 shrink-0 text-orange" aria-hidden="true" />
          ضيف أي ميداليتين للسلة والعرض يتطبق تلقائي
        </p>
      </div>
    </section>
  )
}