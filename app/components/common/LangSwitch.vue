<template>
  <div class="switch" role="group" :aria-label="t('langFa') + ' / ' + t('langEn')">
    <button
      type="button"
      class="opt"
      :class="{ on: locale === 'fa' }"
      :aria-pressed="locale === 'fa'"
      @click="change('fa')"
    >{{ t('langFa') }}</button>
    <button
      type="button"
      class="opt"
      :class="{ on: locale === 'en' }"
      :aria-pressed="locale === 'en'"
      @click="change('en')"
    >{{ t('langEn') }}</button>
  </div>
</template>

<script setup lang="ts">
const { t, locale, setLocale } = useI18n()

async function change(code: 'fa' | 'en') {
  if (locale.value === code) return
  await setLocale(code)
}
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
  border: 0;
  background: transparent;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--tapin-muted-dark);
  cursor: pointer;
  transition: background var(--tapin-fast) var(--tapin-ease), color var(--tapin-fast) var(--tapin-ease);
}

.opt.on {
  background: var(--tapin-ink-elevated);
  color: var(--tapin-text-on-dark);
}
</style>
