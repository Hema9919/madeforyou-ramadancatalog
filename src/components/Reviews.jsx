import { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Pagination } from 'swiper/modules'
import { X } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/pagination'
import { REVIEWS } from '../data/site'
import SectionTitle from './SectionTitle'

export default function Reviews() {
  const [active, setActive] = useState(null)
  const dialog = useRef(null)

  useEffect(() => {
    if (active) dialog.current?.showModal()
  }, [active])

  return (
    <section className="bg-cream/50 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle title="آراء عملائنا" subtitle="اضغط على الصورة عشان تكبرها" />
        <Swiper dir="rtl" modules={[A11y, Pagination]} pagination={{ clickable: true }} spaceBetween={16} slidesPerView={1.5}
          breakpoints={{ 640: { slidesPerView: 3 }, 1024: { slidesPerView: 4 } }} className="mt-6 !pb-10"
          style={{ '--swiper-pagination-color': '#eb5427' }}>
          {REVIEWS.map((src, i) => (
            <SwiperSlide key={src}>
              <button type="button" onClick={() => setActive(src)} aria-label={`تكبير رأي العميل ${i + 1}`}
                className="block w-full overflow-hidden rounded-2xl border-4 border-white shadow-md transition hover:border-gold">
                <img src={src} alt={`رأي العميل ${i + 1}`} loading="lazy" className="aspect-[9/16] w-full object-cover" />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {active && (
        <dialog ref={dialog} onClose={() => setActive(null)} onClick={(e) => e.target === dialog.current && dialog.current.close()}
          className="bg-transparent p-0">
          <div className="relative">
            <img src={active} alt="رأي العميل بالحجم الكامل" className="max-h-[85dvh] w-auto max-w-[92vw] rounded-2xl" />
            <button type="button" onClick={() => dialog.current.close()} aria-label="إغلاق"
              className="absolute top-2 left-2 grid size-9 place-items-center rounded-full bg-navy text-cream">
              <X className="size-5" />
            </button>
          </div>
        </dialog>
      )}
    </section>
  )
}
