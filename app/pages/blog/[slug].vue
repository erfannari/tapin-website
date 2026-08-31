<template>
  <article>
    <CommonPageHero :kicker="text(post.category)" :title="text(post.title)" :description="text(post.excerpt)" />
    <CommonAppSection>
      <CommonAppContainer narrow>
        <p class="meta">{{ text(post.author) }} · {{ digits(post.date) }} · {{ text(post.readingTime) }}</p>
        <p v-for="paragraph in post.body" :key="paragraph.fa" class="t-body-large">{{ text(paragraph) }}</p>
        <CommonAppButton to="/blog" variant="outline">{{ t('pages.backBlog') }}</CommonAppButton>
      </CommonAppContainer>
    </CommonAppSection>
  </article>
</template>

<script setup lang="ts">
import { blogPosts } from '~/data/blog'

const { t, text, digits, locale } = useCopy()
const route = useRoute()
const post = blogPosts.find(p => p.slug === String(route.params.slug))

if (!post) {
  throw createError({ statusCode: 404, statusMessage: t('pages.notFound') })
}

useSiteSeo({
  title: text(post.title),
  description: text(post.excerpt),
  path: `/blog/${post.slug}`,
  ogType: 'article'
})

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: text(post.title),
  datePublished: post.date,
  author: { '@type': 'Organization', name: text(post.author) },
  inLanguage: locale.value === 'en' ? 'en' : 'fa-IR'
})
</script>

<style scoped>
.meta {
  color: var(--color-text-secondary);
}

.t-body-large {
  margin-bottom: var(--space-4);
}
</style>
