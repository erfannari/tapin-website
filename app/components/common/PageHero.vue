<template>
  <header class="hero" :class="tone">
    <CommonAppContainer>
      <p class="kicker t-caption">{{ kicker }}</p>
      <h1 class="t-display t-oneline">{{ title }}</h1>
      <p class="lead">{{ description }}</p>
      <span class="route" aria-hidden="true" />
    </CommonAppContainer>
  </header>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  kicker: string
  title: string
  description: string
  tone?: 'dark' | 'light'
}>(), {
  tone: 'dark'
})
</script>

<style scoped>
.hero {
  position: relative;
  padding: calc(var(--space-10) + 12px) 0 var(--space-8);
  overflow: hidden;
}

@media (max-width: 720px) {
  .hero {
    padding: var(--space-8) 0 var(--space-6);
  }

  h1 {
    white-space: normal;
  }

  .lead {
    font-size: 1rem;
    max-width: none;
  }
}

.dark {
  background-color: var(--tapin-ink);
  color: var(--tapin-text-on-dark);
}

.light {
  background-color: var(--tapin-background);
}

.kicker {
  color: var(--tapin-primary);
  margin: 0 0 var(--space-4);
}

h1 {
  max-width: none;
  font-size: clamp(1.2rem, 2.7vw, 2.2rem);
}

.lead {
  max-width: 42ch;
  margin: var(--space-5) 0 0;
  font-size: 1.12rem;
  line-height: 1.9;
}

.dark .lead {
  color: var(--tapin-muted-dark);
}

.route {
  display: block;
  width: min(280px, 40vw);
  height: 2px;
  margin-top: var(--space-7);
  background: linear-gradient(to left, var(--tapin-primary), var(--tapin-route));
}

html[dir='ltr'] .route {
  background: linear-gradient(to right, var(--tapin-primary), var(--tapin-route));
}
</style>
