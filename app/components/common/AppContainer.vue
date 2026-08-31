<template>
  <div class="container" :class="{ narrow }">
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  narrow?: boolean
}>()
</script>

<style scoped>
.container {
  width: min(var(--container), calc(100% - 40px));
  margin-inline: auto;
}

.narrow {
  width: min(820px, calc(100% - 40px));
}

@media (max-width: 640px) {
  .container,
  .narrow {
    width: min(var(--container), calc(100% - 24px));
  }
}
</style>
