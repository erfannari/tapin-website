import type { LocaleText } from './stats'

export const subscriptionIncludes: LocaleText[] = [
  { fa: 'استعلام کرایه پستی', en: 'Postage quotes' },
  { fa: 'صدور بارکد و لیبل', en: 'Barcodes and labels' },
  { fa: 'پشتیبانی و پیگیری خدمات', en: 'Support and follow-up' },
  { fa: 'داشبورد مدیریتی به تفکیک وضعیت مرسوله', en: 'Dashboard by shipment status' },
  { fa: 'اتصال به حمل‌کننده‌هایی مانند پست و تیپاکس', en: 'Carriers such as Post and Tipax' }
]

export const customizeOptions = [
  {
    title: { fa: 'نحوه ارسال', en: 'How you ship' },
    items: [
      { fa: 'ارسال از یک نقطه', en: 'From one origin' },
      { fa: 'ارسال از چند نقطه', en: 'From multiple origins' }
    ]
  },
  {
    title: { fa: 'آماده‌سازی و ارسال', en: 'Prep and dispatch' },
    items: [
      { fa: 'توسط انبار', en: 'By warehouse' },
      { fa: 'توسط فروشگاه شما', en: 'By your store' }
    ]
  },
  {
    title: { fa: 'نحوه پرداخت', en: 'Payment' },
    items: [
      { fa: 'آنلاین', en: 'Online' },
      { fa: 'پس‌کرایه', en: 'Collect freight' },
      { fa: 'درب منزل — COD', en: 'Cash on delivery' }
    ]
  }
]

export const aboutStory: LocaleText[] = [
  {
    fa: 'تاپین از دغدغه تحویل کتاب به درب خانه شکل گرفت. ایده اولیه یک پاساژ آنلاین کتاب بود؛ اما نیاز واقعی کاربران، دریافت سریع‌تر کتاب در محل زندگی‌شان بود.',
    en: 'Tapin started with doorstep book delivery. The first idea was an online book bazaar; what people actually needed was the book at home, faster.'
  },
  {
    fa: 'با پیوستن توان فنی به تیم، این فکر از یک کتابفروشی فراتر رفت و به پلتفرم تحویل در محل تبدیل شد. امروز تاپین هاب لجستیک فروشگاه‌های آنلاین است: ثبت مرسوله، اتصال به شرکت‌های حمل، لیبل، رهگیری و گزارش مالی در یک زیرساخت.',
    en: 'Engineering joined the team, and the idea left the bookstore. Tapin is now the logistics hub for online stores: register, carriers, labels, tracking, and finance in one system.'
  },
  {
    fa: 'تاپین محصول شرکت توسعه تجارت هوشمند ماد است. ما زیرساخت ارسال را می‌سازیم تا فروشگاه‌ها مثل کسب‌وکارهای بزرگ ارسال کنند، بدون اینکه یک تیم لجستیک بزرگ استخدام کنند.',
    en: 'Tapin is a product of MAD Intelligent Commerce Development. We build shipping infrastructure so stores ship like large operators — without hiring a large logistics team.'
  }
]
