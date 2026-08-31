import type { LocaleText } from './stats'

export interface FeatureItem {
  id: string
  group: string
  title: LocaleText
  subtitle?: LocaleText
  description: LocaleText
}

export const featureGroups = [
  { id: 'register', title: { fa: 'ثبت', en: 'Register' } },
  { id: 'pricing', title: { fa: 'محاسبه و پرداخت', en: 'Rates & pay' } },
  { id: 'address', title: { fa: 'آدرس‌نویسی', en: 'Labels' } },
  { id: 'pickup', title: { fa: 'جمع‌آوری', en: 'Pickup' } },
  { id: 'tracking', title: { fa: 'رهگیری', en: 'Tracking' } },
  { id: 'panel', title: { fa: 'پنل مدیریتی', en: 'Panel' } }
] as const

export const features: FeatureItem[] = [
  { id: 'auto-register', group: 'register', title: { fa: 'ثبت خودکار', en: 'Auto register' }, subtitle: { fa: 'ووکامرس و API', en: 'WooCommerce & API' }, description: { fa: 'با افزونه ووکامرس یا وب‌سرویس سفارش ثبت کنید.', en: 'Register orders via the WooCommerce plugin or the API.' } },
  { id: 'manual-register', group: 'register', title: { fa: 'ثبت دستی', en: 'Manual register' }, subtitle: { fa: 'پنل کاربری', en: 'Panel' }, description: { fa: 'دستی یا انبوه از اکسل در پنل.', en: 'Manual or bulk Excel upload in the panel.' } },
  { id: 'quote', group: 'pricing', title: { fa: 'استعلام قیمت', en: 'Rate quote' }, description: { fa: 'هزینه حمل‌کنندگان را مقایسه کنید.', en: 'Compare carrier rates in a few clicks.' } },
  { id: 'insurance', group: 'pricing', title: { fa: 'بیمه اختصاصی', en: 'Insurance' }, description: { fa: 'پوشش خسارت مرسوله با بیمه تاپین.', en: 'Tapin insurance covers shipment damage.' } },
  { id: 'rate-models', group: 'pricing', title: { fa: 'محاسبه هزینه', en: 'Rate models' }, description: { fa: 'تعرفه ثابت، رایگان یا داینامیک.', en: 'Flat, free, or dynamic rates.' } },
  { id: 'pay-types', group: 'pricing', title: { fa: 'نحوه پرداخت', en: 'Payment' }, description: { fa: 'پیش‌کرایه، پس‌کرایه و COD.', en: 'Prepaid, collect, and COD.' } },
  { id: 'invoice', group: 'address', title: { fa: 'فاکتور A5', en: 'A5 invoice' }, description: { fa: 'فاکتور در لحظه از اطلاعات محصول.', en: 'Generate an A5 invoice instantly.' } },
  { id: 'label', group: 'address', title: { fa: 'پرینت لیبل', en: 'Print labels' }, description: { fa: 'لیبل تک و انبوه با چند کلیک.', en: 'Print single or bulk shipping labels.' } },
  { id: 'office-drop', group: 'pickup', title: { fa: 'تحویل حضوری', en: 'Office drop-off' }, description: { fa: 'آماده‌سازی در محل قبل از دفتر پست و تیپاکس.', en: 'Prepare at home, then drop at Post or Tipax.' } },
  { id: 'door-pickup', group: 'pickup', title: { fa: 'جمع‌آوری درب محل', en: 'Door pickup' }, description: { fa: 'جمع‌آوری مرسوله از محل کسب‌وکار.', en: 'Pickup from your business address.' } },
  { id: 'order-track', group: 'tracking', title: { fa: 'پیگیری مرسولات', en: 'Order tracking' }, description: { fa: 'وضعیت هر سفارش در پنل.', en: 'See every order status in the panel.' } },
  { id: 'sms', group: 'tracking', title: { fa: 'اطلاع‌رسانی پیامکی', en: 'SMS updates' }, description: { fa: 'مشتری در جریان مراحل ارسال.', en: 'Keep the customer informed by SMS.' } },
  { id: 'support', group: 'tracking', title: { fa: 'پشتیبانی اختصاصی', en: 'Support' }, description: { fa: 'تاپین حافظ منافع شما در شرکت حمل.', en: 'Tapin represents you with the carrier.' } },
  { id: 'track-page', group: 'tracking', title: { fa: 'صفحه رهگیری اختصاصی', en: 'Tracking page' }, description: { fa: 'مشتری با یک کلیک مرسوله را دنبال می‌کند.', en: 'Customers follow the parcel in one click.' } },
  { id: 'dashboard', group: 'panel', title: { fa: 'داشبورد مدیریتی', en: 'Dashboard' }, description: { fa: 'گزارش فروش و عملیاتی فروشگاه.', en: 'Sales and operations reports.' } },
  { id: 'finance', group: 'panel', title: { fa: 'گزارشات مالی', en: 'Finance' }, description: { fa: 'صورت‌حساب و هزینه ارسال.', en: 'Statements and shipping cost.' } },
  { id: 'subpanel', group: 'panel', title: { fa: 'پنل سفارشی', en: 'Sub-panels' }, description: { fa: 'شعب را با زیرپنل مدیریت کنید.', en: 'Manage branches with sub-panels.' } },
  { id: 'customers', group: 'panel', title: { fa: 'بانک مشتریان', en: 'Address book' }, description: { fa: 'فاکتور خودکار برای گیرندگان تکراری.', en: 'Auto invoices for returning recipients.' } },
  { id: 'products', group: 'panel', title: { fa: 'ثبت محصولات', en: 'Saved products' }, description: { fa: 'محصولات ثابت را یک‌بار ثبت کنید.', en: 'Save products so you do not retype them.' } },
  { id: 'affiliate', group: 'panel', title: { fa: 'بازاریابی', en: 'Referral' }, description: { fa: 'سهم معرفی برای فروشگاه‌های ارجاعی.', en: 'Earn when stores you refer join Tapin.' } }
]
