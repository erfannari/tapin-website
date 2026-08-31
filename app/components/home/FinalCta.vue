<template>
  <section class="final mesh mesh-dark">
    <CommonAppContainer>
      <h2 class="t-kinetic">{{ t('final.title') }}</h2>
      <div class="actions">
        <CommonAppButton size="lg" :href="panelUrl">{{ t('final.cta') }}</CommonAppButton>
        <CommonAppButton size="lg" variant="ghost" to="/contact">{{ t('final.consult') }}</CommonAppButton>
      </div>
    </CommonAppContainer>
  </section>
</template>

<script setup lang="ts">
import { panelUrl } from '~/data/navigation'

const { t } = useI18n()
</script>

<style scoped>
.final {
  background:
    radial-gradient(circle at 80% 10%, rgba(255, 84, 22, 0.22), transparent 34%),
    var(--tapin-ink);
  color: var(--tapin-text-on-dark);
  padding: var(--space-11) 0;
}

h2 {
  max-width: 12ch;
  margin: 0 0 var(--space-6);
}

.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

@media (max-width: 560px) {
  .final {
    padding: var(--space-8) 0;
  }

  h2 {
    max-width: none;
  }

  .actions {
    flex-direction: column;
  }

  .actions :deep(.btn) {
    width: 100%;
  }
}
</style>
