<template>
  <div class="err">
    <p class="code">404</p>
    <h1 class="t-display">{{ t('pages.notFound') }}</h1>
    <p class="muted">{{ t('pages.notFoundLead') }}</p>
    <CommonAppButton to="/">{{ t('pages.backHome') }}</CommonAppButton>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: `${t('pages.notFound')} | ${t('seo.suffix')}`
})
</script>

<style scoped>
.err {
  min-height: 100vh;
  display: grid;
  place-content: center;
  text-align: center;
  gap: 16px;
  padding: 40px;
  background: var(--color-ink);
  color: var(--color-text-on-dark);
}

.code {
  color: var(--tapin-primary);
  font-weight: 800;
  font-size: 1.1rem;
  margin: 0;
}

.muted {
  color: var(--color-text-on-dark-muted);
}
</style>
