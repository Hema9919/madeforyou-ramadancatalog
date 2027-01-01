import { SITE } from '../data/site'
import { CUSTOM_NOTE, formatSize } from '../data/products'
import { readPrize } from './prize'
import { discounted } from './price'

export const whatsappLink = (message) =>
  `https://wa.me/${SITE.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`

export const generalMessage = () => 'أهلًا Made For You، عايز أستفسر عن منتجات رمضان.'

export function productMessage(product, option) {
  // المنتجات اللي سعرها ثابت مالهاش خصم
  const fixed = product.price !== null && typeof product.price === 'object' && 'fixed' in product.price
  const prize = fixed ? null : readPrize()
  if (fixed) option = null
  return [
    'أهلًا Made For You، عايز أطلب المنتج ده:',
    `• المنتج: ${product.name}`,
    `• الكود: ${product.id}`,
    product.material && `• الخامة: ${product.material}`,
    product.size && `• المقاس: ${formatSize(product.size)}`,
    option && `• النوع: ${option.label === 'السعر' ? 'حسب المعروض' : option.label}`,
    option && prize?.discount > 0 && `• السعر الأصلي: ${option.value} جنيه`,
    option && prize?.discount > 0 && `• السعر بعد الخصم: ${discounted(option.value, prize.discount)} جنيه`,
    option && prize?.discount === 0 && `• السعر: ${option.value} جنيه`,
    prize && `• هديتي من العجلة: ${prize.label}`,
    fixed && product.price.fixed != null && `• السعر: ${product.price.fixed} جنيه`,
    !(option && prize) && !(fixed && product.price.fixed != null) && 'عايز أعرف السعر.',
    `(${CUSTOM_NOTE} — هبعت الاسم أو الصورة لو محتاج)`,
    `• الرابط: ${window.location.origin}/product/${product.id}`,
  ]
    .filter(Boolean)
    .join('\n')
}