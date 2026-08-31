import type { LocaleText } from './stats'

export interface Integration {
  id: string
  name: string
  category: LocaleText
  description: LocaleText
}

export const integrationCategories: LocaleText[] = [
  { fa: 'همه', en: 'All' },
  { fa: 'فروشگاه‌ساز', en: 'Store builder' },
  { fa: 'مارکت‌پلیس', en: 'Marketplace' },
  { fa: 'افزونه', en: 'Plugin' },
  { fa: 'زیرساخت', en: 'Infrastructure' },
  { fa: 'ارتباط', en: 'Messaging' }
]

export const integrations: Integration[] = [
  { id: 'woocommerce', name: 'WooCommerce', category: { fa: 'فروشگاه‌ساز', en: 'Store builder' }, description: { fa: 'افزونه حمل‌ونقل ووکامرس برای اتصال فروشگاه وردپرسی به تاپین.', en: 'WooCommerce shipping plugin connecting WordPress stores to Tapin.' } },
  { id: 'woocommerce-pro', name: 'WooCommerce Pro', category: { fa: 'افزونه', en: 'Plugin' }, description: { fa: 'افزونه حرفه‌ای حمل‌ونقل ووکامرس برای سناریوهای پیچیده‌تر.', en: 'Pro WooCommerce shipping for more complex flows.' } },
  { id: 'masir', name: 'Masir', category: { fa: 'افزونه', en: 'Plugin' }, description: { fa: 'ابزار تاپین برای مدیریت مسیر و جریان ارسال.', en: 'Tapin tool for shipping routes and flow.' } },
  { id: 'dokan', name: 'Dokan', category: { fa: 'مارکت‌پلیس', en: 'Marketplace' }, description: { fa: 'اتصال مارکت‌پلیس چندفروشندگی دکان به شبکه حمل تاپین.', en: 'Connect Dokan multi-vendor marketplaces to Tapin.' } },
  { id: 'basalam', name: 'Basalam', category: { fa: 'مارکت‌پلیس', en: 'Marketplace' }, description: { fa: 'افزونه اتصال ووکامرس به باسلام.', en: 'WooCommerce connector for Basalam.' } },
  { id: 'jaygah', name: 'Jaygah', category: { fa: 'افزونه', en: 'Plugin' }, description: { fa: 'حمل‌ونقل درون‌شهری و برون‌شهری برای ووکامرس.', en: 'Intra- and inter-city shipping for WooCommerce.' } },
  { id: 'telegram', name: 'Telegram', category: { fa: 'ارتباط', en: 'Messaging' }, description: { fa: 'ربات تلگرامی تاپین برای پیگیری روزمره.', en: 'Tapin Telegram bot for daily operations.' } },
  { id: 'api', name: 'API', category: { fa: 'زیرساخت', en: 'Infrastructure' }, description: { fa: 'یک API برای فروشگاه اختصاصی، ERP، WMS و بازار آنلاین.', en: 'One API for custom stores, ERP, WMS, and marketplaces.' } },
  { id: 'erp', name: 'ERP', category: { fa: 'زیرساخت', en: 'Infrastructure' }, description: { fa: 'قابلیت حمل را به سیستم منابع سازمان اضافه کنید.', en: 'Add shipping capability to your ERP.' } },
  { id: 'wms', name: 'WMS', category: { fa: 'زیرساخت', en: 'Infrastructure' }, description: { fa: 'انبارداری را به ثبت مرسوله، لیبل و رهگیری وصل کنید.', en: 'Connect warehouse ops to register, labels, and tracking.' } }
]
