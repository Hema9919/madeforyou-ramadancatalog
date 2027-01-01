import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { CUSTOM_NOTE, formatSize } from '../data/products'
import Price from './Price'
import ProductImage from './ProductImage'

export default function ProductCard({ product }) {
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
        {/* after:inset-0 بيخلي الكارت كله قابل للضغط */}
        <Link to={`/product/${product.id}`}
          className="mt-2 flex items-center justify-center gap-2 rounded-full bg-navy py-2 text-sm font-bold text-cream transition after:absolute after:inset-0 group-hover:bg-orange group-hover:text-white">
          عرض التفاصيل
          <ArrowLeft className="size-4 transition group-hover:-translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
