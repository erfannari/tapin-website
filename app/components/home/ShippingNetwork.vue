<template>
  <CommonAppSection tone="dark">
    <h2 class="t-h2 t-oneline">{{ t('shipping.title') }}</h2>
    <div class="board">
      <form class="calc" @submit.prevent="compare">
        <label>{{ t('shipping.weight') }}
          <input v-model.number="weight" type="number" min="10" max="30000">
        </label>
        <label>{{ t('shipping.origin') }}
          <input :value="text({ fa: 'تهران', en: 'Tehran' })" readonly>
        </label>
        <label>{{ t('shipping.dest') }}
          <input :value="text({ fa: 'اصفهان', en: 'Isfahan' })" readonly>
        </label>
        <CommonAppButton type="submit">{{ t('shipping.compare') }}</CommonAppButton>
      </form>
      <TransitionGroup name="swap" tag="ul">
        <li
          v-for="p in shippingProviders"
          :key="p.id"
          :class="{ on: picked === p.id }"
          @mouseenter="picked = p.id"
        >
          <div class="row">
            <img :src="p.logo" alt="" width="28" height="28">
            <strong class="t-oneline">{{ text(p.name) }}</strong>
            <span>{{ text(p.type) }}</span>
          </div>
          <p>{{ text(p.description) }}</p>
        </li>
      </TransitionGroup>
    </div>
  </CommonAppSection>
</template>

<script setup lang="ts">
import { shippingProviders } from '~/data/shipping-providers'

const { t, text } = useCopy()
const weight = ref(1200)
const picked = ref('post')

function compare() {
  const next = shippingProviders.find(p => p.id !== picked.value)
  if (next) picked.value = next.id
}
</script>

<style scoped>
h2 {
  margin: 0 0 var(--space-6);
}

.board {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: var(--space-6);
}

.calc {
  display: grid;
  gap: 12px;
  padding: 18px;
  border: 1px solid var(--tapin-border-dark);
  border-radius: var(--tapin-radius-md);
  background: var(--tapin-ink-soft);
}

label {
  display: grid;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 700;
}

input {
  border: 1px solid var(--tapin-border-dark);
  background: var(--tapin-ink-elevated);
  color: inherit;
  border-radius: var(--tapin-radius-sm);
  padding: 10px;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

li {
  padding: 14px 16px;
  border: 1px solid var(--tapin-border-dark);
  border-radius: var(--tapin-radius-md);
  cursor: pointer;
  transition: border-color var(--tapin-fast), background var(--tapin-fast);
}

li.on {
  border-color: var(--tapin-primary);
  background: rgba(255, 84, 22, 0.08);
}

.row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.row img {
  width: 28px;
  height: 28px;
  object-fit: contain;
  flex: none;
  background: #fff;
  border-radius: 6px;
  padding: 2px;
}

span {
  color: var(--tapin-primary);
  font-size: 0.78rem;
  font-weight: 700;
  margin-inline-start: auto;
}

p {
  margin: 6px 0 0;
  color: var(--tapin-muted-dark);
}

@media (max-width: 960px) {
  .board {
    grid-template-columns: 1fr;
  }

  h2 {
    white-space: normal;
  }

  .row {
    flex-wrap: wrap;
  }

  span {
    margin-inline-start: 0;
  }
}
</style>
