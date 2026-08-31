<template>
  <div>
    <CommonPageHero
      :kicker="t('pages.contactKicker')"
      :title="t('pages.contactLead')"
      :description="t('pages.contactDesc')"
    />
    <CommonAppSection>
      <div class="grid">
        <CommonConsultForm />
        <div class="info">
          <h2 class="t-h3">{{ t('form.direct') }}</h2>
          <p><CommonAppIcon name="phone" :size="18" /> {{ digits(contact.phone) }}</p>
          <p class="muted">{{ text(contact.phoneHours) }}</p>
          <p><CommonAppIcon name="mail" :size="18" /> {{ contact.email }}</p>
          <p><CommonAppIcon name="pin" :size="18" /> {{ text(contact.address) }}</p>
        </div>
      </div>
    </CommonAppSection>
  </div>
</template>

<script setup lang="ts">
import { contact } from '~/data/contact'

const { t, text, digits } = useCopy()

useSiteSeo({
  title: t('pages.contactTitle'),
  description: t('pages.contactLead'),
  path: '/contact'
})
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: var(--space-6);
}

.info {
  background: var(--tapin-ink);
  color: var(--tapin-text-on-dark);
  border-radius: var(--tapin-radius-lg);
  padding: var(--space-6);
}

.info p {
  display: flex;
  gap: 8px;
  align-items: flex-start;
}

.info .muted {
  color: var(--tapin-muted-dark);
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
