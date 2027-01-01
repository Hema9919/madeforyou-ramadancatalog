// ───────────── إضافة المنتجات ─────────────
// كل سطر = منتج:  item(الاسم, الخامة, المقاس, الصور, السعر)
//
//   item('فانوس', 'خشب', [30, 15, 15], ['1.jpg'], [150, 200]),   ← سعرين: [سادة, بالاسم أو الطباعة]
//   item('مبخرة', 'خشب', [20, 10], ['2.jpg'], 120),              ← سعر واحد
//
// السعر بالجنيه قبل الخصم. لو null هيظهر "السعر عبر واتساب".
//
// الميداليات: سعر واحد من غير خصم، اكتب رقم بس:  item('ميدالية فانوس', null, null, [], 50),
//
// المقاس: [الارتفاع, العرض, الطول] بالسنتيمتر
// الصور: أسماء الملفات جوه فولدر القسم، وأول صورة هي صورة الكارت
// أي حاجة لسه مش جاهزة اكتب مكانها null (والصور [])
// مهم: ضيف المنتجات الجديدة في آخر القائمة، عشان روابط المنتجات القديمة ماتتغيرش

const item = (name, material = null, size = null, images = [], price = null) => ({ name, material, size, images, price })

export const CUSTOM_NOTE = 'متاح قص أي اسم أو طباعة أي صورة'
export const PRICE_NOTE = 'السعر عبر واتساب'

export const CATEGORIES = [
  {
    id: 'lanterns',
    folder: 'lanter',
    title: 'الفوانيس',
    short: 'الفوانيس',
    subtitle: 'فوانيس مضيئة تنوّر بيتك في رمضان',
    items: [
      item('فانوس ثماني مضيء', 'خشب MDF 2.5 مل', [20, 13, 13], ['lanter-1.jpg'], [null, 240]),
      item('فانوس سداسي مضيء', 'خشب MDF 2.5 مل', [25, 14, 12], ['lanter-2.jpg'], [null, 220]),
      item('فانوس رباعي مضيء', 'خشب MDF 2.5 مل', [25, 10, 10], ['lanter-3.jpg'], [null, 200]),
      item('فانوس سداسي مضيء بدرج', 'خشب MDF 2.5 مل', [25, 15, 15], ['lanter-4.jpg'], [null, 310]),
      item('فانوس خماسي مضيء', 'خشب MDF 2.5 مل', [35, 24, 24], ['lanter-5.jpg'], [null, 350]),
      item('فانوس رباعي مضيء', 'خشب MDF 2.5 مل', [30, 10, 10], ['lanter-6.jpg'], [null, 210]),
      item('فانوس رباعي مضيء', 'خشب MDF 2.5 مل', [20, 12, 12], ['lanter-7.jpg'], [null, 220]),
      item('فانوس رباعي مضيء', 'خشب MDF 2.5 مل', [25, 12, 12], ['lanter-8.jpg'], [null, 250]),
      item('فانوس سداسي مضيء', 'خشب MDF 2.5 مل', [40, 35, 35], ['lanter-9.jpg'], [null, 510]),
      item('فانوس رباعي مضيء', 'خشب MDF 2.5 مل', [20, 13, 13], ['lanter-10.jpg'], [null, 190]),
      item('فانوس رباعي هلال مضيء', 'خشب MDF 2.5 مل', [30, 12, 12], ['lanter-11.jpg'], [null, 220]),
      item('فانوس سداسي مضيء', 'خشب MDF 2.5 مل', [65, 30, 30], ['lanter-12.jpg'], [null, 610]),
      item('فانوس ثماني مضيء', 'خشب MDF 2.5 مل', [35, 15, 15], ['lanter-13.jpg'], [null, 220]),
      item('فانوس سداسي تاج مضيء', 'خشب MDF 2.5 مل', [40, 15, 15], ['lanter-14.jpg'], [null, 310]),
      item('فانوس ثماني مضيء', 'خشب MDF 2.5 مل', [60, 25, 25], ['lanter-15.png'], [null, 670]),
    ],  },
  {
    id: 'decor',
    folder: 'burner',
    title: 'المباخر',
    short: 'المباخر',
    subtitle: 'لمسة دافية لكل ركن',
    items: [
      item('مبخرة خشب مرايا', 'خشب MDF 2.5 مل', [20, 10, 10], ['burner-1.jpg'], [100, 110]),
      item('مبخرة أكريليك بشكل ثماني', 'خشب MDF 2.5 مل + أكريليك 2.5 مل', [20, 25], ['burner-2.jpg'], [350, 370]),
      item('مبخرة قوس بقمة هلال', 'خشب MDF 2.5 مل', [30, 15], ['burner-3.jpg'], [130, null]),
      item('مبخرة برج الساعة', 'خشب MDF 2.5 مل', [35, 8.5, 8.5], ['burner-4.jpg'], [190, null]),
      item('مبخرة قطرة', 'خشب MDF 2.5 مل', [23, 12], ['burner-5.jpg'], [120, null]),
      item('مبخرة خشب مموجة', 'خشب MDF 2.5 مل', [15, 10, 10], ['burner-6.jpg'], [130, null]),
      item('مبخرة أسود بكتابة ذهبية', 'خشب MDF 2.5 مل', [25, 30], ['burner-7.jpg'], [140, null]),
      item('مبخرة صندوق خشب أسود ببانوهات ذهبية', 'خشب MDF 2.5 مل', [15, 10, 10], ['burner-8.jpg'], [210, 230]),
      item('مبخرة «رمضان كريم»', 'خشب MDF 2.5 مل', [15, 18], ['burner-9.jpg'], [120, null]),
    ],
  },
          {
    id: 'calendars',
    folder: 'calender',
    title: 'ديكورات رمضانية',
    short: 'ديكورات',
    subtitle: 'عدّاد الأيام والديكورات الرمضانية',
    items: [
      item('تقويم رمضان بالاسم', null, null, [], null),
      item('تقويم الأطفال', null, null, [], null),
      item('نتيجة العيلة', null, null, [], null),
      item('عداد العيد', null, null, [], null),
      item('تقويم الهلال', null, null, [], null),
    ],
  },
{
    id: 'keychains',
    folder: 'keymedal',
    title: 'ميداليات المفاتيح',
    short: 'الميداليات',
    subtitle: "شخصيات رمضان معاك في كل مكان",
    noDiscount: true,
    items: [
      item('ميدالية بكار', 'خشب MDF 5 مل', [4, 6], ['keychain-1.png'], [30, null]),
      item('ميدالية حسونة ', 'خشب MDF 5 مل', [4, 6], ['keychain-2.png'], [30, null]),
      item('ميدالية الأرنب', 'خشب MDF 5 مل', [4, 6], ['keychain-3.png'], [30, null]),
      item('ميدالية القرد', 'خشب MDF 5 مل', [4, 6], ['keychain-4.png'], [30, null]),
      item('ميدالية جرجير', 'خشب MDF 5 مل', [4, 6], ['keychain-5.png'], [30, null]),
      item('ميدالية ظاظا', 'خشب MDF 5 مل', [4, 6], ['keychain-6.png'], [30, null]),
      item('ميدالية فنانيس', 'خشب MDF 5 مل', [4, 6], ['keychain-7.png'], [30, null]),
      item('ميدالية فنانيس', 'خشب MDF 5 مل', [4, 6], ['keychain-8.png'], [30, null]),
      item('ميدالية بسنت', 'خشب MDF 5 مل', [4, 6], ['keychain-9.png'], [30, null]),
      item('ميدالية دياسطي', 'خشب MDF 5 مل', [4, 6], ['keychain-10.png'], [30, null]),
      item('ميدالية بوجي', 'خشب MDF 5 مل', [4, 6], ['keychain-11.jpg'], [30, null]),
      item('ميدالية طمطم', 'خشب MDF 5 مل', [4, 6], ['keychain-12.jpg'], [30, null]),
    ],
  },
]

export const placeholderFor = (categoryId) => `/images/placeholders/${categoryId}.svg`

export const PRODUCTS = CATEGORIES.flatMap((c) =>
  c.items.map((p, i) => ({
    ...p,
    id: `${c.id}-${i + 1}`,
    category: c.id,
    // الميداليات سعرها واحد: لو اتكتب [30, null] بناخد الرقم بس
    price: c.noDiscount ? { fixed: Array.isArray(p.price) ? p.price[0] : p.price } : p.price,
    images: p.images.length
      ? p.images.map((file) => `/images/${c.folder}/${file}`)
      : [placeholderFor(c.id)],
  })),
)

const SIZE_LABELS = ['ارتفاع', 'عرض', 'طول']

export const formatSize = (size) =>
  size ? `${size.map((n, i) => `${SIZE_LABELS[i]} ${n}`).join(' × ')} سم` : 'اسألنا على واتساب'