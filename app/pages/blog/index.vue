<template>
  <div>
    <CommonPageHero
      :kicker="t('pages.blogKicker')"
      :title="t('pages.blogLead')"
      :description="t('pages.blogDesc')"
    />
    <CommonAppSection tone="paper">
      <div class="grid">
        <NuxtLink
          v-for="post in blogPosts"
          :key="post.slug"
          :to="localePath(`/blog/${post.slug}`)"
          class="card"
        >
          <span>{{ text(post.category) }}</span>
          <h2 class="t-h3">{{ text(post.title) }}</h2>
          <p>{{ text(post.excerpt) }}</p>
          <small>{{ digits(post.date) }} · {{ text(post.readingTime) }}</small>
        </NuxtLink>
      </div>
    </CommonAppSection>
  </div>
</template>

<script setup lang="ts">
import { blogPosts } from '~/data/blog'

const { t, text, digits } = useCopy()
const localePath = useLocalePath()

useSiteSeo({
  title: t('pages.blogTitle'),
  description: t('pages.blogLead'),
  path: '/blog'
})
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: var(--space-4);
}

.card {
  display: block;
  padding: var(--space-5);
  background: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.card:first-child {
  grid-row: span 3;
  background: var(--color-ink);
  color: var(--color-text-on-dark);
  border-color: var(--color-ink);
}

span {
  color: var(--color-primary);
  font-weight: 700;
  font-size: 0.8rem;
}

p {
  color: inherit;
  opacity: 0.8;
}

small {
  color: var(--color-text-secondary);
}

.card:first-child small {
  color: var(--color-text-on-dark-muted);
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .card:first-child {
    grid-row: auto;
  }
}
</style>
