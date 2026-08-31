<template>
  <CommonAppSection>
    <div class="split">
      <div class="copy">
        <h2 class="t-h2">
          <span>{{ t('product.titleLead') }}</span>
          <span class="rest">{{ t('product.titleRest') }}</span>
        </h2>
        <div class="tabs" role="tablist">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="active === tab.id"
            :class="{ on: active === tab.id }"
            @click="hold(tab.id)"
          >
            <span class="idx" aria-hidden="true">{{ text(tab.number) }}</span>
            <span class="meta">
              <strong>{{ t(tab.key) }}</strong>
              <span>{{ t(tab.hint) }}</span>
            </span>
          </button>
        </div>
      </div>
      <div class="stage">
        <Transition name="swap" mode="out-in">
          <ProductMockOrders v-if="active === 'orders'" />
          <ProductMockTracking v-else-if="active === 'track'" />
          <ProductMockFinance v-else-if="active === 'finance'" />
          <ProductMockLabel v-else />
        </Transition>
      </div>
    </div>
  </CommonAppSection>
</template>

<script setup lang="ts">
const { t, text } = useCopy()
const reduced = useReducedMotion()

const tabs = [
  { id: 'orders', key: 'product.orders', hint: 'product.dOrders', number: { fa: '۰۱', en: '01' } },
  { id: 'track', key: 'product.track', hint: 'product.dTrack', number: { fa: '۰۲', en: '02' } },
  { id: 'finance', key: 'product.finance', hint: 'product.dFinance', number: { fa: '۰۳', en: '03' } },
  { id: 'label', key: 'product.label', hint: 'product.dLabel', number: { fa: '۰۴', en: '04' } }
] as const

const active = ref<(typeof tabs)[number]['id']>('orders')
let timer: ReturnType<typeof setInterval> | undefined

function hold(id: (typeof tabs)[number]['id']) {
  active.value = id
  play()
}

function play() {
  stop()
  if (reduced.value) return
  timer = setInterval(() => {
    const i = tabs.findIndex(tab => tab.id === active.value)
    active.value = tabs[(i + 1) % tabs.length]!.id
  }, 7000)
}

function stop() {
  if (timer) clearInterval(timer)
  timer = undefined
}

onMounted(play)
onUnmounted(stop)
watch(reduced, (off) => {
  if (off) stop()
  else play()
})
</script>

<style scoped>
.split {
  display: grid;
  grid-template-columns: minmax(260px, 0.92fr) minmax(0, 1.18fr);
  gap: var(--space-7);
  align-items: stretch;
}

.copy {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  min-height: 100%;
}

h2 {
  margin: 0;
  max-width: none;
  font-size: clamp(1.7rem, 3.6vw, 2.65rem);
  font-weight: 900;
  line-height: 1.3;
}

h2 span {
  display: block;
}

h2 .rest {
  white-space: nowrap;
}

.tabs {
  display: grid;
  grid-template-rows: repeat(4, minmax(72px, 1fr));
  gap: 10px;
  flex: 1;
}

button {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 14px;
  text-align: start;
  background: var(--tapin-surface-elevated);
  border: 1px solid var(--tapin-border);
  border-radius: var(--tapin-radius-lg);
  padding: 14px 16px;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(12, 16, 22, 0.04);
  overflow: hidden;
  transition:
    border-color 220ms var(--tapin-ease),
    background 220ms var(--tapin-ease),
    color 220ms var(--tapin-ease),
    box-shadow 220ms var(--tapin-ease),
    transform 220ms var(--tapin-ease);
}

button::before {
  content: '';
  position: absolute;
  inset-block: 10px;
  inset-inline-start: 0;
  width: 3px;
  border-radius: 99px;
  background: transparent;
  transition: background 220ms var(--tapin-ease);
}

button:hover {
  border-color: #ffc4a8;
  transform: translateY(-1px);
  box-shadow: 0 12px 28px rgba(12, 16, 22, 0.07);
}

.idx {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 0.68rem;
  font-weight: 800;
  color: var(--tapin-primary);
  background: #ffe8de;
  border: 1px solid #ffc4a8;
  transition: background 220ms var(--tapin-ease), color 220ms var(--tapin-ease), border-color 220ms var(--tapin-ease);
}

.meta {
  display: grid;
  gap: 3px;
  min-width: 0;
}

button strong {
  font-size: 0.98rem;
  line-height: 1.35;
}

.meta > span {
  color: var(--tapin-muted);
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.55;
}

button.on {
  background: var(--tapin-ink);
  color: #fff;
  border-color: var(--tapin-ink);
  box-shadow: 0 16px 32px rgba(7, 9, 13, 0.18);
  transform: none;
}

button.on::before {
  background: var(--tapin-primary);
}

button.on .idx {
  background: var(--tapin-primary);
  border-color: var(--tapin-primary);
  color: #07090d;
}

button.on .meta > span {
  color: #c9d2de;
}

.stage {
  min-height: 320px;
  display: grid;
  align-items: stretch;
}

.stage > * {
  min-height: 320px;
}

@media (max-width: 960px) {
  .split {
    grid-template-columns: 1fr;
  }

  h2 {
    max-width: none;
  }

  .tabs {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: none;
  }

  .meta > span {
    display: none;
  }

  .stage {
    order: -1;
  }
}

@media (max-width: 520px) {
  .tabs {
    grid-template-columns: 1fr;
  }

  h2 .rest {
    white-space: normal;
  }
}
</style>
