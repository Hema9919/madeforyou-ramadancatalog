import { whatsappLink } from '../utils/whatsapp'
import { WhatsAppIcon } from './Icons'

// غيّر الأسعار من هنا
const OLD_PRICE = 60
const NEW_PRICE = 55

export default function KeychainOffer() {
  return (
    <section aria-label="عرض الميداليات" className="mx-auto max-w-6xl px-4 pb-6">
      <div className="flex flex-col items-center gap-4 rounded-3xl border-2 border-dashed border-gold bg-cream/60 px-5 py-6 text-center sm:flex-row sm:justify-between sm:text-start">
        <div>
          <p className="font-display text-2xl font-bold">عرض الميداليتين</p>
          <p className="mt-1 flex items-baseline justify-center gap-3 sm:justify-start">
            <span className="text-3xl font-extrabold text-orange">{NEW_PRICE} جنيه</span>
            <span className="text-lg text-navy/60">
              بدل <del>{OLD_PRICE} جنيه</del>
            </span>
          </p>
        </div>
        <a
          href={whatsappLink(`أهلًا Made For You، عايز عرض الميداليتين بـ ${NEW_PRICE} جنيه.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-full bg-navy px-7 py-3 font-bold text-cream transition hover:bg-orange hover:text-white"
        >
          <WhatsAppIcon /> اطلب العرض
        </a>
      </div>
    </section>
  )
}