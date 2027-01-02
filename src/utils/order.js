import { PRODUCTS } from '../data/products'
import { GIFT_BURNER_ID, KEYCHAIN_OFFER } from '../data/offers'
import { discounted, priceOptions } from './price'

const findProduct = (id) => PRODUCTS.find((p) => p.id === id)

// كل حسابات الأوردر في مكان واحد، عشان السلة ورسالة واتساب يطلعوا نفس الأرقام
export function buildOrder(cart, prize) {
  const lines = cart.items.map((item) => {
    const product = findProduct(item.id)
    const isKeychain = product.category === 'keychains'
    const options = isKeychain ? [] : priceOptions(product.price)
    const option = options.find((o) => o.label === item.option) ?? options[0]
    const unit = isKeychain ? product.price.fixed : (option?.value ?? null)
    return {
      ...item,
      product,
      isKeychain,
      optionLabel: !isKeychain && option && option.label !== 'السعر' ? option.label : '',
      unit,
      total: unit == null ? null : unit * item.qty,
    }
  })

  const priced = lines.filter((l) => l.unit != null)
  const subtotal = priced.reduce((sum, l) => sum + l.total, 0)

  const offerUnit = KEYCHAIN_OFFER.regular / KEYCHAIN_OFFER.quantity
  const keychains = lines
    .filter((l) => l.isKeychain && l.unit === offerUnit)
    .reduce((sum, l) => sum + l.qty, 0)
  const offerSaving =
    Math.floor(keychains / KEYCHAIN_OFFER.quantity) * (KEYCHAIN_OFFER.regular - KEYCHAIN_OFFER.price)

  // الأسعار والهدية مخفيين لحد ما العميل يلف (الميداليات سعرها ظاهر دايمًا)
  const needsWheel = !prize && lines.some((l) => !l.isKeychain)
  // الهدية على أوردر فيه منتج غير الميداليات
  const eligible = Boolean(prize) && lines.some((l) => !l.isKeychain)

  let gift = null
  if (eligible && prize.id === 'drop-burner') {
    gift = { type: prize.id, product: findProduct(GIFT_BURNER_ID) }
  } else if (eligible && prize.id === 'keychains2') {
    gift = { type: prize.id, products: cart.giftIds.map((id) => findProduct(id) ?? null) }
  } else if (eligible && prize.discount) {
    gift = { type: 'discount', percent: prize.discount }
  }

  // الخصم على إجمالي الأوردر كله (بعد عرض الميداليتين)
  const afterOffer = subtotal - offerSaving
  const total = gift?.type === 'discount' ? discounted(afterOffer, gift.percent) : afterOffer

  return {
    lines,
    subtotal,
    discount: afterOffer - total,
    offerSaving,
    total,
    hasUnpriced: priced.length < lines.length,
    count: lines.reduce((sum, l) => sum + l.qty, 0),
    needsWheel,
    gift,
  }
}
