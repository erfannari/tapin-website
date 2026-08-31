export const apiSamples = {
  registerEndpoint: 'https://api.tapin.ir/api/v2/public/order/post/register/',
  curl: `curl -X POST \\
  https://api.tapin.ir/api/v2/public/order/post/register/ \\
  -H 'Authorization: <WEBSERVICE_TOKEN>' \\
  -H 'Content-Type: application/json' \\
  -d '{ "shop_id": "...", "order_type": 1 }'`,
  quoteRequest: `{
  "rate_type": "tapin",
  "price": "5000",
  "weight": "10000",
  "order_type": "0",
  "pay_type": "1",
  "to_province": "1",
  "from_province": "1",
  "to_city": "1",
  "from_city": "1",
  "box_id": "10"
}`,
  quoteResponse: `{
  "returns": {
    "status": 200,
    "message": "success."
  },
  "entries": {
    "send_price": 135700,
    "just_send_price": 135700,
    "tax": 12213,
    "total": 147913
  }
}`
}

export const apiCapabilities = [
  { fa: 'وب‌سرویس محاسبه هزینه', en: 'Rate calculation API' },
  { fa: 'ثبت و ویرایش مرسوله', en: 'Register and edit shipments' },
  { fa: 'لیبل و فاکتور', en: 'Labels and invoices' },
  { fa: 'وب‌سرویس رهگیری مرسوله', en: 'Tracking API' },
  { fa: 'احراز صحت نشانی', en: 'Address validation' },
  { fa: 'تبدیل کد پستی به اطلاعات مکانی', en: 'Postal code lookup' },
  { fa: 'بیمه و پوشش خسارت', en: 'Insurance and claims' },
  { fa: 'روش‌های پرداخت متنوع', en: 'Multiple payment methods' }
]
