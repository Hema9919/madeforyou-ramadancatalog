// ───────────── إضافة المنتجات ─────────────
// كل سطر = منتج:  item(الاسم, الخامة, المقاس, الصور)
//
//   item('فانوس بالاسم', 'خشب', [30, 15, 15], ['1.jpg', '2.jpg']),
//
// المقاس: [الارتفاع, العرض, الطول] بالسنتيمتر
// الصور: أسماء الملفات جوه فولدر القسم، وأول صورة هي صورة الكارت
// أي حاجة لسه مش جاهزة اكتب مكانها null (والصور [])
// مهم: ضيف المنتجات الجديدة في آخر القائمة، عشان روابط المنتجات القديمة ماتتغيرش

const item = (name, material = null, size = null, images = []) => ({ name, material, size, images })

export const CUSTOM_NOTE = 'متاح قص أي اسم أو طباعة أي صورة'
export const PRICE_NOTE = 'السعر عبر واتساب'

export const CATEGORIES = [
  {
    id: 'lanterns',
    folder: 'lanter',
    title: 'الفوانيس',
    short: 'الفوانيس',
    subtitle: 'نور رمضان في بيتك',
items: [
item('فانوس ثماني', 'خشب MDF 2.5', [20, 13, 13], ['lanter-1.jpg']),
item('فانوس سداسي', 'خشب MDF 2.5', [25, 14, 12], ['lanter-2.jpg']),
item('فانوس رباعي', 'خشب MDF 2.5', [25, 10, 10], ['lanter-3.jpg']),
item('فانوس سداسي بدرج', 'خشب MDF 2.5', [25, 15, 15], ['lanter-4.jpg']),
item('فانوس خماسي', 'خشب MDF 2.5', [35, 24, 24], ['lanter-5.jpg']),
item('فانوس رباعي', 'خشب MDF 2.5', [30, 10, 10], ['lanter-6.jpg']),
item('فانوس رباعي', 'خشب MDF 2.5', [20, 12, 12], ['lanter-7.jpg']),
item('فانوس رباعي', 'خشب MDF 2.5', [25, 12, 12], ['lanter-8.jpg']),
item('فانوس سداسي', 'خشب MDF 2.5', [40, 35, 35], ['lanter-9.jpg']),
item('فانوس رباعي', 'خشب MDF 2.5', [20, 13, 13], ['lanter-10.jpg']),
item('فانوس رباعي هلال', 'خشب MDF 2.5', [30, 12, 12], ['lanter-11.jpg']),
item('فانوس سداسي', 'خشب MDF 2.5', [65, 30, 30], ['lanter-12.jpg']),
item('فانوس ثماني', 'خشب MDF 2.5', [35, 15, 15], ['lanter-13.jpg']),
item('فانوس سداسي تاج', 'خشب MDF 2.5', [40, 15, 15], ['lanter-14.jpg']),
item('فانوس ثماني', 'خشب MDF 2.5', [60, 25, 25], ['lanter-15.png']),
],  },
 {
    id: 'decor',
    folder: 'burner',
    title: 'المباخر',
    short: 'المباخر',
    subtitle: 'لمسة دافية لكل ركن',
    items: [
      item('مبخرة خشب مرايا', 'خشب MDF 2.5', [20, 10, 10], ['burner-1.jpg']),
      item('مبخرة أكريليك بشكل ثماني', 'خشب MDF 2.5 + أكريليك 2.5', [20, 25], ['burner-2.jpg']),
      item('مبخرة قوس بقمة هلال', 'خشب MDF 2.5', [30, 15], ['burner-3.jpg']),
      item('مبخرة برج الساعة', 'خشب MDF 2.5', [35, 8.5, 8.5], ['burner-4.jpg']),
      item('مبخرة قطرة', 'خشب MDF 2.5', [23, 12], ['burner-5.jpg']),
      item('مبخرة خشب مموجة', 'خشب MDF 2.5', [15, 10, 10], ['burner-6.jpg']),
      item('مبخرة أسود بكتابة ذهبية', 'خشب MDF 2.5', [25, 30], ['burner-7.jpg']),
      item('مبخرة صندوق خشب أسود ببانوهات ذهبية', 'خشب MDF 2.5', [15, 10, 10], ['burner-8.jpg']),
      item('مبخرة «رمضان كريم»', 'خشب MDF 2.5', [15, 18], ['burner-9.jpg']),
    ],
  },
  {
    id: 'calendars',
    folder: 'calender',
    title: ' ديكورات رمضانية',
    short: 'ديكورات',
    subtitle: 'عدّاد الأيام والديكورات الرمضانية',
    items: [
      item('تقويم رمضان بالاسم'),
      item('تقويم الأطفال'),
      item('نتيجة العيلة'),
      item('عداد العيد'),
      item('تقويم الهلال'),
    ],
  },
  {
    id: 'keychains',
    folder: 'keymedal',
    title: 'ميداليات المفاتيح',
    short: 'الميداليات',
    subtitle: 'فوانيس وشخصيات رمضان معاك في كل مكان',
    items: [
      item('ميدالية فانوس'),
      item('ميدالية هلال'),
      item('ميدالية المسحراتي'),
      item('ميدالية مدفع رمضان'),
      item('ميدالية بالاسم'),
    ],
  },
]

export const placeholderFor = (categoryId) => `/images/placeholders/${categoryId}.svg`

export const PRODUCTS = CATEGORIES.flatMap((c) =>
  c.items.map((p, i) => ({
    ...p,
    id: `${c.id}-${i + 1}`,
    category: c.id,
    images: p.images.length
      ? p.images.map((file) => `/images/${c.folder}/${file}`)
      : [placeholderFor(c.id)],
  })),
)

export const formatSize = (size) =>
  size ? `ارتفاع ${size[0]} × عرض ${size[1]} × طول ${size[2]} سم` : 'اسألنا على واتساب'
