<template>
  <NuxtLink
    v-if="to"
    class="btn"
    :class="classes"
    :to="resolvedTo"
  >
    <slot />
    <CommonAppIcon v-if="icon" :name="icon" :size="18" />
  </NuxtLink>
  <a
    v-else-if="href"
    class="btn"
    :class="classes"
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
  >
    <slot />
    <CommonAppIcon v-if="icon" :name="icon" :size="18" />
  </a>
  <button
    v-else
    class="btn"
    :class="classes"
    :type="type"
  >
    <slot />
    <CommonAppIcon v-if="icon" :name="icon" :size="18" />
  </button>
</template>

<script setup lang="ts">
import type { IconName } from './AppIcon.vue'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  to?: string
  href?: string
  type?: 'button' | 'submit'
  icon?: IconName
  block?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button'
})

const localePath = useLocalePath()
const resolvedTo = computed(() => props.to ? localePath(props.to) : undefined)

const classes = computed(() => [
  `btn--${props.variant}`,
  `btn--${props.size}`,
  { 'btn--block': props.block }
])
</script>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  max-width: 100%;
  border: 1px solid transparent;
  border-radius: var(--tapin-radius-md);
  cursor: pointer;
  font-weight: 700;
  line-height: 1.2;
  transition: background var(--tapin-fast) var(--tapin-ease), color var(--tapin-fast) var(--tapin-ease), border-color var(--tapin-fast) var(--tapin-ease), transform var(--tapin-fast) var(--tapin-ease), gap var(--tapin-fast) var(--tapin-ease);
  white-space: nowrap;
}

.btn:hover {
  transform: translateY(-1px);
  gap: 10px;
}

.btn--sm {
  min-height: 36px;
  padding: 0 14px;
  font-size: 0.85rem;
}

.btn--md {
  min-height: 44px;
  padding: 0 18px;
  font-size: 0.95rem;
}

.btn--lg {
  min-height: 52px;
  padding: 0 22px;
  font-size: 1rem;
}

.btn--block {
  width: 100%;
}

.btn--primary {
  background: var(--color-primary);
  color: var(--color-ink);
}

.btn--primary:hover {
  background: var(--color-primary-hover);
}

.btn--secondary {
  background: var(--color-surface-elevated);
  color: var(--color-text-primary);
  border-color: var(--color-border);
}

.btn--ghost {
  background: transparent;
  color: var(--color-text-on-dark);
  border-color: var(--color-border-dark);
}

.btn--ghost:hover {
  background: var(--color-ink-elevated);
}

.btn--dark {
  background: var(--color-ink);
  color: var(--color-text-on-dark);
}

.btn--outline {
  background: transparent;
  color: var(--color-ink);
  border-color: var(--color-border);
}

.btn--outline:hover {
  border-color: var(--color-ink);
}

@media (max-width: 420px) {
  .btn {
    white-space: normal;
    text-align: center;
  }

  .btn--lg {
    min-height: 48px;
    padding: 8px 16px;
    font-size: 0.92rem;
  }
}
</style>
