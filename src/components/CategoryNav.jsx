import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Flame, KeyRound, Lamp } from 'lucide-react'
import { CATEGORIES } from '../data/products'

const ICONS = { lanterns: Lamp, decor: Flame, calendars: CalendarDays, keychains: KeyRound }

export default function CategoryNav() {
  const [active, setActive] = useState(null)

  // بنعرف العميل واقف عند أنهي قسم
  useEffect(() => {
    const update = () => {
      const current = CATEGORIES.find((c) => {
        const box = document.getElementById(c.id)?.getBoundingClientRect()
        return box && box.top <= 130 && box.bottom > 130
      })
      setActive(current?.id ?? null)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <>
      <h2 className="px-4 pt-8 text-center font-display text-2xl font-bold sm:text-3xl">تسوق حسب التصنيف</h2>
      {/* sticky: بيثبت أعلى الشاشة لما توصله */}
      <nav aria-label="تسوق حسب التصنيف" className="sticky top-0 z-30 bg-paper/95 py-3 shadow-sm shadow-navy/5 backdrop-blur">
        <ul className="mx-auto grid max-w-2xl grid-cols-4 gap-1.5 px-2 sm:gap-2">
          {CATEGORIES.map((c) => {
            const Icon = ICONS[c.id]
            const isActive = active === c.id
            return (
              <li key={c.id}>
                <Link to={`/#${c.id}`} aria-current={isActive ? 'location' : undefined}
                  className={`flex h-full flex-col items-center justify-center gap-1 rounded-2xl border px-1 py-2 text-center text-[11px] font-bold transition sm:flex-row sm:gap-2 sm:rounded-full sm:text-sm ${
                    isActive ? 'border-navy bg-navy text-cream' : 'border-cream bg-white hover:border-gold hover:bg-cream'
                  }`}>
                  <Icon className={`size-5 shrink-0 ${isActive ? 'text-gold' : 'text-orange'}`} aria-hidden="true" />
                  <span className="sm:hidden">{c.short}</span>
                  <span className="hidden sm:inline">{c.title}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
