export const SITE = {
  name: 'Made For You',
  slogan: 'الشيء الذي يُصنع خصيصًا لك… أو لشخص عزيز عليك له طابع وشعور خاص',
  phone: '+201015550181',
  logo: '/images/logo.png',
  socials: [
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/madeforyou9910/' },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/61574318055629/' },
    { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@madeforyou9910' },
  ],
}

// لتغيير البانرات: استبدل المسارات بصورك (ديسكتوب 1600×640، موبايل 800×1000)
export const SLIDES = [
  {
    title: 'رمضان على ذوقك',
    text: 'فوانيس وهدايا باسمك أو باسم اللي بتحبه.',
    cta: 'شوف الفوانيس',
    to: '/#lanterns',
    desktop: '/images/banners/banner-1-desktop.svg',
    mobile: '/images/banners/banner-1-mobile.svg',
  },
  {
    title: 'عدّ الأيام بفرحة',
    text: 'تقويمات ونتائج رمضانية تقدر تخصصها لبيتك.',
    cta: 'شوف تقويم رمضان',
    to: '/#calendars',
    desktop: '/images/banners/banner-2-desktop.svg',
    mobile: '/images/banners/banner-2-mobile.svg',
  },
]

// // استبدلها بسكرين شوتات حقيقية من عملائك
// export const REVIEWS = [1, 2, 3, 4, 5, 6, 7].map((n) => `/images/reviews/review-${n}.jpg`)

// Customer Reviews Images
export const REVIEWS = [1, 2, 3, 4, 5, 6, 7].map(
  (n) => `/images/reviews/review-${n}.jpg`
);

// Customer Video Reviews
export const REVIEW_VIDEOS = [1, 2, 3, 4].map(
  (n) => `/images/reviews/view-${n}.mp4`
);
