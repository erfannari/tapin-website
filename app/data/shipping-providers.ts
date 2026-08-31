import type { LocaleText } from './stats'

export interface ShippingProvider {
  id: string
  name: LocaleText
  type: LocaleText
  description: LocaleText
  logo: string
}

export const shippingProviders: ShippingProvider[] = [
  {
    id: 'post',
    name: { fa: 'شرکت ملی پست', en: 'Iran Post' },
    type: { fa: 'سراسری', en: 'Nationwide' },
    description: { fa: 'پیشتاز و سفارشی در شبکه سراسری پست.', en: 'Express and standard on the national Post network.' },
    logo: '/logos/color-logo/post.svg'
  },
  {
    id: 'tipax',
    name: { fa: 'تیپاکس', en: 'Tipax' },
    type: { fa: 'باربری', en: 'Freight' },
    description: { fa: 'ارسال مرسوله از شبکه تیپاکس در پنل تاپین.', en: 'Ship through Tipax from the Tapin panel.' },
    logo: '/logos/color-logo/tipax.svg'
  },
  {
    id: 'alopeyk',
    name: { fa: 'الوپیک', en: 'AloPeyk' },
    type: { fa: 'درون‌شهری', en: 'Intra-city' },
    description: { fa: 'تحویل سریع درون‌شهری برای سفارش فوری.', en: 'Same-city delivery for urgent orders.' },
    logo: '/logos/color-logo/alopeyk.svg'
  },
  {
    id: 'ghatarbar',
    name: { fa: 'قطاربار', en: 'Ghatarbar' },
    type: { fa: 'ریلی', en: 'Rail' },
    description: { fa: 'ارسال بار با قطار برای مسیرهای بین‌شهری.', en: 'Rail freight for intercity routes.' },
    logo: '/logos/color-logo/railway.svg'
  }
]
