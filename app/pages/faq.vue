<template>
  <div>
    <CommonPageHero
      :kicker="t('pages.faqKicker')"
      :title="t('pages.faqLead')"
      :description="t('pages.faqDesc')"
    />
    <CommonAppSection>
      <CommonFaqList :items="faqs" />
    </CommonAppSection>
  </div>
</template>

<script setup lang="ts">
import { faqs } from '~/data/faqs'

const { t, text } = useCopy()

useSiteSeo({
  title: t('pages.faqTitle'),
  description: t('pages.faqLead'),
  path: '/faq'
})

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(item => ({
    '@type': 'Question',
    name: text(item.question),
    acceptedAnswer: { '@type': 'Answer', text: text(item.answer) }
  }))
})
</script>
