<template>
  <div class="switch" role="group" :aria-label="t('langFa') + ' / ' + t('langEn')">
    <NuxtLink :to="switchLocalePath('fa')" class="opt" :class="{ on: locale === 'fa' }">{{ t('langFa') }}</NuxtLink>
    <NuxtLink :to="switchLocalePath('en')" class="opt" :class="{ on: locale === 'en' }">{{ t('langEn') }}</NuxtLink>
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
</script>

<style scoped>
.switch {
  display: inline-flex;
  border: 1px solid var(--color-border-dark);
  border-radius: var(--tapin-radius-sm);
  overflow: hidden;
}

.opt {
  padding: 6px 10px;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--tapin-muted-dark);
  transition: background var(--tapin-fast) var(--tapin-ease), color var(--tapin-fast) var(--tapin-ease);
}

.opt.on {
  background: var(--tapin-ink-elevated);
  color: var(--tapin-text-on-dark);
}
</style>
