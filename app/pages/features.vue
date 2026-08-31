<template>
  <div>
    <CommonPageHero
      :kicker="t('pages.featuresKicker')"
      :title="t('pages.featuresLead')"
      :description="t('pages.featuresDesc')"
    />
    <CommonAppSection tone="paper">
      <div class="layout">
        <nav class="groups" aria-label="groups">
          <button
            v-for="g in featureGroups"
            :key="g.id"
            type="button"
            :class="{ on: group === g.id }"
            @click="group = g.id"
          >
            {{ text(g.title) }}
          </button>
        </nav>
        <div class="stage">
          <article
            v-for="(f, i) in visible"
            :key="f.id"
            :class="{ lead: i === 0 }"
          >
            <h2 class="t-h3">{{ text(f.title) }}</h2>
            <p v-if="f.subtitle" class="sub">{{ text(f.subtitle) }}</p>
            <p class="muted">{{ text(f.description) }}</p>
          </article>
        </div>
      </div>
    </CommonAppSection>
  </div>
</template>

<script setup lang="ts">
import { featureGroups, features } from '~/data/features'

const { t, text } = useCopy()
const group = ref<(typeof featureGroups)[number]['id']>('register')
const visible = computed(() => features.filter(f => f.group === group.value))

useSiteSeo({
  title: t('pages.featuresTitle'),
  description: t('pages.featuresLead'),
  path: '/features'
})
</script>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: var(--space-7);
}

.groups {
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: sticky;
  top: calc(var(--header-h) + 16px);
  height: fit-content;
}

button {
  text-align: start;
  background: transparent;
  border: 0;
  border-radius: var(--tapin-radius-sm);
  padding: 10px 12px;
  cursor: pointer;
  font-weight: 700;
  color: var(--tapin-muted);
}

button.on {
  background: var(--tapin-ink);
  color: #fff;
}

.stage {
  display: grid;
  gap: var(--space-4);
}

article {
  background: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
}

.lead {
  padding: var(--space-7);
  background: var(--tapin-ink);
  color: var(--tapin-text-on-dark);
  border-color: var(--tapin-ink);
}

.lead .muted {
  color: var(--tapin-muted-dark);
}

.sub {
  color: var(--tapin-primary);
  font-size: 0.85rem;
  font-weight: 700;
}

@media (max-width: 900px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .groups {
    position: static;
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
