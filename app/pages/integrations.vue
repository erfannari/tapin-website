<template>
  <div>
    <CommonPageHero
      :kicker="t('pages.integrationsKicker')"
      :title="t('pages.integrationsLead')"
      :description="t('pages.integrationsDesc')"
    />
    <CommonAppSection tone="paper">
      <div class="filters" role="tablist">
        <button
          v-for="cat in integrationCategories"
          :key="cat.en"
          type="button"
          :class="{ on: category.en === cat.en }"
          @click="category = cat"
        >
          {{ text(cat) }}
        </button>
      </div>
      <ul>
        <li v-for="item in list" :key="item.id">
          <strong>{{ text(item.name) }}</strong>
          <span>{{ text(item.category) }}</span>
          <p>{{ text(item.description) }}</p>
        </li>
      </ul>
    </CommonAppSection>
  </div>
</template>

<script setup lang="ts">
import { integrationCategories, integrations } from '~/data/integrations'

const { t, text } = useCopy()
const category = ref(integrationCategories[0]!)
const list = computed(() =>
  category.value.en === 'All'
    ? integrations
    : integrations.filter(i => i.category.en === category.value.en)
)

useSiteSeo({
  title: t('pages.integrationsTitle'),
  description: t('pages.integrationsLead'),
  path: '/integrations'
})
</script>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: var(--space-5);
}

button {
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  border-radius: var(--tapin-radius-sm);
  padding: 8px 14px;
  cursor: pointer;
  font-weight: 700;
}

button.on {
  background: var(--color-ink);
  color: #fff;
  border-color: var(--color-ink);
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: var(--space-4);
}

li {
  background: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
}

li:first-child {
  grid-row: span 2;
  background: var(--tapin-ink);
  color: var(--tapin-text-on-dark);
  border-color: var(--tapin-ink);
}

span {
  display: block;
  color: var(--color-primary);
  font-size: 0.8rem;
  font-weight: 700;
  margin: 6px 0;
}

@media (max-width: 900px) {
  ul {
    grid-template-columns: 1fr 1fr;
  }

  li:first-child {
    grid-column: 1 / -1;
    grid-row: auto;
  }
}

@media (max-width: 640px) {
  ul {
    grid-template-columns: 1fr;
  }
}
</style>
