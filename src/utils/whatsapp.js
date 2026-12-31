import { SITE } from '../data/site'
import { CUSTOM_NOTE, formatSize } from '../data/products'
import { readPrize } from './prize'

export const whatsappLink = (message) =>
  `https://wa.me/${SITE.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`

export const generalMessage = () => 'أهلًا Made For You، عايز أستفسر عن منتجات رمضان.'

export function productMessage(product) {
  const prize = readPrize()
  return [
    'أهلًا Made For You، عايز أطلب المنتج ده:',
    `• المنتج: ${product.name}`,
    `• الكود: ${product.id}`,
    product.material && `• الخامة: ${product.material}`,
    product.size && `• المقاس: ${formatSize(product.size)}`,
    'عايز أعرف السعر.',
    `(${CUSTOM_NOTE} — هبعت الاسم أو الصورة لو محتاج)`,
    prize && `• هديتي من العجلة: ${prize.label}`,
    `• الرابط: ${window.location.origin}/product/${product.id}`,
  ]
    .filter(Boolean)
    .join('\n')
}
