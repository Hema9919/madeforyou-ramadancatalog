import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Gift, ShoppingBag, Trash2, X } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '../data/products'
import usePrize from '../hooks/usePrize'
import { OPEN_CART_EVENT, clearCart, openCart, removeItem, setGiftId, setNote, setQty, useCart } from '../utils/cart'
import { buildOrder } from '../utils/order'
import { openWheel } from '../utils/prize'
import { orderMessage, whatsappLink } from '../utils/whatsapp'
import { WhatsAppIcon } from './Icons'
import ProductImage from './ProductImage'
import QuantityStepper from './QuantityStepper'

const keychains = PRODUCTS.filter((p) => p.category === 'keychains')

function Line({ line }) {
  const { product, option, qty, isKeychain } = line
  const hidden = !isKeychain && line.hidden

  return (
    <li className="flex gap-3 rounded-2xl border border-cream bg-white p-2">
      <ProductImage src={product.images[0]} category={product.category} alt="" className="h-20 w-16 shrink-0 rounded-xl object-cover" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-bold">{product.name}</h3>
          <button type="button" onClick={() => removeItem(product.id, option)} aria-label={`احذف ${product.name}`}
            className="shrink-0 text-navy/50 transition hover:text-orange">
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
        </div>
        {line.optionLabel && <p className="text-xs text-navy/70">{line.optionLabel}</p>}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <QuantityStepper value={qty} onChange={(n) => setQty(product.id, option, n)} label={`كمية ${product.name}`} />
          {!hidden && (
            <p className="text-sm font-extrabold text-orange">
              {line.total == null ? (
                'السعر على واتساب'
              ) : (
                `${line.total} جنيه`
              )}
            </p>
          )}
        </div>
      </div>
    </li>
  )
}

function GiftBox({ gift, giftIds }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-gold bg-cream/60 p-3">
      <p className="flex items-center gap-2 font-extrabold">
        <Gift className="size-5 shrink-0 text-orange" aria-hidden="true" />
        {gift.type === 'discount' && `هديتك: خصم ${gift.percent}% على الأوردر كله`}
        {gift.type === 'drop-burner' && `هديتك: ${gift.product.name} مجانًا مع الأوردر`}
        {gift.type === 'keychains2' && 'هديتك: ميداليتين مجانًا مع الأوردر'}
      </p>
      {gift.type === 'keychains2' &&
        giftIds.map((giftId, index) => (
          <label key={index} className="mt-2 block text-sm font-bold">
            {index === 0 ? 'الميدالية الأولى' : 'الميدالية التانية'}
            <select value={giftId} onChange={(e) => setGiftId(index, e.target.value)}
              className="mt-1 w-full rounded-xl border border-cream bg-white p-2">
              <option value="">هختارها على واتساب</option>
              {keychains.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </label>
        ))}
    </div>
  )
}

const Row = ({ label, value, className = '' }) => (
  <div className={`flex justify-between gap-3 ${className}`}>
    <dt>{label}</dt>
    <dd>{value} جنيه</dd>
  </div>
)

export default function Cart() {
  const dialog = useRef(null)
  const cart = useCart()
  const prize = usePrize()
  const order = buildOrder(cart, prize)

  useEffect(() => {
    const open = () => !dialog.current.open && dialog.current.showModal()
    window.addEventListener(OPEN_CART_EVENT, open)
    return () => window.removeEventListener(OPEN_CART_EVENT, open)
  }, [])

  const close = () => dialog.current.close()

  return (
    <>
      {order.count > 0 && (
        <button type="button" onClick={openCart} aria-label={`افتح السلة، فيها ${order.count} قطعة`}
          className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-navy text-cream shadow-lg shadow-navy/30 transition hover:scale-110">
          <ShoppingBag className="size-7" aria-hidden="true" />
          <span className="absolute -top-1 -left-1 grid h-6 min-w-6 place-items-center rounded-full bg-orange px-1 text-xs font-extrabold text-white">
            {order.count}
          </span>
        </button>
      )}

      <dialog ref={dialog} aria-labelledby="cart-title"
        onClick={(e) => e.target === dialog.current && close()}
        className="m-0 mr-auto h-dvh max-h-dvh w-[min(100vw,420px)] max-w-none bg-paper p-0 text-navy">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between bg-navy px-4 py-3 text-cream">
            <h2 id="cart-title" className="font-display text-2xl font-bold">سلة الأوردر</h2>
            <button type="button" onClick={close} aria-label="إغلاق السلة" className="grid size-9 place-items-center rounded-full bg-cream/10">
              <X className="size-5" />
            </button>
          </div>

          {order.count === 0 ? (
            <div className="p-8 text-center">
              <ShoppingBag className="mx-auto size-12 text-gold" aria-hidden="true" />
              <p className="mt-3 font-bold">السلة لسه فاضية</p>
              <Link to={`/#${CATEGORIES[0].id}`} onClick={close}
                className="mt-4 inline-block rounded-full bg-navy px-6 py-3 font-bold text-cream">
                ابدأ التسوق
              </Link>
            </div>
          ) : (
            <div className="flex-1 space-y-3 overflow-y-auto p-3">
              <ul className="space-y-2">
                {order.lines.map((line) => (
                  <Line key={`${line.id}-${line.option}`} line={{ ...line, hidden: !prize }} />
                ))}
              </ul>

              {order.gift && <GiftBox gift={order.gift} giftIds={cart.giftIds} />}

              <label className="block text-sm font-bold">
                الأسماء المطلوب كتابتها أو أي ملاحظات
                <textarea value={cart.note} onChange={(e) => setNote(e.target.value)} rows="2" maxLength={300}
                  className="mt-1 w-full rounded-xl border border-cream bg-white p-2 font-normal"
                  placeholder="مثال: الفانوس باسم أحمد" />
              </label>
              <p className="text-xs text-navy/70">لو عايز تطبع صورة، ابعتها على واتساب بعد رسالة الأوردر.</p>

              {!order.needsWheel && (
                <dl className="space-y-1 rounded-2xl bg-white p-3 text-sm">
                  {(order.discount > 0 || order.offerSaving > 0) && <Row label="المجموع" value={order.subtotal} />}
                  {order.offerSaving > 0 && <Row label="عرض الميداليتين" value={`- ${order.offerSaving}`} className="text-orange" />}
                  {order.discount > 0 && <Row label={`خصم ${order.gift.percent}%`} value={`- ${order.discount}`} className="text-orange" />}
                  <Row label="الإجمالي" value={order.total} className="border-t border-cream pt-2 text-lg font-extrabold" />
                  {order.hasUnpriced && <p className="text-xs text-navy/70">فيه منتجات سعرها هيتأكد على واتساب ومش داخلة في الإجمالي.</p>}
                  <p className="text-xs text-navy/70">مصاريف التوصيل بتتأكد على واتساب.</p>
                </dl>
              )}

              {order.needsWheel ? (
                <button type="button" onClick={openWheel}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-orange py-3 font-bold text-white">
                  <Gift className="size-5" aria-hidden="true" /> لفّ العجلة واعرف السعر والهدية
                </button>
              ) : (
                <a href={whatsappLink(orderMessage(order, cart.note))} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 rounded-full bg-navy py-3 text-lg font-bold text-cream transition hover:bg-orange hover:text-white">
                  <WhatsAppIcon /> ابعت الأوردر على واتساب
                </a>
              )}

              <button type="button" onClick={clearCart} className="w-full py-2 text-sm text-navy/60 underline">
                فضّي السلة
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  )
}
