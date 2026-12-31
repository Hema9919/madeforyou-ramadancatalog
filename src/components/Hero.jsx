import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { SLIDES } from '../data/site'

export default function Hero() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <section aria-label="عروض رمضان">
      <Swiper dir="rtl" modules={[A11y, Autoplay, Pagination]} loop={false} rewind speed={700}
        autoplay={reduced ? false : { delay: 5000, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
        style={{ '--swiper-pagination-color': '#f8ae4b', '--swiper-pagination-bullet-inactive-color': '#f3e4c5', '--swiper-pagination-bullet-inactive-opacity': '0.5' }}>
        {SLIDES.map((slide, i) => (
          <SwiperSlide key={slide.title}>
            <div className="relative h-[520px] overflow-hidden bg-navy sm:h-[440px] lg:h-[520px]">
              <picture>
                <source media="(min-width: 640px)" srcSet={slide.desktop} />
                <img src={slide.mobile} alt="" fetchPriority={i === 0 ? 'high' : 'auto'}
                  className="absolute inset-0 size-full object-cover object-top sm:object-left" />
              </picture>
              <div className="relative mx-auto flex h-full max-w-6xl items-end justify-center px-6 pb-14 text-center sm:items-center sm:justify-start sm:pb-0 sm:text-start">
                <div className="max-w-md text-cream">
                  {i === 0
                    ? <h1 className="font-display text-4xl leading-snug font-bold text-gold sm:text-5xl">{slide.title}</h1>
                    : <h2 className="font-display text-4xl leading-snug font-bold text-gold sm:text-5xl">{slide.title}</h2>}
                  <p className="mt-3 text-lg">{slide.text}</p>
                  <Link to={slide.to} className="mt-6 inline-block rounded-full bg-orange px-7 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-gold hover:text-navy">
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
