import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { whatsappLink } from '../utils/whatsapp'
import { WhatsAppIcon } from './Icons'

export default function CustomRequest() {
  return (
    <section aria-labelledby="custom-title" className="mx-auto max-w-6xl px-4 py-10">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="rounded-3xl border-4 border-gold bg-navy px-6 py-10 text-center text-cream">
        <Sparkles className="mx-auto size-10 text-gold" aria-hidden="true" />
        <h2 id="custom-title" className="mt-4 font-display text-3xl font-bold text-gold sm:text-4xl">
          عندك تصميم أو منتج مش معروض؟
        </h2>
        <p className="mx-auto mt-3 max-w-xl leading-8">
          لطلب تصميم أو منتج غير معروض، تواصل معنا عبر واتساب واحصل على ما تريد.
        </p>
        <a href={whatsappLink('أهلًا Made For You، عايز أطلب تصميم أو منتج مش معروض على الموقع.')}
          target="_blank" rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-3 rounded-full bg-orange px-8 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-gold hover:text-navy">
          <WhatsAppIcon /> اطلب تصميمك
        </a>
      </motion.div>
    </section>
  )
}
