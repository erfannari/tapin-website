<template>
  <CommonAppSection>
    <div class="scene">
      <div class="panel">
        <h2 class="t-h2">{{ t('tracking.title') }}</h2>
        <ProductMockTracking :current="step" @select="hold" />
      </div>
      <div class="map" aria-hidden="true">
        <div class="plot">
          <svg viewBox="0 0 440 270" class="canvas">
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
          </svg>
          <span
            class="pkt"
            :style="{ left: `${(pkt.x / 440) * 100}%`, top: `${(pkt.y / 270) * 100}%` }"
          >
            <CommonAppIcon :name="pktIcon" :size="16" />
          </span>
          <button
            v-for="(stop, i) in stops"
            :key="`${stop.t}-${i}`"
            type="button"
            class="pin"
            :class="{ on: i === step, done: i < step }"
            :style="{ left: `${(stop.x / 440) * 100}%`, top: `${(stop.y / 270) * 100}%` }"
            @click="hold(i)"
          >
            <span class="mark"></span>
            <span class="title">{{ stop.t }}</span>
          </button>
        </div>
        <p class="cities">{{ text({ fa: 'تهران ← اصفهان', en: 'Tehran → Isfahan' }) }}</p>
      </div>
    </div>
  </CommonAppSection>
</template>

<script setup lang="ts">
import type { IconName } from '~/components/common/AppIcon.vue'

const waypoints = [
  { x: 40, y: 198 },
  { x: 112, y: 152 },
  { x: 184, y: 88 },
  { x: 258, y: 64 },
  { x: 332, y: 118 },  { x: 404, y: 76 }
]

const stopPoint = (i: number) => waypoints[i] ?? waypoints[0]!

const outboundD = [
  `M ${waypoints[0]!.x} ${waypoints[0]!.y}`,
  'C 72 198, 88 168, 112 152',
  'C 142 132, 158 96, 184 88',
  'C 214 78, 232 60, 258 64',
  'C 290 70, 308 112, 332 118',
  'C 362 126, 382 84, 404 76'
].join(' ')

const routeD = `${outboundD} C 418 128, 390 232, 248 242 C 130 250, 52 236, 40 198`

const { t, text } = useCopy()
const reduced = useReducedMotion()
const routeEl = ref<SVGPathElement | null>(null)
const outEl = ref<SVGPathElement | null>(null)
const step = ref(0)
const traveled = ref(0)
const outboundEnd = ref(0.72)
const pkt = ref({ x: waypoints[0]!.x, y: waypoints[0]!.y })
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
const stepIcons: IconName[] = ['store', 'panel', 'truck', 'truck', 'truck', 'motor']
const pktIcon = ref<IconName>(stepIcons[0] ?? 'package')
const last = computed(() => Math.max(titles.value.length - 1, 1))

function pointAt(tNorm: number) {
  const path = routeEl.value
  const origin = waypoints[0]!
  if (!path) return { x: origin.x, y: origin.y }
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
  stops.value = titles.value.map((title, i) => ({
    t: title,
    x: waypoints[i]?.x ?? waypoints[0]!.x,
    y: waypoints[i]?.y ?? waypoints[0]!.y
  }))
  const here = tForStep(step.value)
  traveled.value = here
  pkt.value = { ...stopPoint(step.value) }
}

function go(next: number) {
  const fromI = step.value
  const wrapping = next < fromI
  step.value = next
  const from = tForStep(fromI)
  const to = wrapping ? 1 : tForStep(next)
  if (reduced.value) {
    traveled.value = tForStep(next)
    pkt.value = { ...stopPoint(next) }
    pktIcon.value = stepIcons[next] ?? 'package'
    return
  }
  const startP = stopPoint(fromI)
  const endP = stopPoint(next)
  const ifrom = pointAt(from)
  const ito = pointAt(to)
  const resFrom = { x: startP.x - ifrom.x, y: startP.y - ifrom.y }
  const resTo = { x: endP.x - ito.x, y: endP.y - ito.y }
  const start = performance.now()
  const tick = (now: number) => {
    const k = Math.min(1, (now - start) / 1600)
    const e = 1 - (1 - k) ** 3
    const tNorm = from + (to - from) * e
    traveled.value = wrapping && k >= 1 ? 0 : tNorm
    const curve = pointAt(traveled.value)
    pkt.value = {
      x: curve.x + resFrom.x + (resTo.x - resFrom.x) * e,
      y: curve.y + resFrom.y + (resTo.y - resFrom.y) * e
    }
    if (k >= 1) pktIcon.value = wrapping ? (stepIcons[0] ?? 'package') : (stepIcons[next] ?? 'package')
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
  }, 3600)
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
  min-height: 360px;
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

.pkt {
  position: absolute;
  z-index: 3;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--tapin-primary);
  border: 2px solid #ffc4a8;
  color: #07090d;
  box-shadow: 0 0 0 5px rgba(255, 196, 168, 0.16), 0 8px 18px rgba(0, 0, 0, 0.28);
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.pin {
  position: absolute;
  z-index: 2;
  width: 34px;
  height: 34px;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  transform: translate(-50%, -50%);
  cursor: pointer;
}

.mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  color: #c5d0dc;
  background: #121826;
  border: 2px solid #3a4558;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.28);
}

.pin.done .mark {
  color: #07111c;
  background: var(--tapin-route);
  border-color: var(--tapin-route);
}

.pin.on .mark {
  color: #07090d;
  background: var(--tapin-primary);
  border-color: #ffc4a8;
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
