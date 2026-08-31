<template>
  <CommonAppSection>
    <div class="scene">
      <div class="panel">
        <h2 class="t-h2">{{ t('tracking.title') }}</h2>
        <ProductMockTracking :current="step" @select="hold" />
      </div>
      <div class="map" aria-hidden="true">
        <div class="plot">
          <svg viewBox="0 0 420 260" class="canvas">
            <defs>
              <linearGradient id="tapinRouteGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#3ee6b0" stop-opacity="0.2" />
                <stop offset="100%" stop-color="#3ee6b0" stop-opacity="1" />
              </linearGradient>
            </defs>
            <path ref="outEl" class="measure" :d="outboundD" />
            <path ref="routeEl" class="measure" :d="routeD" />
            <path class="ghost" :d="routeD" />
            <path
              class="line"
              :d="routeD"
              pathLength="1"
              stroke="url(#tapinRouteGlow)"
              :stroke-dasharray="`${traveled} 1`"
            />
            <g v-for="(stop, i) in stops" :key="i">
              <circle
                :cx="stop.x"
                :cy="stop.y"
                r="8"
                class="node"
                :class="{ done: i < step, on: i === step }"
              />
            </g>
            <circle :cx="pkt.x" :cy="pkt.y" r="9" class="pkt" />
          </svg>
          <button
            v-for="(stop, i) in stops"
            :key="`${stop.t}-${i}`"
            type="button"
            class="pin"
            :class="{ on: i === step, done: i < step }"
            :style="{ left: `${(stop.x / 420) * 100}%`, top: `${(stop.y / 260) * 100}%` }"
            @click="hold(i)"
          >
            <span class="title">{{ stop.t }}</span>
          </button>
        </div>
        <p class="cities">{{ text({ fa: 'تهران ← اصفهان', en: 'Tehran → Isfahan' }) }}</p>
      </div>
    </div>
  </CommonAppSection>
</template>

<script setup lang="ts">
const outboundD =
  'M228 236 C 120 244, 52 226, 36 198 C 90 198, 110 58, 168 58 S 250 198, 312 92 S 380 36, 392 52'
const routeD = `${outboundD} C 405 110, 370 228, 228 236`

const { t, text } = useCopy()
const reduced = useReducedMotion()
const routeEl = ref<SVGPathElement | null>(null)
const outEl = ref<SVGPathElement | null>(null)
const step = ref(0)
const traveled = ref(0)
const outboundEnd = ref(0.72)
const pkt = ref({ x: 228, y: 236 })
const stops = ref<{ t: string; x: number; y: number }[]>([])
let timer: ReturnType<typeof setInterval> | undefined
let raf = 0

const titles = computed(() => [
  t('mock.t6'),
  t('mock.t1'),
  t('mock.t2'),
  t('mock.t3'),
  t('mock.t4'),
  t('mock.t5'),
])
const last = computed(() => Math.max(titles.value.length - 1, 1))

function pointAt(tNorm: number) {
  const path = routeEl.value
  if (!path) return { x: 228, y: 236 }
  const len = path.getTotalLength()
  const p = path.getPointAtLength(len * Math.min(1, Math.max(0, tNorm)))
  return { x: p.x, y: p.y }
}

function measureOutbound() {
  const full = routeEl.value
  const out = outEl.value
  if (!full || !out) return outboundEnd.value
  const fullLen = full.getTotalLength()
  const outLen = out.getTotalLength()
  if (!fullLen) return outboundEnd.value
  outboundEnd.value = outLen / fullLen
  return outboundEnd.value
}

function tForStep(i: number) {
  return (i / last.value) * outboundEnd.value
}

function layout() {
  measureOutbound()
  stops.value = titles.value.map((title, i) => {
    const p = pointAt(tForStep(i))
    return { t: title, x: p.x, y: p.y }
  })
  const here = tForStep(step.value)
  traveled.value = here
  pkt.value = pointAt(here)
}

function go(next: number) {
  const fromI = step.value
  const wrapping = next < fromI
  step.value = next
  const from = tForStep(fromI)
  const to = wrapping ? 1 : tForStep(next)
  if (reduced.value) {
    traveled.value = tForStep(next)
    pkt.value = pointAt(traveled.value)
    return
  }
  const start = performance.now()
  const tick = (now: number) => {
    const k = Math.min(1, (now - start) / 780)
    const e = 1 - (1 - k) ** 3
    const tNorm = from + (to - from) * e
    traveled.value = wrapping && k >= 1 ? 0 : tNorm
    pkt.value = pointAt(traveled.value)
    if (k < 1) raf = requestAnimationFrame(tick)
  }
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(tick)
}

function hold(i: number) {
  go(i)
  play()
}

function play() {
  stop()
  if (reduced.value) return
  timer = setInterval(() => {
    go((step.value + 1) % titles.value.length)
  }, 2600)
}

function stop() {
  if (timer) clearInterval(timer)
  timer = undefined
}

onMounted(async () => {
  await nextTick()
  layout()
  play()
})
onUnmounted(() => {
  stop()
  cancelAnimationFrame(raf)
})
watch(titles, async () => {
  await nextTick()
  layout()
})
watch(reduced, (off) => {
  if (off) stop()
  else play()
})
</script>

<style scoped>
.scene {
  display: grid;
  grid-template-columns: minmax(280px, 0.92fr) minmax(0, 1.15fr);
  gap: var(--space-7);
  align-items: stretch;
}

.panel {
  display: grid;
  gap: var(--space-5);
  align-content: start;
}

h2 {
  margin: 0;
  max-width: 14ch;
  font-size: clamp(1.7rem, 3.6vw, 2.65rem);
  font-weight: 900;
  line-height: 1.3;
}

.map {
  position: relative;
  background:
    radial-gradient(ellipse at 22% 70%, rgba(62, 230, 176, 0.16), transparent 42%),
    radial-gradient(ellipse at 80% 20%, rgba(255, 84, 22, 0.12), transparent 40%),
    linear-gradient(180deg, #10141c, var(--tapin-ink));
  color: var(--tapin-text-on-dark);
  border-radius: 22px;
  padding: 40px 20px 40px;
  overflow: hidden;
  min-height: 320px;
  isolation: isolate;
}

.map::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse at center, #000 40%, transparent 80%);
  pointer-events: none;
}

.plot {
  position: relative;
}

.canvas {
  position: relative;
  width: 100%;
  height: auto;
  display: block;
  z-index: 1;
}

.measure {
  fill: none;
  stroke: none;
  pointer-events: none;
}

.ghost {
  fill: none;
  stroke: #2a3344;
  stroke-width: 2.4;
  stroke-dasharray: 5 9;
  stroke-linecap: round;
}

.line {
  fill: none;
  stroke-width: 3;
  stroke-linecap: round;
}

.node {
  fill: #121826;
  stroke: #3a4558;
  stroke-width: 2;
}

.node.done {
  fill: var(--tapin-route);
  stroke: var(--tapin-route);
}

.node.on {
  fill: var(--tapin-primary);
  stroke: #ffc4a8;
}

.pkt {
  fill: var(--tapin-primary);
  stroke: #ffc4a8;
  stroke-width: 3;
}

.pin {
  position: absolute;
  z-index: 2;
  width: 18px;
  height: 18px;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  transform: translate(-50%, -50%);
  cursor: pointer;
}

.title {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 12px);
  transform: translateX(-50%);
  white-space: nowrap;
  max-width: 12rem;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(16, 20, 28, 0.82);
  color: #8b96a8;
  font: 700 11px/1.2 var(--font-sans);
  border: 1px solid rgba(255, 255, 255, 0.08);
  pointer-events: none;
}

.pin.on .title {
  color: #fff;
  background: var(--tapin-primary);
  border-color: transparent;
}

.pin.done .title {
  color: #b7f5dd;
}

.cities {
  position: absolute;
  inset-inline-end: 16px;
  bottom: 12px;
  margin: 0;
  z-index: 2;
  color: var(--tapin-muted-dark);
  font-size: 0.85rem;
  font-weight: 700;
}

@media (max-width: 900px) {
  .scene {
    grid-template-columns: 1fr;
  }

  .map {
    order: -1;
    min-height: 240px;
  }

  h2 {
    max-width: none;
  }

  .title {
    font-size: 9px;
    max-width: 7.5rem;
    padding: 3px 6px;
  }
}

@media (max-width: 520px) {
  .title:not(.on) {
    display: none;
  }

  .pin.on .title {
    display: block;
  }
}
</style>
