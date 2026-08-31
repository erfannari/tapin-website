<template>
  <div>
    <CommonPageHero
      :kicker="t('pages.pricingKicker')"
      :title="t('pages.pricingLead')"
      :description="t('pages.pricingDesc')"
    />
    <CommonAppSection tone="paper">
      <div class="two">
        <div>
          <h2 class="t-h2">{{ t('price.cover') }}</h2>
          <ul>
            <li v-for="i in subscriptionIncludes" :key="i.en">{{ text(i) }}</li>
          </ul>
          <p class="muted">{{ t('price.note') }}</p>
        </div>
        <form class="demo" @submit.prevent="show = true">
          <h3 class="t-h4">{{ t('price.demo') }}</h3>
          <label>{{ t('price.weight') }}
            <input v-model="weight" type="number" min="10" max="30000">
          </label>
          <label>{{ t('price.pay') }}
            <select v-model="pay">
              <option value="online">{{ t('price.online') }}</option>
              <option value="cod">{{ t('price.cod') }}</option>
              <option value="postpaid">{{ t('price.postpaid') }}</option>
              <option value="free">{{ t('price.free') }}</option>
            </select>
          </label>
          <CommonAppButton type="submit">{{ t('price.show') }}</CommonAppButton>
          <p v-if="show" class="hint">{{ t('price.hint') }}</p>
        </form>
      </div>
      <div class="actions">
        <CommonAppButton :href="panelUrl">{{ t('price.panel') }}</CommonAppButton>
        <CommonAppButton variant="outline" to="/contact">{{ t('nav.consult') }}</CommonAppButton>
      </div>
    </CommonAppSection>
  </div>
</template>

<script setup lang="ts">
import { subscriptionIncludes } from '~/data/content'
import { panelUrl } from '~/data/navigation'

const { t, text } = useCopy()
const weight = ref(1000)
const pay = ref('online')
const show = ref(false)

useSiteSeo({
  title: t('pages.pricingTitle'),
  description: t('pages.pricingLead'),
  path: '/pricing'
})
</script>

<style scoped>
.two {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: var(--space-6);
}

ul {
  line-height: 2;
}

.demo {
  background: var(--color-ink);
  color: var(--color-text-on-dark);
  border-radius: var(--tapin-radius-lg);
  padding: var(--space-5);
  display: grid;
  gap: 12px;
}

label {
  display: grid;
  gap: 6px;
  font-size: 0.9rem;
}

input,
select {
  border-radius: var(--tapin-radius-sm);
  border: 1px solid var(--color-border-dark);
  padding: 10px;
  background: var(--color-ink-elevated);
  color: inherit;
}

.hint {
  color: var(--color-text-on-dark-muted);
  font-size: 0.9rem;
}

.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: var(--space-6);
}

@media (max-width: 800px) {
  .two {
    grid-template-columns: 1fr;
  }

  .actions {
    flex-direction: column;
    align-items: stretch;
  }

  .actions :deep(.btn) {
    width: 100%;
  }
}
</style>
