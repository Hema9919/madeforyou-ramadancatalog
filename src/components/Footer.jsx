import { Gift, Phone } from 'lucide-react'
import { SITE } from '../data/site'
import { OPEN_EVENT } from '../utils/prize'
import { SocialLinks } from './Icons'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="border-t-4 border-gold bg-navy pb-24 text-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 pt-10 text-center">
        <Logo alt={SITE.name} className="h-20 w-20 rounded-full bg-cream object-contain p-1" />
        <p className="max-w-md text-sm leading-7">{SITE.slogan}</p>
        <SocialLinks items={SITE.socials} className="border border-cream/30" />
        <a href={`tel:${SITE.phone}`} className="flex items-center gap-2 font-semibold hover:text-gold">
          <span dir="ltr">{SITE.phone}</span>
          <Phone className="size-4" aria-hidden="true" />
        </a>
        <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
          className="flex items-center gap-2 text-sm text-gold underline-offset-4 hover:underline">
          <Gift className="size-4" aria-hidden="true" /> هديتك من عجلة الحظ
        </button>
        <p className="text-xs text-cream/60">
          © {new Date().getFullYear()} <bdi>{SITE.name}</bdi> — جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  )
}
