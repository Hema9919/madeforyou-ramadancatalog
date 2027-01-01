export const PLAIN_LABEL = 'سادة'
export const CUSTOM_LABEL = 'مطبوع صورة وحفر اسم'
// بيرجع قائمة موحدة سواء المنتج ليه سعر واحد أو سعرين
export function priceOptions(price) {
  if (price == null) return []
  if (!Array.isArray(price)) return [{ label: 'السعر', value: price }]
  return [PLAIN_LABEL, CUSTOM_LABEL]
    .map((label, i) => ({ label, value: price[i] }))
    .filter((option) => option.value != null)
}

export const discounted = (value, percent) => Math.round(value * (1 - percent / 100))
