import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { CUSTOM_NOTE, formatSize } from '../data/products'
import { addToCart } from '../utils/cart'
import { priceOptions } from '../utils/price'
import Price from './Price'
import ProductImage from './ProductImage'

export default function ProductCard({ product }) {
  // الميداليات ملهاش أنواع
  const options = product.category === 'keychains' ? [] : priceOptions(product.price)
  const [option, setOption] = useState(options[0]?.label ?? '')

  const add = () => {
    addToCart(product.id, option, 1)
    toast.success(`${product.name.trim()} اتضاف للسلة`, { id: product.id })
  }

  return (
    <article className="group relative flex h-full flex-col rounded-t-[999px] rounded-b-2xl border border-cream bg-white p-2 transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl hover:shadow-navy/10">
      <div className="aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-xl bg-cream">
        <ProductImage src={product.images[0]} category={product.category} alt={product.name} loading="lazy"
          width="600" height="750" className="size-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-2 pt-3">
        <h3 className="font-bold">{product.name}</h3>
        <dl className="mt-1 space-y-0.5 text-xs leading-5 text-navy/70">
          <div><dt className="inline font-bold">الخامة: </dt><dd className="inline">{product.material ?? 'اسألنا على واتساب'}</dd></div>
          <div><dt className="inline font-bold">المقاس: </dt><dd className="inline">{formatSize(product.size)}</dd></div>
        </dl>
        <p className="mt-2 rounded-lg bg-cream/60 px-2 py-1 text-center text-xs font-bold">{CUSTOM_NOTE}</p>
        <div className="mt-auto pt-3">
          <Price price={product.price} />
        </div>

        {/* relative z-10 عشان الأزرار تشتغل فوق رابط الكارت */}
        {options.length > 1 && (
          <select value={option} onChange={(e) => setOption(e.target.value)} aria-label={`نوع ${product.name}`}
            className="relative z-10 mt-2 w-full rounded-full border border-cream bg-white px-3 py-1.5 text-xs font-bold">
            {options.map(({ label }) => (
              <option key={label} value={label}>{label}</option>
            ))}
          </select>
        )}
        <button type="button" onClick={add}
          className="relative z-10 mt-2 flex items-center justify-center gap-2 rounded-full bg-navy py-2 text-sm font-bold text-cream transition hover:bg-orange hover:text-white active:scale-95">
          <ShoppingBag className="size-4 shrink-0" aria-hidden="true" />
          أضف للسلة
        </button>

        {/* after:inset-0 بيخلي باقي الكارت يفتح التفاصيل */}
        <Link to={`/product/${product.id}`}
          className="mt-2 flex items-center justify-center gap-1 text-xs font-bold after:absolute after:inset-0 hover:text-orange">
          عرض التفاصيل
          <ArrowLeft className="size-3 transition group-hover:-translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
