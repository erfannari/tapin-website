<template>
  <div class="faq">
    <details
      v-for="(item, index) in items"
      :key="item.question.fa"
      :open="openIndex === index"
      @toggle="onToggle(index, $event)"
    >
      <summary>
        <span>{{ text(item.question) }}</span>
        <CommonAppIcon name="chevron" :size="18" />
      </summary>
      <p>{{ text(item.answer) }}</p>
    </details>
  </div>
</template>

<script setup lang="ts">
import type { FaqItem } from '~/data/faqs'

defineProps<{ items: FaqItem[] }>()
const { text } = useCopy()
const openIndex = ref(0)

function onToggle(index: number, event: Event) {
  const el = event.currentTarget as HTMLDetailsElement
  if (el.open) {
    openIndex.value = index
  } else if (openIndex.value === index) {
    openIndex.value = -1
  }
}
</script>

<style scoped>
.faq {
  display: grid;
  gap: 10px;
}

details {
  background: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--tapin-radius-md);
  padding: 4px 16px;
}

summary {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
  font-weight: 700;
  padding: 12px 0;
  list-style: none;
}

summary span {
  min-width: 0;
}

summary::-webkit-details-marker {
  display: none;
}

details[open] summary :deep(.icon) {
  transform: rotate(-90deg);
}

p {
  margin: 0 0 14px;
  color: var(--color-text-secondary);
}
</style>
