export function useSiteSeo(options: {
  title: string
  description: string
  path: string
  ogType?: 'website' | 'article'
}) {
  const config = useRuntimeConfig()
  const { t, locale } = useI18n()
  const localePath = useLocalePath()
  const localized = localePath(options.path)
  const url = `${config.public.siteUrl}${localized}`
  const isHome = options.path === '/'
  const fullTitle = isHome ? options.title : `${options.title} | ${t('seo.suffix')}`

  useSeoMeta({
    title: fullTitle,
    description: options.description,
    ogTitle: fullTitle,
    ogDescription: options.description,
    ogType: options.ogType ?? 'website',
    ogUrl: url,
    ogLocale: locale.value === 'en' ? 'en_US' : 'fa_IR',
    ogSiteName: t('seo.suffix'),
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: options.description
  })

  useHead({
    title: fullTitle,
    link: [{ rel: 'canonical', href: url }]
  })
}

export function useJsonLd(schema: Record<string, unknown>) {
  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(schema)
      }
    ]
  })
}
