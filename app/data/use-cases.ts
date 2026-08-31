import type { LocaleText } from './stats'

export interface UseCase {
  id: string
  audience: LocaleText
  problem: LocaleText
  outcome: LocaleText
}

export const useCases: UseCase[] = [
  {
    id: 'online-store',
    audience: { fa: 'برای فروشگاه‌های آنلاین', en: 'For online stores' },
    problem: { fa: 'سفارش‌های بیشتر؟ مدیریت ارسال نباید پیچیده‌تر شود.', en: 'More orders should not mean more shipping chaos.' },
    outcome: { fa: 'ثبت خودکار، مقایسه حمل‌کننده و لیبل در یک پنل.', en: 'Auto-register, compare carriers, print labels in one panel.' }
  },
  {
    id: 'instagram',
    audience: { fa: 'برای فروش از اینستاگرام', en: 'For Instagram sellers' },
    problem: { fa: 'سفارش در دایرکت می‌آید؛ ارسال نباید در دفترچه بماند.', en: 'Orders arrive in DMs. Shipping should not live in a notebook.' },
    outcome: { fa: 'ثبت دستی یا انبوه، فاکتور A5 و رهگیری پیامکی.', en: 'Manual or bulk register, A5 invoices, SMS tracking.' }
  },
  {
    id: 'marketplace',
    audience: { fa: 'برای مارکت‌پلیس‌ها', en: 'For marketplaces' },
    problem: { fa: 'چند فروشنده، چند مبدأ، یک تجربه ارسال.', en: 'Many sellers, many origins, one shipping experience.' },
    outcome: { fa: 'اتصال دکان و زیرپنل برای شعب و فروشندگان.', en: 'Dokan and sub-panels for branches and sellers.' }
  },
  {
    id: 'developers',
    audience: { fa: 'برای توسعه‌دهندگان', en: 'For developers' },
    problem: { fa: 'نباید برای هر شرکت حمل یکپارچه‌سازی جدا بنویسید.', en: 'Do not integrate every carrier from scratch.' },
    outcome: { fa: 'یک API برای استعلام، ثبت، لیبل، وضعیت و رهگیری.', en: 'One API for quotes, register, labels, status, tracking.' }
  },
  {
    id: 'carriers',
    audience: { fa: 'برای حمل‌کنندگان', en: 'For carriers' },
    problem: { fa: 'فروشگاه‌ها باید بدون نرم‌افزار جدا به شبکه شما وصل شوند.', en: 'Stores should reach your network without a second app.' },
    outcome: { fa: 'تاپین سفارش را از فروشگاه می‌گیرد و به شبکه حمل می‌رساند.', en: 'Tapin takes the order from the store to your network.' }
  }
]
