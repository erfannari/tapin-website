<template>
  <footer class="footer mesh mesh-dark">
    <CommonAppContainer>
      <div class="cta-band">
        <div>
          <p class="kicker">{{ t('final.kicker') }}</p>
          <h2 class="t-h2">{{ t('final.title') }}</h2>
        </div>
        <div class="cta-actions">
          <CommonAppButton :href="panelUrl">{{ t('final.cta') }}</CommonAppButton>
          <CommonAppButton variant="ghost" to="/contact">{{ t('final.consult') }}</CommonAppButton>
        </div>
      </div>
      <div class="grid">
        <div class="brand">
          <div class="logo">
            <img src="/favicon.ico" alt="" width="28" height="28">
            <strong>{{ t('brand') }}</strong>
          </div>
          <p class="t-body-small muted-dark">{{ t('footer.blurb') }}</p>
        </div>
        <div>
          <h3>{{ t('footer.product') }}</h3>
          <NuxtLink :to="localePath('/features')">{{ t('nav.features') }}</NuxtLink>
          <NuxtLink :to="localePath('/solutions')">{{ t('nav.solutions') }}</NuxtLink>
          <NuxtLink :to="localePath('/tracking')">{{ t('nav.tracking') }}</NuxtLink>
          <NuxtLink :to="localePath('/pricing')">{{ t('nav.pricing') }}</NuxtLink>
          <NuxtLink :to="localePath('/integrations')">{{ t('nav.integrations') }}</NuxtLink>
        </div>
        <div>
          <h3>{{ t('footer.resources') }}</h3>
          <a :href="docsUrl" target="_blank" rel="noopener noreferrer">{{ t('api.cta') }}</a>
          <NuxtLink :to="localePath('/faq')">{{ t('faq.title') }}</NuxtLink>
          <NuxtLink :to="localePath('/blog')">{{ t('nav.blog') }}</NuxtLink>
          <NuxtLink :to="localePath('/contact')">{{ t('nav.consult') }}</NuxtLink>
        </div>
        <div>
          <h3>{{ t('footer.company') }}</h3>
          <NuxtLink :to="localePath('/about')">{{ t('pages.aboutKicker') }}</NuxtLink>
          <NuxtLink :to="localePath('/contact')">{{ t('footer.contact') }}</NuxtLink>
        </div>
        <div>
          <h3>{{ t('footer.contact') }}</h3>
          <p>{{ digits(contact.phone) }}</p>
          <p class="t-caption muted-dark">{{ text(contact.phoneHours) }}</p>
          <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
          <p class="t-caption muted-dark">{{ text(contact.address) }}</p>
        </div>
      </div>
      <p class="legal">{{ t('footer.legal', { company: contact.company }) }}</p>
    </CommonAppContainer>
  </footer>
</template>

<script setup lang="ts">
import { contact } from '~/data/contact'
import { docsUrl, panelUrl } from '~/data/navigation'

const { t, text, digits } = useCopy()
const localePath = useLocalePath()
</script>

<style scoped>
.footer {
  background: #05060a;
  color: var(--tapin-text-on-dark);
  padding: var(--space-9) 0 calc(var(--space-6) + env(safe-area-inset-bottom, 0px));
}

.cta-band {
  display: flex;
  justify-content: space-between;
  gap: var(--space-5);
  align-items: end;
  padding-bottom: var(--space-8);
  border-bottom: 1px solid var(--tapin-border-dark);
  margin-bottom: var(--space-8);
}

.kicker {
  color: var(--tapin-primary);
  font-weight: 700;
  margin: 0 0 var(--space-2);
}

.cta-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.grid {
  display: grid;
  grid-template-columns: 1.4fr repeat(4, 1fr);
  gap: var(--space-6);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: var(--space-3);
  font-size: 1.2rem;
}

.logo img {
  width: 28px;
  height: 28px;
  display: block;
  border-radius: 6px;
}

h3 {
  margin: 0 0 var(--space-3);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--tapin-muted-dark);
}

.grid a,
.grid p {
  display: block;
  margin: 0 0 8px;
  color: var(--tapin-text-on-dark);
  font-size: 0.92rem;
}

.legal {
  margin: var(--space-8) 0 0;
  color: var(--tapin-muted-dark);
  font-size: 0.8rem;
}

@media (max-width: 960px) {
  .grid {
    grid-template-columns: 1fr 1fr;
  }

  .cta-band {
    flex-direction: column;
    align-items: stretch;
  }

  .cta-actions :deep(.btn) {
    width: auto;
  }
}

@media (max-width: 560px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .cta-actions {
    flex-direction: column;
  }

  .cta-actions :deep(.btn) {
    width: 100%;
  }
}
</style>
