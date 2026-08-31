<template>
  <div>
    <CommonPageHero
      :kicker="t('pages.trackingKicker')"
      :title="t('pages.trackingLead')"
      :description="t('pages.trackingDesc')"
    />
    <CommonAppSection>
      <div class="layout">
        <form @submit.prevent="search">
          <label for="code">{{ t('trackPage.code') }}</label>
          <div class="row">
            <input id="code" v-model="code" required :placeholder="t('trackPage.ph')">
            <CommonAppButton type="submit">{{ t('trackPage.go') }}</CommonAppButton>
          </div>
          <p v-if="state === 'empty'" class="muted">{{ t('trackPage.empty') }}</p>
          <p v-else-if="state === 'error'" class="err">{{ t('trackPage.err') }}</p>
        </form>
        <ProductMockTracking />
      </div>
    </CommonAppSection>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const code = ref('')
const state = ref<'idle' | 'empty' | 'error'>('idle')

function search() {
  if (!code.value.trim()) {
    state.value = 'empty'
    return
  }
  state.value = 'error'
}

useSiteSeo({
  title: t('pages.trackingTitle'),
  description: t('pages.trackingLead'),
  path: '/tracking'
})
</script>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-6);
  align-items: start;
}

label {
  display: block;
  font-weight: 700;
  margin-bottom: 8px;
}

.row {
  display: flex;
  gap: 8px;
}

input {
  flex: 1;
  border: 1px solid var(--color-border);
  border-radius: var(--tapin-radius-md);
  padding: 10px 16px;
}

.err {
  color: var(--color-warning);
}

@media (max-width: 800px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .row {
    flex-direction: column;
  }

  .row :deep(.btn) {
    width: 100%;
  }
}
</style>
