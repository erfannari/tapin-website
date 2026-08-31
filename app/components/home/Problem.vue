<template>
  <section class="problem mesh">
    <CommonAppContainer>
      <div class="row">
        <div class="copy">
          <h2 class="t-kinetic t-oneline">{{ t('problem.line1') }}</h2>
          <ol class="chips">
            <li v-for="chip in chips" :key="chip">{{ t(chip) }}</li>
          </ol>
        </div>
        <div class="scale">
          <p class="cap">{{ t('stats.caption') }}</p>
          <p v-if="shipments" class="t-giant t-oneline">{{ text(shipments.value) }}</p>
          <ul>
            <li v-for="item in others" :key="item.id">
              <strong>{{ text(item.value) }}</strong>
              <span>{{ text(item.label) }}</span>
            </li>
          </ul>
        </div>
      </div>
    </CommonAppContainer>
  </section>
</template>

<script setup lang="ts">
import { stats } from '~/data/stats'

const { t, text } = useCopy()
const shipments = stats.find(s => s.id === 'shipments')
const others = stats.filter(s => s.id !== 'shipments')
const chips = ['problem.c1', 'problem.c2', 'problem.c3', 'problem.c4', 'problem.c5'] as const
</script>

<style scoped>
.problem {
  background: var(--tapin-background);
  color: var(--tapin-text);
  padding: var(--space-9) 0;
}

.row {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: var(--space-7);
  align-items: start;
}

.chips {
  list-style: none;
  margin: var(--space-5) 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chips li {
  display: inline-flex;
  align-items: center;
  padding: 8px 14px;
  border: 1px solid var(--tapin-primary);
  background: var(--tapin-surface);
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 700;
}

.cap {
  max-width: 24ch;
  margin: 0 0 var(--space-3);
  color: var(--tapin-muted);
  font-size: 1.05rem;
}

.t-giant {
  margin: 0;
}

ul {
  list-style: none;
  margin: var(--space-5) 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-5);
}

strong {
  display: block;
  font-size: clamp(1.5rem, 3vw, 2.2rem);
  color: var(--tapin-primary);
}

span {
  color: var(--tapin-muted);
}

@media (max-width: 900px) {
  .row {
    grid-template-columns: 1fr;
    gap: var(--space-6);
  }

  .t-kinetic,
  .t-giant {
    white-space: normal;
  }

  .t-giant {
    font-size: clamp(2.4rem, 18vw, 4.5rem);
  }
}
</style>
