<template>
  <header class="header" :class="{ solid: isSolid }">
    <CommonAppContainer>
      <div class="bar">
        <NuxtLink :to="localePath('/')" class="logo" :aria-label="t('brand')">
          <img src="/favicon.ico" alt="" width="28" height="28">
          <span class="word">{{ t('brand') }}</span>
        </NuxtLink>

        <nav class="desktop" :aria-label="t('nav.menu')">
          <div
            v-for="item in items"
            :key="item.label"
            class="item"
            @mouseenter="open = item.label"
            @mouseleave="open = null"
          >
            <NuxtLink :to="localePath(item.to)" class="link">{{ item.label }}</NuxtLink>
            <div v-if="item.children && open === item.label" class="mega">
              <NuxtLink
                v-for="(child, ci) in item.children"
                :key="child.label"
                :to="localePath(child.to)"
                class="mega-link"
                :style="{ animationDelay: `${ci * 70}ms` }"
              >
                <strong>{{ child.label }}</strong>
                <span v-if="child.hint">{{ child.hint }}</span>
              </NuxtLink>
            </div>
          </div>
        </nav>

        <div class="actions">
          <CommonLangSwitch />
          <a class="login" :href="panelUrl">{{ t('nav.login') }}</a>
          <CommonAppButton class="cta" size="sm" :href="panelUrl">{{ t('nav.start') }}</CommonAppButton>
          <button class="burger" type="button" :aria-label="t('nav.menu')" @click="mobileOpen = true">
            <CommonAppIcon name="menu" :size="22" />
          </button>
        </div>
      </div>
    </CommonAppContainer>
    <LayoutMobileMenu :open="mobileOpen" @close="mobileOpen = false" />
  </header>
</template>

<script setup lang="ts">
import { panelUrl } from '~/data/navigation'

const { t } = useI18n()
const localePath = useLocalePath()
const mobileOpen = ref(false)
const open = ref<string | null>(null)
const isSolid = ref(false)

const items = computed(() => [
  {
    label: t('nav.solutions'),
    to: '/solutions',
    children: [
      { label: t('nav.shippers'), to: '/solutions' },
      { label: t('nav.developers'), to: '/developers' },
      { label: t('nav.carriers'), to: '/solutions' }
    ]
  },
  { label: t('nav.features'), to: '/features' },
  { label: t('nav.integrations'), to: '/integrations' },
  { label: t('nav.api'), to: '/developers' },
  { label: t('nav.pricing'), to: '/pricing' },
  { label: t('nav.tracking'), to: '/tracking' },
  { label: t('nav.blog'), to: '/blog' }
])

function onScroll() {
  isSolid.value = window.scrollY > 12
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
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  height: calc(var(--header-h) + env(safe-area-inset-top, 0px));
  padding-top: env(safe-area-inset-top, 0px);
  display: flex;
  align-items: center;
  background: rgba(7, 9, 13, 0.72);
  color: var(--tapin-text-on-dark);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid transparent;
}

.header.solid {
  border-bottom-color: var(--tapin-border-dark);
}

.bar {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--space-5);
  min-height: var(--header-h);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  font-size: 1.15rem;
}

.logo img {
  width: 28px;
  height: 28px;
  display: block;
  border-radius: 6px;
}

.desktop {
  display: flex;
  justify-content: center;
  gap: 2px;
}

.item {
  position: relative;
}

.link {
  display: block;
  padding: 10px 11px;
  color: var(--tapin-muted-dark);
  font-size: 0.88rem;
  font-weight: 600;
}

.link:hover,
.router-link-active {
  color: var(--tapin-text-on-dark);
}

.mega {
  position: absolute;
  top: 100%;
  inset-inline-start: 0;
  min-width: 260px;
  padding: 8px;
  background: var(--tapin-ink-soft);
  border: 1px solid var(--tapin-border-dark);
  border-radius: var(--tapin-radius-md);
  box-shadow: var(--shadow-lg);
  transform-origin: top center;
  animation: mega-in 240ms var(--tapin-ease) both;
}

@keyframes mega-in {
  0% {
    opacity: 0;
    transform: scaleY(0) translateY(-6px);
  }
  100% {
    opacity: 1;
    transform: scaleY(1) translateY(0);
  }
}

.mega-link {
  display: grid;
  gap: 2px;
  padding: 10px 12px;
  border-radius: var(--tapin-radius-sm);
  color: var(--tapin-text-on-dark);
  transform-origin: top center;
  opacity: 0;
  animation: mega-item-in 280ms var(--tapin-ease) both;
}

.mega-link span {
  color: var(--tapin-muted-dark);
  font-size: 0.78rem;
  font-weight: 500;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}  .mega-link:hover {
    background: var(--tapin-ink-elevated);
  }

  @keyframes mega-item-in {
    0% {
      opacity: 0;
      transform: scaleY(0) translateY(-4px);
    }
    100% {
      opacity: 1;
      transform: scaleY(1) translateY(0);
    }
  }

.actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.login {
  color: var(--tapin-muted-dark);
  font-weight: 700;
  font-size: 0.88rem;
}

.burger {
  display: none;
  background: none;
  border: 0;
  color: inherit;
  padding: 6px;
  cursor: pointer;
}

@media (max-width: 1100px) {
  .desktop,
  .login,
  .cta {
    display: none;
  }

  .burger {
    display: block;
  }

  .bar {
    grid-template-columns: 1fr auto;
  }
}
</style>
