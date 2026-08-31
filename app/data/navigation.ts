export interface NavItem {
  label: string
  to?: string
  href?: string
  children?: NavItem[]
}

export const panelUrl = 'https://my.tapin.ir/'
export const docsUrl = 'https://docs.tapin.ir/'
export const registerUrl = 'https://my.tapin.ir/'

export const primaryNav: NavItem[] = [
  {
    label: 'راهکارها',
    to: '/solutions',
    children: [
      { label: 'ویژه ارسال‌کنندگان', to: '/solutions' },
      { label: 'ویژه توسعه‌دهندگان', to: '/developers' },
      { label: 'ویژه حمل‌کنندگان', to: '/solutions' }
    ]
  },
  { label: 'امکانات', to: '/features' },
  { label: 'یکپارچه‌سازی‌ها', to: '/integrations' },
  { label: 'API', to: '/developers' },
  { label: 'نرخ‌نامه', to: '/pricing' },
  { label: 'رهگیری', to: '/tracking' },
  { label: 'بلاگ', to: '/blog' }
]

export const footerNav = {
  product: [
    { label: 'امکانات', to: '/features' },
    { label: 'ارسال و حمل', to: '/solutions' },
    { label: 'رهگیری', to: '/tracking' },
    { label: 'نرخ‌نامه', to: '/pricing' },
    { label: 'یکپارچه‌سازی‌ها', to: '/integrations' }
  ],
  resources: [
    { label: 'مستندات API', href: docsUrl },
    { label: 'سوالات متداول', to: '/faq' },
    { label: 'بلاگ', to: '/blog' },
    { label: 'مشاوره رایگان', to: '/contact' }
  ],
  company: [
    { label: 'داستان تاپین', to: '/about' },
    { label: 'تماس با ما', to: '/contact' }
  ],
  legal: [
    { label: 'قوانین و مقررات', to: '/about' }
  ]
}
