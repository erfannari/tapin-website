<template>
  <Html :lang="htmlLang" :dir="htmlDir">
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage :page-key="pageKey" />
    </NuxtLayout>
  </Html>
</template>

<script setup lang="ts">
const { locale } = useI18n()
const route = useRoute()
const htmlLang = computed(() => (locale.value === 'en' ? 'en' : 'fa'))
const htmlDir = computed(() => (locale.value === 'en' ? 'ltr' : 'rtl'))
const pageKey = computed(() => localeAgnosticPath(route.path))

useHead(() => ({
  htmlAttrs: {
    lang: htmlLang.value,
    dir: htmlDir.value
  }
}))
</script>
