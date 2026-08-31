<template>
  <div>
    <CommonPageHero
      :kicker="t('pages.developersKicker')"
      :title="t('pages.developersLead')"
      :description="t('pages.developersDesc')"
    />
    <CommonAppSection tone="dark">
      <div class="grid">
        <div>
          <h2 class="t-h2">{{ t('dev.stepsTitle') }}</h2>
          <ol>
            <li><strong>{{ t('dev.s1t') }}</strong> {{ t('dev.s1b') }}</li>
            <li><strong>{{ t('dev.s2t') }}</strong> {{ t('dev.s2b') }}</li>
            <li><strong>{{ t('dev.s3t') }}</strong> {{ t('dev.s3b') }}</li>
          </ol>
          <CommonAppButton :href="docsUrl">{{ t('api.cta') }}</CommonAppButton>
        </div>
        <div class="term" dir="ltr">
          <pre>{{ apiSamples.curl }}</pre>
        </div>
      </div>
    </CommonAppSection>
    <CommonAppSection tone="paper">
      <h2 class="t-h2">{{ t('dev.caps') }}</h2>
      <ul class="caps">
        <li v-for="c in apiCapabilities" :key="c.en">{{ text(c) }}</li>
      </ul>
      <div class="samples">
        <figure>
          <figcaption>{{ t('dev.req') }}</figcaption>
          <pre>{{ apiSamples.quoteRequest }}</pre>
        </figure>
        <figure>
          <figcaption>{{ t('dev.res') }}</figcaption>
          <pre>{{ apiSamples.quoteResponse }}</pre>
        </figure>
      </div>
      <p class="note">{{ t('dev.note') }}</p>
    </CommonAppSection>
  </div>
</template>

<script setup lang="ts">
import { apiCapabilities, apiSamples } from '~/data/api'
import { docsUrl } from '~/data/navigation'

const { t, text } = useCopy()

useSiteSeo({
  title: t('pages.developersTitle'),
  description: t('pages.developersLead'),
  path: '/developers'
})
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-6);
}

ol {
  line-height: 1.9;
  color: var(--color-text-on-dark-muted);
}

.term,
pre {
  direction: ltr;
  text-align: left;
}

.term {
  background: #050b12;
  border-radius: var(--tapin-radius-md);
  padding: 16px;
  border: 1px solid var(--color-border-dark);
}

pre {
  margin: 0;
  white-space: pre-wrap;
  font-size: 0.82rem;
}

.caps {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px;
  list-style: none;
  padding: 0;
}

.caps li {
  background: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--tapin-radius-md);
  padding: 12px;
}

.samples {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
  margin-top: var(--space-6);
}

figure {
  margin: 0;
  background: var(--color-ink);
  color: #d7e2ee;
  border-radius: var(--tapin-radius-md);
  padding: 16px;
}

figcaption {
  color: var(--color-primary);
  margin-bottom: 8px;
  font-weight: 700;
}

.note {
  color: var(--color-text-secondary);
  margin-top: var(--space-5);
}

@media (max-width: 900px) {
  .grid,
  .samples {
    grid-template-columns: 1fr;
  }

  .caps {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .caps {
    grid-template-columns: 1fr;
  }
}
</style>
