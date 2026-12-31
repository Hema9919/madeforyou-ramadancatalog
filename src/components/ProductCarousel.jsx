import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y } from 'swiper/modules'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import 'swiper/css'
import ProductCard from './ProductCard'
import SectionTitle from './SectionTitle'

const arrow = 'grid size-10 place-items-center rounded-full border border-navy/20 transition hover:bg-navy hover:text-cream disabled:pointer-events-none disabled:opacity-30'

export default function ProductCarousel({ category, products }) {
  const [swiper, setSwiper] = useState(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const sync = (s) => setEdge({ start: s.isBeginning, end: s.isEnd })

  return (
    <section id={category.id} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10">
      <div className="flex items-end justify-between gap-4">
        <SectionTitle title={category.title} subtitle={category.subtitle} num={products.length} />
        <div className="hidden gap-2 sm:flex">
          <button type="button" className={arrow} disabled={edge.start} onClick={() => swiper?.slidePrev()} aria-label="السابق">
            <ChevronRight className="size-5" />
          </button>
          <button type="button" className={arrow} disabled={edge.end} onClick={() => swiper?.slideNext()} aria-label="التالي">
            <ChevronLeft className="size-5" />
          </button>
        </div>
      </div>
      <Swiper dir="rtl" modules={[A11y]} onSwiper={setSwiper} onSlideChange={sync} onReachEnd={sync} onFromEdge={sync}
        spaceBetween={12} slidesPerView={1.4}
        breakpoints={{ 420: { slidesPerView: 2.2 }, 768: { slidesPerView: 3.2 }, 1024: { slidesPerView: 4, spaceBetween: 20 } }}
        className="mt-6 !py-2">
        {products.map((p) => (
          <SwiperSlide key={p.id} className="!h-auto">
            <ProductCard product={p} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
