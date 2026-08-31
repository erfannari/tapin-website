export function useCopy() {
  const { t, locale, tm } = useI18n()
  const isFa = computed(() => locale.value === 'fa')
  const dir = computed(() => (isFa.value ? 'rtl' : 'ltr'))
  const faDigits = '۰۱۲۳۴۵۶۷۸۹'

  function text(map?: { fa: string; en: string }) {
    if (!map) return ''
    return map[locale.value as 'fa' | 'en'] ?? map.fa
  }

  function digits(value: string | number) {
    const raw = String(value)
    if (isFa.value) {
      return raw.replace(/\d/g, d => faDigits[Number(d)]!).replace(/,/g, '٬')
    }
    return raw.replace(/[۰-۹]/g, d => String(faDigits.indexOf(d))).replace(/٬/g, ',')
  }

  return { t, tm, locale, isFa, dir, text, digits }
}
