<template>
  <div>
    <CommonPageHero
      :kicker="t('pages.solutionsKicker')"
      :title="t('pages.solutionsLead')"
      :description="t('pages.solutionsTitle')"
    />
    <section
      v-for="(item, i) in useCases"
      :key="item.id"
      class="story"
      :class="i % 2 ? 'ink' : 'paper'"
    >
      <CommonAppContainer>
        <p class="idx">0{{ i + 1 }}</p>
        <h2 class="t-display t-oneline">{{ text(item.audience) }}</h2>
        <p class="problem">{{ text(item.problem) }}</p>
        <p class="muted">{{ text(item.outcome) }}</p>
      </CommonAppContainer>
    </section>
    <CommonAppSection tone="dark">
      <h2 class="t-h2">{{ t('pages.customize') }}</h2>
      <div class="opts">
        <article v-for="opt in customizeOptions" :key="opt.title.fa">
          <h3>{{ text(opt.title) }}</h3>
          <ul>
            <li v-for="row in opt.items" :key="row.fa">{{ text(row) }}</li>
          </ul>
        </article>
      </div>
    </CommonAppSection>
  </div>
</template>

<script setup lang="ts">
import { customizeOptions } from '~/data/content'
import { useCases } from '~/data/use-cases'

const { t, text } = useCopy()

useSiteSeo({
  title: t('pages.solutionsTitle'),
  description: t('pages.solutionsLead'),
  path: '/solutions'
})
</script>

<style scoped>
.story {
  padding: var(--space-10) 0;
}

.paper {
  background: var(--tapin-surface);
}

.ink {
  background: var(--tapin-ink);
  color: var(--tapin-text-on-dark);
}

.idx {
  color: var(--tapin-primary);
  font-weight: 800;
  margin: 0 0 var(--space-3);
}

.t-display {
  max-width: none;
}

@media (max-width: 720px) {
  .t-display {
    white-space: normal;
  }
}

.problem {
  font-size: clamp(1.2rem, 2.4vw, 1.7rem);
  font-weight: 700;
  max-width: 28ch;
  margin: var(--space-5) 0 var(--space-3);
}

.ink .muted {
  color: var(--tapin-muted-dark);
}

.opts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-5);
  margin-top: var(--space-6);
}

article h3 {
  margin: 0 0 12px;
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
  color: var(--tapin-muted-dark);
}

li {
  padding: 8px 0;
  border-top: 1px solid var(--tapin-border-dark);
}

@media (max-width: 960px) {
  .opts {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .opts {
    grid-template-columns: 1fr;
  }

  .problem {
    max-width: none;
  }
}
</style>
