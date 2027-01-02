import { useSyncExternalStore } from 'react'
import { PRODUCTS } from '../data/products'

const KEY = 'mfy-cart'
export const OPEN_CART_EVENT = 'mfy:open-cart'
export const MAX_QTY = 99
export const openCart = () => window.dispatchEvent(new Event(OPEN_CART_EVENT))

const EMPTY = { items: [], giftIds: ['', ''], note: '' }

// بنحفظ كود المنتج والنوع والكمية بس، والأسعار بتتقرا من products.js
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    const items = saved.items.filter((i) => PRODUCTS.some((p) => p.id === i.id) && i.qty > 0)
    return { ...EMPTY, ...saved, items }
  } catch {
    return EMPTY
  }
}

let state = load()
const listeners = new Set()

function update(next) {
  state = { ...state, ...next }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* السلة هتفضل شغالة من غير حفظ */
  }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const useCart = () => useSyncExternalStore(subscribe, () => state)

const same = (a, id, option) => a.id === id && a.option === option
const clamp = (qty) => Math.min(MAX_QTY, Math.max(1, qty))

export function addToCart(id, option, qty) {
  const exists = state.items.some((i) => same(i, id, option))
  update({
    items: exists
      ? state.items.map((i) => (same(i, id, option) ? { ...i, qty: clamp(i.qty + qty) } : i))
      : [...state.items, { id, option, qty: clamp(qty) }],
  })
}

export const setQty = (id, option, qty) =>
  update({ items: state.items.map((i) => (same(i, id, option) ? { ...i, qty: clamp(qty) } : i)) })

export const removeItem = (id, option) =>
  update({ items: state.items.filter((i) => !same(i, id, option)) })

export const setGiftId = (index, id) =>
  update({ giftIds: state.giftIds.map((old, i) => (i === index ? id : old)) })
export const setNote = (note) => update({ note })
export const clearCart = () => update(EMPTY)
