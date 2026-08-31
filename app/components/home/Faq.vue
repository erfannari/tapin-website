<template>
  <CommonAppSection>
    <div class="split">
      <div>
        <h2 class="t-h2">{{ t('faq.title') }}</h2>
        <CommonAppButton variant="outline" to="/faq">{{ t('faq.more') }}</CommonAppButton>
      </div>
      <CommonFaqList :items="faqs.slice(0, 4)" />
    </div>
  </CommonAppSection>
</template>

<script setup lang="ts">
import { faqs } from '~/data/faqs'

const { t } = useI18n()
</script>

<style scoped>
.split {
  display: grid;
  grid-template-columns: 0.7fr 1.3fr;
  gap: var(--space-7);
}

h2 {
  margin-bottom: var(--space-5);
}

@media (max-width: 900px) {
  .split {
    grid-template-columns: 1fr;
  }
}
</style>
