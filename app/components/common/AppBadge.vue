<template>
  <span class="badge" :class="tone">
    <slot />
  </span>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  tone?: 'default' | 'accent' | 'dark' | 'success'
}>(), {
  tone: 'default'
})
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.default {
  background: var(--color-primary-soft);
  color: #9a4300;
}

.accent {
  background: rgba(255, 122, 26, 0.16);
  color: var(--color-primary);
}

.dark {
  background: var(--color-ink-elevated);
  color: var(--color-text-on-dark-muted);
}

.success {
  background: rgba(30, 201, 138, 0.14);
  color: var(--color-success);
}
</style>
