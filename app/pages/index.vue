<template>
  <div>
    <HomeHero />
    <HomeProblem />
    <HomeHowItWorks />
    <HomeProductShowcase />
    <HomeShippingNetwork />
    <HomeTrackingDemo />
    <HomeIntegrations />
    <HomeApi />
    <HomeUseCases />
    <HomeTrust />
    <HomeFaq />
    <HomeFinalCta />
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()

useSiteSeo({
  title: t('seo.homeTitle'),
  description: t('seo.homeDescription'),
  path: '/'
})

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'تاپین',
  legalName: 'شرکت توسعه تجارت هوشمند ماد',
  url: 'https://tapin.ir',
  email: 'info@tapin.ir',
  telephone: '+982192127',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'IR',
    addressLocality: 'تهران',
    postalCode: '1419983911',
    streetAddress: 'خیابان آزادی، خیابان جمال‌زاده شمالی، کوچه بزمه، پلاک ۱۰'
  }
})

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Tapin',
  url: 'https://tapin.ir',
  inLanguage: locale.value === 'en' ? 'en' : 'fa-IR'
})
</script>
