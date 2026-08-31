<template>
  <CommonAppSection tone="dark">
    <h2 class="t-h2 t-oneline">{{ t('useCases.title') }}</h2>
    <div class="list">
      <article v-for="item in useCases" :key="item.id">
        <h3 class="t-h4">{{ text(item.audience) }}</h3>
        <p class="problem">{{ text(item.problem) }}</p>
        <p class="muted">{{ text(item.outcome) }}</p>
      </article>
    </div>
  </CommonAppSection>
</template>

<script setup lang="ts">
import { useCases } from '~/data/use-cases'

const { t, text } = useCopy()
</script>

<style scoped>
h2 {
  margin: 0 0 var(--space-6);
  font-size: clamp(1.7rem, 3.6vw, 2.65rem);
  font-weight: 900;
  line-height: 1.3;
}

.list {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr;
  gap: var(--space-4);
}

article {
  padding: var(--space-5);
  background: var(--tapin-ink-elevated);
  border: 1px solid var(--tapin-border-dark);
  border-radius: var(--tapin-radius-lg);
}

article:first-child {
  grid-row: span 2;
  background: var(--tapin-surface);
  color: var(--tapin-text);
  border-color: var(--tapin-surface);
}

.problem {
  font-size: 1.2rem;
  font-weight: 800;
  line-height: 1.6;
}

.muted {
  color: var(--tapin-muted-dark);
}

article:first-child .muted {
  color: var(--tapin-muted);
}

@media (max-width: 1100px) {
  .list {
    grid-template-columns: 1fr 1fr;
  }

  article:first-child {
    grid-column: 1 / -1;
    grid-row: auto;
  }

  h2 {
    white-space: normal;
  }
}

@media (max-width: 700px) {
  .list {
    grid-template-columns: 1fr;
  }
}
</style>
