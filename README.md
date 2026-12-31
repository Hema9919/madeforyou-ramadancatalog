# Made For You – Ramadan Collection

## التشغيل

```bash
npm install
npm run dev      # للتجربة
npm run build    # قبل الرفع
```

## لو هتنقل الكود لمشروعك الحالي
خد نسخة احتياطية الأول، وبعدين انسخ `src/` و`public/` و`index.html` و`vite.config.js` و`vercel.json`.
مش محتاج تغيّر `package.json`.

## إضافة المنتجات والصور
1. حط الصور في فولدر القسم جوه `public/images/`:
   - `lanter` الفوانيس
   - `burner` المباخر والديكورات
   - `calender` التقويم
   - `keymedal` ميداليات المفاتيح
2. في `src/data/products.js` ضيف أو عدّل سطر المنتج:
   `item('فانوس بالاسم', 'خشب', [30, 15, 15], ['lamp-1.jpg', 'lamp-2.jpg']),`
   المقاس بالترتيب: ارتفاع، عرض، طول (سم).

أسماء الملفات لازم تتكتب بالظبط، والحروف الكبيرة والصغيرة بتفرق على Vercel (`.JPG` غير `.jpg`).
الأفضل أسماء إنجليزي من غير مسافات، وصور بنسبة 4:5 وحجم أقل من 300KB للصورة.

## محتوى مؤقت تاني
- اللوجو: `public/images/logo.png`
- البانرات: `src/data/site.js` (ديسكتوب 1600×640، موبايل 800×1000)
- آراء العملاء: `public/images/reviews/` ثم `REVIEWS` في `site.js`

## ملاحظات
- عجلة الحظ: الجوائز التلاتة بنفس الاحتمال، والمنع على نفس المتصفح فقط (LocalStorage)،
  والعميل يقدر يمسحه. راجع أي هدية بنفسك قبل تأكيد الأوردر.
- لتجربة العجلة تاني امسح `mfy-gift-prize` و`mfy-gift-seen` من LocalStorage.
# madeforyou-ramadancatalog
