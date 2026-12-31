
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { REVIEW_VIDEOS } from "../data/site";
import SectionTitle from "./SectionTitle";

export default function ReviewVideos() {
  return (
    <section className="bg-cream/50 py-12">
      <div className="mx-auto max-w-6xl px-4">

        <SectionTitle
          title="تجارب عملائنا بالفيديو"
          subtitle="شوف تجارب وآراء عملائنا"
        />

        <Swiper
          dir="rtl"
          modules={[A11y, Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={16}
          slidesPerView={1.2}
          breakpoints={{
            480: { slidesPerView: 1.5 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="mt-6 !pb-10"
          style={{ "--swiper-pagination-color": "#eb5427" }}
        >
          {REVIEW_VIDEOS.map((src, index) => (
            <SwiperSlide key={src}>
              <div className="overflow-hidden rounded-2xl border-4 border-white bg-white shadow-md transition-all duration-300 hover:border-gold">

          <video
  src={src}
  controls
  controlsList="nodownload"
  disablePictureInPicture
  playsInline
  preload="metadata"
  draggable="false"
  onContextMenu={(e) => e.preventDefault()}
  className="aspect-[9/16] w-full bg-navy object-contain"
  aria-label={`فيديو تجربة العميل ${index + 1}`}
/>

             

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}
