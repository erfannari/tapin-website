import type { LocaleText } from './stats'

export interface ProcessStep {
  id: string
  number: LocaleText
  title: LocaleText
  description: LocaleText
}

export const processSteps: ProcessStep[] = [
  {
    id: 'register',
    number: { fa: '۰۱', en: '01' },
    title: { fa: 'سفارش ثبت می‌شود.', en: 'The order is placed.' },
    description: { fa: 'از پنل، اکسل، ووکامرس یا API.', en: 'From the panel, Excel, WooCommerce, or API.' }
  },
  {
    id: 'method',
    number: { fa: '۰۲', en: '02' },
    title: { fa: 'تاپین روش ارسال را پیدا می‌کند.', en: 'Tapin finds the shipping method.' },
    description: { fa: 'پست، تیپاکس و سایر حمل‌کنندگان در یک نگاه.', en: 'Post, Tipax, and other carriers in one view.' }
  },
  {
    id: 'label',
    number: { fa: '۰۳', en: '03' },
    title: { fa: 'مرسوله ساخته می‌شود.', en: 'The shipment is created.' },
    description: { fa: 'بارکد، لیبل و فاکتور A5.', en: 'Barcode, label, and A5 invoice.' }
  },
  {
    id: 'handoff',
    number: { fa: '۰۴', en: '04' },
    title: { fa: 'مرسوله حرکت می‌کند.', en: 'The package moves.' },
    description: { fa: 'تحویل حضوری یا جمع‌آوری درب محل.', en: 'Drop-off at the office, or pickup at the door.' }
  },
  {
    id: 'track',
    number: { fa: '۰۵', en: '05' },
    title: { fa: 'مشتری آن را رهگیری می‌کند.', en: 'The customer tracks it.' },
    description: { fa: 'پیامک، پنل، صفحه رهگیری اختصاصی.', en: 'SMS, panel, dedicated tracking page.' }
  },
  {
    id: 'deliver',
    number: { fa: '۰۶', en: '06' },
    title: { fa: 'تحویل انجام می‌شود.', en: 'It is delivered.' },
    description: { fa: 'تا درب خانه، در یک سیستم.', en: 'To the door, in one system.' }
  }
]
