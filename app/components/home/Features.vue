<template>
  <CommonAppSection tone="paper">
    <div class="head">
      <CommonAppBadge>{{ t('pages.featuresKicker') }}</CommonAppBadge>
      <h2 class="t-h2">{{ t('pages.featuresLead') }}</h2>
      <p class="muted">{{ t('pages.featuresDesc') }}</p>
    </div>
    <div class="layout">
      <div class="groups" role="tablist">
        <button
          v-for="g in featureGroups"
          :key="g.id"
          type="button"
          :class="{ on: group === g.id }"
          @click="group = g.id"
        >
          {{ text(g.title) }}
        </button>
      </div>
      <Transition name="swap" mode="out-in">
        <div :key="group" class="cards">
          <article v-for="f in visible" :key="f.id">
            <h3 class="t-h4">{{ text(f.title) }}</h3>
            <p v-if="f.subtitle" class="sub">{{ text(f.subtitle) }}</p>
            <p class="muted">{{ text(f.description) }}</p>
          </article>
        </div>
      </Transition>
    </div>
    <CommonAppButton class="more" variant="dark" to="/features">{{ t('pages.featuresTitle') }}</CommonAppButton>
  </CommonAppSection>
</template>

<script setup lang="ts">
import { featureGroups, features } from '~/data/features'

const { t, text } = useCopy()
const group = ref<(typeof featureGroups)[number]['id']>('register')
const visible = computed(() => features.filter(f => f.group === group.value))
</script>

<style scoped>
.head {
  max-width: 680px;
  margin-bottom: var(--space-6);
}

.head h2 {
  margin: var(--space-3) 0 var(--space-2);
}

.layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: var(--space-6);
}

.groups {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

button {
  text-align: start;
  background: transparent;
  border: 0;
  border-radius: var(--tapin-radius-sm);
  padding: 10px 12px;
  cursor: pointer;
  font-weight: 700;
  color: var(--color-text-secondary);
}

button.on {
  background: var(--color-ink);
  color: #fff;
}

.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
}

article {
  background: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
}

.sub {
  color: var(--color-primary);
  font-size: 0.85rem;
  font-weight: 700;
}

.more {
  margin-top: var(--space-6);
}

@media (max-width: 900px) {
  .layout,
  .cards {
    grid-template-columns: 1fr;
  }

  .groups {
    flex-direction: row;
    overflow: auto;
    -webkit-overflow-scrolling: touch;
  }

  .groups button {
    flex: none;
    white-space: nowrap;
  }
}
</style>
