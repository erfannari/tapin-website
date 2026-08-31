<template>
  <Html :lang="htmlLang" :dir="htmlDir">
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </Html>
</template>

<script setup lang="ts">
const { locale } = useI18n()
const htmlLang = computed(() => (locale.value === 'en' ? 'en' : 'fa'))
const htmlDir = computed(() => (locale.value === 'en' ? 'ltr' : 'rtl'))

useHead(() => ({
  htmlAttrs: {
    lang: htmlLang.value,
    dir: htmlDir.value
  }
}))
</script>
