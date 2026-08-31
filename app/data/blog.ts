import type { LocaleText } from './stats'

export interface BlogPost {
  slug: string
  title: LocaleText
  excerpt: LocaleText
  category: LocaleText
  date: string
  readingTime: LocaleText
  author: LocaleText
  body: LocaleText[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'connect-store-to-post',
    title: {
      fa: 'چطور سایت فروشگاهی را به پست متصل کنم؟',
      en: 'How do I connect a store to Iran Post?'
    },
    excerpt: {
      fa: 'فروشگاه وردپرسی با افزونه ووکامرس، و فروشگاه اختصاصی با API تاپین، هر دو می‌توانند به شبکه پست وصل شوند.',
      en: 'WooCommerce stores and custom stores both reach Iran Post through Tapin — plugin or API.'
    },
    category: { fa: 'یکپارچه‌سازی', en: 'Integrations' },
    date: '۱۴۰۴/۰۵/۱۲',
    readingTime: { fa: '۶ دقیقه', en: '6 min' },
    author: { fa: 'تیم تاپین', en: 'Tapin team' },
    body: [
      {
        fa: 'تاپین طوری طراحی شده که محدودیتی از نظر زیرساخت فروشگاه ایجاد نکند. فروشگاه‌های ووکامرسی با نصب یک افزونه متصل می‌شوند و فروشگاه‌های اختصاصی از وب‌سرویس استفاده می‌کنند.',
        en: 'Tapin does not lock you to one store stack. WooCommerce shops install a plugin; custom shops use the webservice.'
      },
      {
        fa: 'پس از ورود به پنل، نوع فروشگاه را انتخاب می‌کنید. برای وردپرس، کلید اتصال و لینک افزونه در اختیارتان قرار می‌گیرد. برای سیستم‌های دیگر، مستندات فنی API مسیر ثبت سفارش، استعلام قیمت و رهگیری را مشخص می‌کند.',
        en: 'In the panel you pick the store type. WordPress gets a key and plugin link. Other systems follow the API for register, quote, and tracking.'
      },
      {
        fa: 'هدف این است که ثبت مرسوله، چاپ لیبل و اطلاع‌رسانی به مشتری بخشی از جریان فروش باشد، نه یک کار جداگانه در دفتر پست.',
        en: 'Registering a parcel, printing a label, and notifying the buyer should sit inside checkout — not a separate trip to the post office.'
      }
    ]
  },
  {
    slug: 'woocommerce-shipping',
    title: {
      fa: 'افزونه حمل‌ونقل ووکامرس؛ ارسال بدون کار دستی',
      en: 'WooCommerce shipping without manual work'
    },
    excerpt: {
      fa: 'با افزونه persian-woocommerce-shipping مشتری در لحظه تسویه روش ارسال را می‌بیند و سفارش مستقیم در تاپین ثبت می‌شود.',
      en: 'With persian-woocommerce-shipping the buyer sees a method at checkout and the order lands in Tapin.'
    },
    category: { fa: 'ووکامرس', en: 'WooCommerce' },
    date: '۱۴۰۴/۰۳/۰۲',
    readingTime: { fa: '۵ دقیقه', en: '5 min' },
    author: { fa: 'تیم تاپین', en: 'Tapin team' },
    body: [
      {
        fa: 'اگر فروشگاه شما روی وردپرس و ووکامرس است، سریع‌ترین مسیر اتصال به تاپین افزونه حمل‌ونقل فارسی است. افزونه را از مخزن وردپرس نصب کنید، شناسه فروشگاه را از پنل بگیرید و در تنظیمات وارد کنید.',
        en: 'On WordPress and WooCommerce, the Persian shipping plugin is the fastest path. Install it from the repository, take the shop id from the panel, and paste it in settings.'
      },
      {
        fa: 'محاسبه هزینه ارسال بر اساس نرخ‌نامه رسمی شرکت‌های حمل، وزن، ابعاد و مقصد انجام می‌شود. مشتری در صفحه تسویه روش را انتخاب می‌کند و شما در پنل تاپین لیبل را چاپ می‌کنید.',
        en: 'Postage follows official carrier tariffs, weight, size, and destination. The buyer picks a method at checkout; you print the label in Tapin.'
      },
      {
        fa: 'قبل از نصب هر افزونه از فروشگاه نسخه پشتیبان بگیرید. اگر اطلاعات فروشگاه در افزونه دیده نشد، شناسه فروشگاه را دوباره بررسی کنید یا از پشتیبانی تاپین کمک بگیرید.',
        en: 'Back up the store before installing any plugin. If shop data does not appear, re-check the shop id or ask Tapin support.'
      }
    ]
  },
  {
    slug: 'tracking-for-customers',
    title: {
      fa: 'رهگیری مرسوله؛ تجربه مشتری بعد از ثبت سفارش',
      en: 'Tracking after checkout'
    },
    excerpt: {
      fa: 'پیامک با لینک رهگیری، صفحه اختصاصی تاپین و پیگیری با کد مرسوله، تماس‌های پشتیبانی را کم می‌کند.',
      en: 'SMS tracking links, Tapin’s page, and a parcel code cut support calls.'
    },
    category: { fa: 'رهگیری', en: 'Tracking' },
    date: '۱۴۰۴/۰۱/۱۸',
    readingTime: { fa: '۴ دقیقه', en: '4 min' },
    author: { fa: 'تیم تاپین', en: 'Tapin team' },
    body: [
      {
        fa: 'بعد از ثبت سفارش، مشتری باید بداند بسته کجاست. تاپین با پیامک اطلاع‌رسانی لینک رهگیری می‌فرستد و مشتری بدون تماس با فروشگاه وضعیت را می‌بیند.',
        en: 'After checkout the buyer should know where the parcel is. Tapin sends an SMS with a tracking link so they do not have to call the store.'
      },
      {
        fa: 'صفحه رهگیری هوشمند، سفارش‌های ثبت‌شده با همان شماره موبایل را از فروشگاه‌های مختلف در یک جا نشان می‌دهد. رهگیری با کد مرسوله هم در همین صفحه ممکن است.',
        en: 'The tracking page can show orders from several stores for the same mobile number. Parcel-code lookup lives on the same page.'
      },
      {
        fa: 'این کار اعتماد خریدار را بالا می‌برد و بار پشتیبانی فروشگاه را کم می‌کند.',
        en: 'That raises buyer trust and lowers the store’s support load.'
      }
    ]
  },
  {
    slug: 'tapin-api-overview',
    title: {
      fa: 'API تاپین برای فروشگاه، انبار و ERP',
      en: 'The Tapin API for stores, warehouses, and ERP'
    },
    excerpt: {
      fa: 'استعلام قیمت، ثبت مرسوله، لیبل، تغییر وضعیت و رهگیری از یک وب‌سرویس واحد.',
      en: 'Quote, register, label, status, and tracking from one webservice.'
    },
    category: { fa: 'توسعه‌دهندگان', en: 'Developers' },
    date: '۱۴۰۳/۱۱/۲۰',
    readingTime: { fa: '۷ دقیقه', en: '7 min' },
    author: { fa: 'تیم تاپین', en: 'Tapin team' },
    body: [
      {
        fa: 'اگر فروشگاه‌ساز آماده‌ای ندارید، وب‌سرویس تاپین قابلیت حمل را به سیستم شما اضافه می‌کند. توکن را از پنل بردارید، قیمت را استعلام کنید، مرسوله را ثبت کنید و لیبل بگیرید.',
        en: 'Without a ready-made store builder, the Tapin webservice adds shipping to your system. Take a token from the panel, quote, register, and print a label.'
      },
      {
        fa: 'مستندات رسمی در docs.tapin.ir مسیر سفارشات، محصولات، فروشگاه‌ها، استان و شهر، مالی، مشتریان و کدهای خطا را پوشش می‌دهد.',
        en: 'Official docs at docs.tapin.ir cover orders, products, shops, provinces and cities, finance, customers, and error codes.'
      },
      {
        fa: 'برای استفاده تجاری از وب‌سرویس، قبل از بهره‌برداری با مجموعه تاپین هماهنگ شوید.',
        en: 'For commercial use, coordinate with Tapin before going live.'
      }
    ]
  }
]
