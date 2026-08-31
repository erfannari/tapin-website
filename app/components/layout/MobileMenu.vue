<template>
  <Teleport to="body">
    <div v-if="open" class="overlay" @click="$emit('close')" />
    <aside class="drawer" :class="{ open }" role="dialog" aria-modal="true" :aria-label="t('nav.menu')">
      <div class="top">
        <strong>{{ t('nav.menu') }}</strong>
        <button type="button" class="x" :aria-label="t('nav.close')" @click="$emit('close')">
          <CommonAppIcon name="close" :size="20" />
        </button>
      </div>
      <CommonLangSwitch />
      <nav>
        <NuxtLink v-for="item in items" :key="item.to" :to="localePath(item.to)" class="row" @click="$emit('close')">
          {{ item.label }}
        </NuxtLink>
      </nav>
      <div class="foot">
        <CommonAppButton block variant="ghost" :href="panelUrl">{{ t('nav.login') }}</CommonAppButton>
        <CommonAppButton block :href="panelUrl">{{ t('nav.start') }}</CommonAppButton>
        <CommonAppButton block variant="ghost" to="/contact" @click="$emit('close')">{{ t('nav.consult') }}</CommonAppButton>
      </div>
    </aside>
  </Teleport>
</template>

<script setup lang="ts">
import { panelUrl } from '~/data/navigation'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const items = computed(() => [
  { label: t('nav.solutions'), to: '/solutions' },
  { label: t('nav.features'), to: '/features' },
  { label: t('nav.integrations'), to: '/integrations' },
  { label: t('nav.api'), to: '/developers' },
  { label: t('nav.pricing'), to: '/pricing' },
  { label: t('nav.tracking'), to: '/tracking' },
  { label: t('nav.blog'), to: '/blog' }
])

watch(() => route.fullPath, () => emit('close'))

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}

watch(() => props.open, (isOpen) => {
  if (!import.meta.client) return
  document.body.style.overflow = isOpen ? 'hidden' : ''
  if (isOpen) window.addEventListener('keydown', onKey)
  else window.removeEventListener('keydown', onKey)
})

onUnmounted(() => {
  if (!import.meta.client) return
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKey)
})
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(7, 9, 13, 0.55);
  z-index: 50;
}

.drawer {
  position: fixed;
  inset-block: 0;
  inset-inline-start: 0;
  width: min(360px, 92vw);
  background: var(--tapin-ink);
  color: var(--tapin-text-on-dark);
  z-index: var(--z-menu);
  transform: translateX(110%);
  transition: transform var(--tapin-medium) var(--tapin-ease);
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

html[dir='ltr'] .drawer {
  transform: translateX(-110%);
}

.drawer.open {
  transform: translateX(0);
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.x {
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
}

nav {
  display: flex;
  flex-direction: column;
  overflow: auto;
}

.row {
  padding: 14px 4px;
  border-bottom: 1px solid var(--tapin-border-dark);
  font-weight: 700;
}

.foot {
  margin-top: auto;
  display: grid;
  gap: 10px;
}
</style>
