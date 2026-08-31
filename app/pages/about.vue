<template>
  <div>
    <CommonPageHero
      :kicker="t('pages.aboutKicker')"
      :title="t('pages.aboutLead')"
      :description="t('pages.aboutDesc')"
    />
    <CommonAppSection tone="paper">
      <div class="split">
        <article class="story">
          <p v-for="p in aboutStory" :key="p.fa">{{ text(p) }}</p>
        </article>
        <aside>
          <h2 class="t-h4">{{ t('form.direct') }}</h2>
          <p>{{ contact.company }}</p>
          <p>{{ digits(contact.phone) }} — {{ text(contact.phoneHours) }}</p>
          <p>{{ contact.email }}</p>
          <p>{{ text(contact.address) }}</p>
          <p>{{ t('pages.postal') }} {{ digits(contact.postalCode) }}</p>
        </aside>
      </div>
    </CommonAppSection>
  </div>
</template>

<script setup lang="ts">
import { contact } from '~/data/contact'
import { aboutStory } from '~/data/content'

const { t, text, digits } = useCopy()

useSiteSeo({
  title: t('pages.aboutTitle'),
  description: t('pages.aboutLead'),
  path: '/about'
})
</script>

<style scoped>
.split {
  display: grid;
  grid-template-columns: 1.4fr 0.6fr;
  gap: var(--space-7);
}

.story p {
  font-size: 1.12rem;
  line-height: 2;
  max-width: 46ch;
}

aside {
  background: var(--color-ink);
  color: var(--color-text-on-dark);
  border-radius: var(--tapin-radius-lg);
  padding: var(--space-5);
  height: fit-content;
}

@media (max-width: 900px) {
  .split {
    grid-template-columns: 1fr;
  }

  .story p {
    max-width: none;
  }
}
</style>
