<template>
  <div
    ref="root"
    class="viz"
    role="img"
    :aria-label="t('hero.lead')"
    @pointermove="onMove"
    @pointerleave="reset"
  >
    <svg :viewBox="`0 0 ${w} ${h}`" class="canvas">
      <defs>
        <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff5416" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#ff5416" stop-opacity="0" />
        </radialGradient>
      </defs>
      <g :style="{ transform: `translate(${parX}px, ${parY}px)` }">
        <circle class="ring" :cx="cx" :cy="cy" r="118" />
        <circle class="ring faint" :cx="cx" :cy="cy" r="168" />
        <path
          v-for="line in lines"
          :key="line.id"
          :d="line.d"
          class="route"
          :class="{ hot: active === line.id || active === 'tapin' }"
        />
        <g v-if="!reduceMotion">
          <circle v-for="p in packets" :key="p.id" r="3.5" fill="#ff5416">
            <animateMotion :dur="p.dur" repeatCount="indefinite" :path="p.path" />
          </circle>
        </g>
        <circle :cx="cx" :cy="cy" r="52" fill="url(#hubGlow)" />
        <g
          v-for="node in nodes"
          :key="node.id"
          class="node"
          :class="{ hub: node.hub, hot: active === node.id }"
          tabindex="0"
          @mouseenter="active = node.id"
          @focus="active = node.id"
          @mouseleave="active = null"
          @blur="active = null"
        >
          <rect
            :x="node.x"
            :y="node.y"
            :width="node.w"
            :height="node.h"
            :rx="node.hub ? 22 : 8"
          />
          <text :x="node.x + node.w / 2" :y="node.y + (node.hub ? 28 : 22)">{{ node.label }}</text>
        </g>
      </g>
    </svg>
    <p v-if="caption" class="cap">{{ caption }}</p>
  </div>
</template>

<script setup lang="ts">
const { t, text } = useCopy()
const root = ref<HTMLElement | null>(null)
const active = ref<string | null>(null)
const parX = ref(0)
const parY = ref(0)
const reduceMotion = ref(false)
const angle = ref(0)
const w = 640
const h = 340
const cx = 320
const cy = 168

const items = [
  { id: 'store', w: 108 },
  { id: 'woo', w: 78 },
  { id: 'erp', w: 78 },
  { id: 'customer', w: 100 },
  { id: 'post', w: 86 },
  { id: 'tipax', w: 96 },
  { id: 'alopeyk', w: 100 }
] as const

const labels = computed(() => ({
  store: text({ fa: 'فروشگاه', en: 'Store' }),
  tapin: 'TAPIN',
  post: text({ fa: 'پست', en: 'Post' }),
  tipax: text({ fa: 'تیپاکس', en: 'Tipax' }),
  alopeyk: text({ fa: 'الوپیک', en: 'AloPeyk' }),
  woo: 'Woo',
  customer: text({ fa: 'مشتری', en: 'Customer' }),
  erp: 'ERP'
}))

const layout = computed(() => {
  const orbit = items.map((item, i) => {
    const a = angle.value + (i / items.length) * Math.PI * 2 - Math.PI / 2
    const r = 148
    const wBox = item.w
    return {
      id: item.id,
      x: cx + Math.cos(a) * r - wBox / 2,
      y: cy + Math.sin(a) * r * 0.72 - 16,
      w: wBox,
      h: 34,
      hub: false
    }
  })
  return [
    { id: 'tapin', x: cx - 52, y: cy - 22, w: 104, h: 44, hub: true },
    ...orbit
  ]
})

const nodes = computed(() =>
  layout.value.map(n => ({ ...n, label: labels.value[n.id as keyof typeof labels.value] }))
)

const lines = computed(() => {
  const hub = { x: cx, y: cy }
  return layout.value
    .filter(n => !n.hub)
    .map(n => ({
      id: n.id,
      d: `M${n.x + n.w / 2} ${n.y + 17} Q ${hub.x} ${(n.y + hub.y) / 2}, ${hub.x} ${hub.y}`
    }))
})

const packets = computed(() =>
  lines.value.map((line, i) => ({
    id: line.id,
    path: line.d,
    dur: `${3.6 + (i % 4) * 0.55}s`
  }))
)

const details: Record<string, { fa: string; en: string }> = {
  store: { fa: 'ثبت سفارش از فروشگاه', en: 'Orders enter from the store' },
  woo: { fa: 'افزونه ووکامرس', en: 'WooCommerce plugin' },
  erp: { fa: 'اتصال ERP و انبار', en: 'ERP and warehouse' },
  tapin: { fa: 'تاپین مرکز شبکه است', en: 'Tapin is the network hub' },
  post: { fa: 'تحویل به پست', en: 'Handoff to Iran Post' },
  tipax: { fa: 'تحویل به تیپاکس', en: 'Handoff to Tipax' },
  alopeyk: { fa: 'تحویل درون‌شهری', en: 'Intra-city delivery' },
  customer: { fa: 'رهگیری تا تحویل', en: 'Track through delivery' }
}

const caption = computed(() => (active.value ? text(details[active.value]) : ''))

function onMove(event: PointerEvent) {
  if (reduceMotion.value || !root.value) return
  const r = root.value.getBoundingClientRect()
  parX.value = ((event.clientX - r.left) / r.width - 0.5) * 12
  parY.value = ((event.clientY - r.top) / r.height - 0.5) * 8
}

function reset() {
  parX.value = 0
  parY.value = 0
  active.value = null
}

onMounted(() => {
  reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion.value) return
  let raf = 0
  const tick = () => {
    angle.value += 0.0022
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
  onUnmounted(() => cancelAnimationFrame(raf))
})
</script>

<style scoped>
.viz {
  position: relative;
  min-height: 300px;
  overflow: hidden;
}

.canvas {
  width: 100%;
  height: auto;
}

.ring {
  fill: none;
  stroke: rgba(255, 255, 255, 0.08);
  stroke-width: 1;
  stroke-dasharray: 3 10;
}

.ring.faint {
  opacity: 0.55;
}

.route {
  fill: none;
  stroke: rgba(62, 230, 176, 0.32);
  stroke-width: 1.3;
  stroke-dasharray: 3 7;
  transition: stroke var(--tapin-fast) var(--tapin-ease);
}

.route.hot {
  stroke: var(--tapin-primary);
  stroke-width: 2;
}

.node rect {
  fill: #121826;
  stroke: #2a3344;
  transition: fill var(--tapin-fast), stroke var(--tapin-fast);
}

.node.hot rect {
  stroke: var(--tapin-primary);
  fill: #1b2433;
}

.node.hub rect {
  fill: var(--tapin-primary);
  stroke: var(--tapin-primary);
}

.node text {
  fill: #f4f1ea;
  font-size: 12px;
  font-weight: 700;
  text-anchor: middle;
}

.node.hub text {
  fill: #07090d;
  font-size: 14px;
}

.cap {
  position: absolute;
  inset-inline: 16px;
  bottom: 4px;
  margin: 0;
  color: var(--tapin-primary);
  font-weight: 700;
  font-size: 0.85rem;
}

@media (max-width: 720px) {
  .viz {
    min-height: 240px;
  }
}
</style>
