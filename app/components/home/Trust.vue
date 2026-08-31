<template>
  <CommonAppSection tone="paper">
    <div class="scene">
      <blockquote>
        <span class="mark" aria-hidden="true">«</span>
        <p>{{ t('trust.quote') }}</p>
      </blockquote>
      <ul>
        <li
          v-for="item in cards"
          :key="item.id"
          :class="item.id"
        >
          <img :src="item.icon" alt="" width="40" height="40">
          <strong>{{ text(item.value) }}</strong>
          <span>{{ text(item.label) }}</span>
        </li>
      </ul>
    </div>
  </CommonAppSection>
</template>

<script setup lang="ts">
import { trustSignals } from '~/data/stats'

const { t, text } = useCopy()

const cards = [
  { ...trustSignals[0], id: 'wp', icon: '/logos/woo.svg' },
  { ...trustSignals[1], id: 'post', icon: '/logos/color-logo/post.svg' }
]
</script>

<style scoped>
.scene {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(240px, 0.85fr);
  gap: var(--space-6);
  align-items: stretch;
}

blockquote {
  margin: 0;
  position: relative;
  display: grid;
  align-content: center;
  padding: 32px 28px;
  background: var(--tapin-surface-elevated);
  border: 1px solid var(--tapin-border);
  border-radius: 22px;
  box-shadow: 0 18px 40px rgba(12, 16, 22, 0.05);
}

.mark {
  position: absolute;
  top: 8px;
  inset-inline-start: 16px;
  font-size: 5rem;
  line-height: 1;
  color: var(--tapin-primary);
  opacity: 0.18;
  pointer-events: none;
}

blockquote p:first-of-type {
  margin: 0;
  position: relative;
  max-width: 28ch;
  font-size: clamp(1.25rem, 2.2vw, 1.7rem);
  font-weight: 800;
  line-height: 1.75;
  color: var(--tapin-text);
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
}

li {
  display: grid;
  grid-template-columns: 40px 1fr;
  grid-template-rows: auto auto;
  column-gap: 14px;
  row-gap: 4px;
  align-content: center;
  min-height: 132px;
  padding: 22px 20px;
  border-radius: 18px;
  border: 1px solid transparent;
}

li img {
  grid-row: 1 / span 2;
  align-self: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  object-fit: contain;
  background: #fff;
}

strong {
  font-size: 2rem;
  line-height: 1;
}

span {
  font-weight: 700;
  font-size: 0.9rem;
}

.wp {
  background: #ffe8de;
  border-color: #ffc4a8;
  color: var(--tapin-primary-dark);
}

.wp strong {
  color: var(--tapin-primary);
}

.post {
  background: #d9f7ec;
  border-color: #9ee9cc;
  color: #146b4e;
}

.post strong {
  color: #0f7a56;
}

@media (max-width: 900px) {
  .scene {
    grid-template-columns: 1fr;
  }

  blockquote p:first-of-type {
    max-width: none;
  }

  li {
    min-height: 108px;
  }
}
</style>
