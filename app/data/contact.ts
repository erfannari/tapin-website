import type { LocaleText } from './stats'

export const contact = {
  company: 'شرکت توسعه تجارت هوشمند ماد',
  phone: '۰۲۱-۹۲۱۲۷',
  phoneHours: { fa: 'از ساعت ۹:۰۰ الی ۱۶:۳۰', en: '09:00–16:30' } satisfies LocaleText,
  email: 'info@tapin.ir',
  address: {
    fa: 'تهران، خیابان آزادی، خیابان جمال‌زاده شمالی، کوچه بزمه، پلاک ۱۰، طبقه اول',
    en: 'No. 10, Bazmeh Alley, N. Jamalzadeh St., Azadi St., Tehran'
  } satisfies LocaleText,
  postalCode: '۱۴۱۹۹۸۳۹۱۱'
}

export const shipmentVolumes: LocaleText[] = [
  { fa: '۱ تا ۵ مرسوله', en: '1–5 shipments' },
  { fa: '۵ تا ۱۰ مرسوله', en: '5–10 shipments' },
  { fa: '۱۰ تا ۲۰ مرسوله', en: '10–20 shipments' },
  { fa: 'بیش از ۲۰ مرسوله', en: 'More than 20 shipments' }
]

export const referralSources: LocaleText[] = [
  { fa: 'جستجو در گوگل', en: 'Google search' },
  { fa: 'اینستاگرام', en: 'Instagram' },
  { fa: 'نمایشگاه و رویدادها', en: 'Events' },
  { fa: 'معرفی دوستان', en: 'Referral' },
  { fa: 'پنل مدیریت وردپرس', en: 'WordPress admin' },
  { fa: 'آپارات', en: 'Aparat' },
  { fa: 'ایسمینار', en: 'Iseminar' },
  { fa: 'توییتر (X)', en: 'X (Twitter)' },
  { fa: 'سایر', en: 'Other' }
]
