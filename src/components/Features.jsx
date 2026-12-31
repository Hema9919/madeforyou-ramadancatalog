import { motion } from 'framer-motion'
import { Gem, Gift, Truck } from 'lucide-react'
import SectionTitle from './SectionTitle'

const FEATURES = [
  [Gem, 'أعلى الخامات', 'بنختار الخامات بعناية عشان القطعة تعيش معاك.'],
  [Truck, 'توصيل لجميع الأماكن', 'بنوصّل لحد بابك في كل محافظات مصر.'],
  [Gift, 'هدية متصممة علشانك', 'اسمك أو صورتك على الهدية، بالشكل اللي تحبه.'],
]

export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <SectionTitle title="ليه Made For You؟" />
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {FEATURES.map(([Icon, title, text], i) => (
          <motion.li key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.12 }}
            className="rounded-2xl bg-cream/60 p-6 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-navy text-gold">
              <Icon className="size-7" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
            <p className="mt-1 text-sm text-navy/70">{text}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
