<template>
  <div class="bar" role="progressbar" :aria-valuenow="pct" aria-valuemin="0" aria-valuemax="100" :aria-label="t('scroll')">
    <span :style="{ width: `${pct}%` }" />
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const pct = ref(0)

function onScroll() {
  const h = document.documentElement.scrollHeight - window.innerHeight
  pct.value = h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.bar {
  position: fixed;
  inset-inline: 0;
  top: 0;
  z-index: calc(var(--z-header) + 1);
  height: 2px;
  pointer-events: none;
}

span {
  display: block;
  height: 100%;
  background: var(--tapin-primary);
  width: 0;
}
</style>
