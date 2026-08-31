<template>
  <div class="shell">
    <a class="skip-link" href="#main">{{ t('skip') }}</a>
    <CommonScrollProgress />
    <LayoutAppHeader />
    <main id="main">
      <slot />
    </main>
    <ClientOnly>
      <FxMeshPointer />
      <FxRouteVeil />
    </ClientOnly>
    <LayoutAppFooter />
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
</script>

<style scoped>
.shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  overflow-x: clip;
}
</style>
