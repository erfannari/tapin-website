import type { LocaleText } from './stats'

export interface FaqItem {
  question: LocaleText
  answer: LocaleText
}

export const faqs: FaqItem[] = [
  {
    question: { fa: 'تاپین چیست؟', en: 'What is Tapin?' },
    answer: {
      fa: 'تاپین پلتفرمی برای یکپارچه‌سازی خدمات حمل‌ونقل است. فروشگاه‌ها از طریق یک پنل و API به خدمات ارسال معتبر دسترسی پیدا می‌کنند.',
      en: 'Tapin is a logistics integration platform. Stores reach trusted shipping through one panel and API.'
    }
  },
  {
    question: { fa: 'تاپین چه امکاناتی را در اشتراک یک‌ساله ارائه می‌کند؟', en: 'What does the annual subscription include?' },
    answer: {
      fa: 'حق اشتراک فقط یک بار پرداخت می‌شود و پس از آن می‌توانید به‌صورت نامحدود از پنل استفاده کنید؛ استعلام کرایه، صدور بارکد، پشتیبانی، داشبورد و حمل‌کننده‌هایی مانند پست و تیپاکس.',
      en: 'You pay once, then use the panel without a usage cap: rate quotes, barcodes, support, dashboard, and carriers such as Post and Tipax.'
    }
  },
  {
    question: { fa: 'جمع‌آوری به چه صورت انجام می‌شود؟', en: 'How does pickup work?' },
    answer: {
      fa: 'اداره پست به ازای ۳۰ روز جمع‌آوری مبلغی وابسته به شهر دریافت می‌کند. قبل از ثبت، از اداره پست آن شهر استعلام گرفته می‌شود.',
      en: 'Iran Post charges a monthly pickup fee that depends on the city. They must approve pickup before you can use it.'
    }
  },
  {
    question: { fa: 'تاپین در شهرستان‌ها و روستاها هم فعال است؟', en: 'Does Tapin cover towns and villages?' },
    answer: {
      fa: 'شهرستان‌ها بله، روستاها خیر. ارسال روستایی به مرکز استان می‌رود و گیرنده به ICT پست مرکز مراجعه می‌کند.',
      en: 'Towns yes, villages no. Village shipments go to the provincial center; the recipient collects at Post ICT.'
    }
  },
  {
    question: { fa: 'همه مشاغل می‌توانند از تاپین استفاده کنند یا شرایط خاصی دارد؟', en: 'Can any business use Tapin?' },
    answer: {
      fa: 'محدودیتی در استفاده از تاپین نیست.',
      en: 'There is no occupation restriction.'
    }
  },
  {
    question: { fa: 'برای اتصال فروشگاه ووکامرس چه باید کرد؟', en: 'How do I connect a WooCommerce store?' },
    answer: {
      fa: 'افزونه persian-woocommerce-shipping را نصب کنید، شناسه فروشگاه را از پنل تاپین بگیرید و در تنظیمات وارد کنید.',
      en: 'Install persian-woocommerce-shipping, take the shop ID from the Tapin panel, and paste it in the plugin settings.'
    }
  }
]
