import { SITE } from '../data/site'

export const whatsappLink = (message) =>
  `https://wa.me/${SITE.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`

export const generalMessage = () => 'أهلًا Made For You، عايز أستفسر عن منتجات رمضان.'

export const questionMessage = (product) =>
  `أهلًا Made For You، عندي سؤال عن: ${product.name} (${product.id})\n${window.location.origin}/product/${product.id}`

export function orderMessage(order, note) {
  const { lines, gift } = order

  const items = lines.map((l, i) =>
    [
      `${i + 1}) ${l.product.name} (${l.product.id})`,
      l.optionLabel && `   النوع: ${l.optionLabel}`,
      `   الكمية: ${l.qty}`,
      l.total == null ? '   السعر: يتأكد على واتساب' : `   السعر: ${l.unit} × ${l.qty} = ${l.total} جنيه`,
    ]
      .filter(Boolean)
      .join('\n'),
  )

  const giftLine =
    gift &&
    {
      discount: () => `خصم ${gift.percent}% على الأوردر`,
      'drop-burner': () => `${gift.product.name} (مجانًا)`,
      keychains2: () =>
        `ميداليتين مجانًا: ${gift.products
          .map((p) => (p ? `${p.name.trim()} (${p.id})` : 'هختارها معاكم'))
          .join(' + ')}`,
    }[gift.type]()

  return [
    'أهلًا Made For You، عايز أأكد الأوردر ده:',
    '',
    ...items,
    '',
    (order.discount > 0 || order.offerSaving > 0) && `المجموع: ${order.subtotal} جنيه`,
    order.offerSaving > 0 && `توفير عرض الميداليات: ${order.offerSaving} جنيه`,
    order.discount > 0 && `خصم ${gift.percent}%: ${order.discount} جنيه`,
    `الإجمالي: ${order.total} جنيه${order.hasUnpriced ? ' + المنتجات اللي سعرها لسه هيتأكد' : ''}`,
    giftLine && `هديتي: ${giftLine}`,
    note.trim() && `ملاحظات: ${note.trim()}`,
    '',
    'الاسم:',
    'المحافظة والعنوان:',
  ]
    .filter((line) => line || line === '')
    .join('\n')
}
