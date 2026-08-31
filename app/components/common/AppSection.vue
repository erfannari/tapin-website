<template>
  <section class="section mesh" :class="[tone, { tight, 'mesh-dark': tone === 'dark' }]" :id="id">
    <CommonAppContainer>
      <slot />
    </CommonAppContainer>
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  tone?: 'light' | 'dark' | 'paper'
  tight?: boolean
  id?: string
}>(), {
  tone: 'light'
})
</script>

<style scoped>
.section {
  padding: var(--space-10) 0;
}

.tight {
  padding: var(--space-8) 0;
}

.light {
  background: var(--color-background);
  color: var(--color-text-primary);
}

.paper {
  background: var(--color-surface);
  color: var(--color-text-primary);
}

.dark {
  background: var(--color-ink);
  color: var(--color-text-on-dark);
}

@media (max-width: 768px) {
  .section {
    padding: var(--space-8) 0;
  }
}
</style>
