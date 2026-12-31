import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function NotFound() {
  return (
    <div className="px-4 py-24 text-center">
      <Helmet>
        <title>الصفحة غير موجودة – Made For You</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <p className="font-display text-7xl font-bold text-gold">404</p>
      <h1 className="mt-3 text-2xl font-extrabold">الصفحة دي مش موجودة</h1>
      <Link to="/" className="mt-6 inline-block rounded-full bg-navy px-7 py-3 font-bold text-cream hover:bg-orange">
        ارجع للرئيسية
      </Link>
    </div>
  )
}
