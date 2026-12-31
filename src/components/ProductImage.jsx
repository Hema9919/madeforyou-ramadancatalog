import { placeholderFor } from '../data/products'

// لو الصورة مش موجودة أو اسمها غلط بتظهر صورة مؤقتة بدل أيقونة مكسورة
export default function ProductImage({ src, category, ...props }) {
  return (
    <img src={src} {...props}
      onError={(e) => {
        e.currentTarget.onerror = null
        e.currentTarget.src = placeholderFor(category)
      }} />
  )
}
