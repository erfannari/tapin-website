<template>
  <section ref="heroEl" class="hero">
    <ClientOnly>
      <FxWebGlField />
    </ClientOnly>
    <div class="grid">
      <div class="copy">
        <h1 class="t-kinetic t-oneline">{{ t('hero.line1') }} {{ t('hero.line2') }}</h1>
        <p class="lead">{{ t('hero.lead') }}</p>
        <div class="actions">
          <CommonAppButton size="lg" :href="panelUrl" icon="arrow">{{ t('hero.cta') }}</CommonAppButton>
          <CommonAppButton size="lg" variant="ghost" to="/tracking">{{ t('hero.track') }}</CommonAppButton>
        </div>
      </div>
      <div class="stage">
        <ClientOnly>
          <FxWebGlHub />
        </ClientOnly>
      </div>
    </div>
    <Transition name="hint">
      <button
        v-if="hint"
        type="button"
        class="hint"
        :aria-label="t('hero.more')"
        @click="goNext"
      >
        <span class="mouse" aria-hidden="true">
          <span class="wheel" />
        </span>
      </button>
    </Transition>
  </section>
</template>

<script setup lang="ts">
import { panelUrl } from '~/data/navigation'

const { t } = useI18n()
const heroEl = ref<HTMLElement | null>(null)
const hint = ref(true)

function onScroll() {
  hint.value = window.scrollY < 24
}

function goNext() {
  const next = heroEl.value?.nextElementSibling
  if (next instanceof HTMLElement) {
    next.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  background: var(--tapin-ink);
  color: var(--tapin-text-on-dark);
  min-height: calc(100vh - var(--header-h));
  height: calc(100vh - var(--header-h));
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 0 72px;
  overflow: hidden;
}

.grid {
  position: relative;
  z-index: 1;
  flex: 1;
  width: min(100%, 1800px);
  margin-inline: auto;
  margin-top: 5vh;
  padding-inline: 28px 10px;
  display: grid;
  grid-template-columns: minmax(240px, 0.45fr) minmax(0, 1.75fr);
  column-gap: clamp(40px, 8vw, 120px);
  align-items: center;
}

.copy {
  position: relative;
  z-index: 2;
  justify-self: start;
  align-self: center;
  max-width: 28rem;
}

.stage {
  min-height: 0;
  height: 100%;
  align-self: center;
  margin-left: clamp(-80px, -6vw, -28px);
  overflow: visible;
  isolation: isolate;
}

.stage :deep(.hub) {
  height: 100%;
  min-height: 100%;
}

.lead {
  max-width: 36ch;
  margin: var(--space-5) 0 0;
  color: var(--tapin-muted-dark);
  font-size: 1.05rem;
  line-height: 1.9;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: var(--space-5);
}

.hint {
  position: absolute;
  z-index: 4;
  left: 0;
  right: 0;
  bottom: 22px;
  display: grid;
  place-items: center;
  width: 56px;
  height: 80px;
  margin-inline: auto;
  padding: 0;
  border: 0;
  background: transparent;
  color: rgba(255, 196, 140, 0.92);
  cursor: pointer;
}

.mouse {
  display: block;
  width: 30px;
  height: 46px;
  border: 2px solid currentColor;
  border-radius: 16px;
  animation: bob 1.55s ease-in-out infinite;
}

.wheel {
  display: block;
  width: 4px;
  height: 9px;
  margin: 9px auto 0;
  border-radius: 99px;
  background: currentColor;
}

@keyframes bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(7px); }
}

@media (prefers-reduced-motion: reduce) {
  .mouse {
    animation: none;
  }
}

.hint-enter-active,
.hint-leave-active {
  transition: opacity 0.28s ease, transform 0.28s ease;
}

.hint-enter-from,
.hint-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (max-width: 1100px) {
  .grid {
    grid-template-columns: 1fr;
    column-gap: 0;
    padding-inline: 28px;
    margin-top: 0;
  }

  .copy {
    max-width: none;
    justify-self: stretch;
  }

  .stage {
    order: -1;
    margin-inline-end: 0;
    margin-left: 0;
    transform: none;
    min-height: clamp(380px, 70vw, 520px);
    overflow: visible;
  }
}

@media (max-width: 960px) {
  .hero {
    min-height: 0;
    height: auto;
    padding: var(--space-4) 0 var(--space-6);
  }

  .stage {
    min-height: clamp(340px, 82vw, 460px);
  }

  .actions {
    gap: 10px;
  }

  .t-kinetic {
    white-space: normal;
    font-size: clamp(1.45rem, 7vw, 2.2rem);
  }
}
</style>
