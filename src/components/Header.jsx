import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { SITE } from '../data/site'
import { SocialLinks } from './Icons'
import Logo from './Logo'

function MarqueeItem() {
  return (
    <span className="marquee-item">
      <span>{SITE.slogan}</span>
      <Logo className="size-6 object-contain" />
    </span>
  )
}

function Marquee() {
  const boxRef = useRef(null)
  const sampleRef = useRef(null)
  const [copies, setCopies] = useState(4)

  // عدد التكرارات بيتحسب من عرض الشاشة عشان مايظهرش فراغ
  useEffect(() => {
    const update = () => {
      const item = sampleRef.current?.firstElementChild?.offsetWidth
      if (item) setCopies(Math.ceil(boxRef.current.offsetWidth / item) + 1)
    }
    const observer = new ResizeObserver(update)
    observer.observe(boxRef.current)
    observer.observe(sampleRef.current)
    return () => observer.disconnect()
  }, [])

  const items = Array.from({ length: copies }, (_, i) => <MarqueeItem key={i} />)

  return (
    <div ref={boxRef} className="marquee relative bg-cream py-2.5 text-navy">
      <p className="sr-only">{SITE.slogan}</p>
      <div className="marquee-track" aria-hidden="true">
        <div ref={sampleRef} className="marquee-group">{items}</div>
        <div className="marquee-group">{items}</div>
      </div>
    </div>
  )
}

export default function Header() {
  return (
    <header>
      <div className="bg-navy text-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-1.5">
          <SocialLinks items={SITE.socials} />
          <a href={`tel:${SITE.phone}`} className="flex items-center gap-2 text-sm font-semibold transition hover:text-gold">
            <span dir="ltr">{SITE.phone}</span>
            <Phone className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      {/* مساحة اللوجو الرئيسي — فاضية لحد ما يتضاف */}
      {/* <div className="h-16 bg-white sm:h-24">
        <Link to="/" aria-label="الصفحة الرئيسية" className="block h-full" />
      </div> */}
      <Marquee />
    </header>
  )
}
