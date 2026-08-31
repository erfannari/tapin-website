export type LocaleText = { fa: string; en: string }

export interface StatItem {
  id: string
  value: LocaleText
  label: LocaleText
}

export const stats: StatItem[] = [
  { id: 'businesses', value: { fa: '۵۳K+', en: '53K+' }, label: { fa: 'کسب‌وکار فعال', en: 'Active businesses' } },
  { id: 'shipments', value: { fa: '۳۶M+', en: '36M+' }, label: { fa: 'ارسال سفارش', en: 'Orders shipped' } },
  { id: 'connections', value: { fa: '۲۷+', en: '27+' }, label: { fa: 'اتصال و یکپارچه‌سازی', en: 'Connections' } }
]

export const trustSignals = [
  { value: { fa: '۴.۶+', en: '4.6+' }, label: { fa: 'امتیاز افزونه وردپرس', en: 'WordPress plugin rating' } },
  { value: { fa: 'رتبه ۱', en: 'Rank 1' }, label: { fa: 'در شرکت ملی پست', en: 'with Iran Post' } }
]
