export function useCopy() {
  const { t, locale, tm } = useI18n()
  const isFa = computed(() => locale.value === 'fa')
  const dir = computed(() => (isFa.value ? 'rtl' : 'ltr'))

  function text(map?: { fa: string; en: string }) {
    if (!map) return ''
    return map[locale.value as 'fa' | 'en'] ?? map.fa
  }

  return { t, tm, locale, isFa, dir, text }
}
