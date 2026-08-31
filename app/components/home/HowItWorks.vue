<template>
  <CommonAppSection tone="dark">
    <h2 class="t-h2 t-oneline">{{ t('story.title') }}</h2>
    <div class="timeline" :style="{ '--p': `${progress}%` }">
      <div class="rail" aria-hidden="true">
        <span class="fill" />
        <span class="pkt" />
      </div>
      <ol>
        <li
          v-for="(step, i) in processSteps"
          :key="step.id"
          :class="{ on: i === current, done: i < current }"
          @mouseenter="hold(i)"
          @focus="hold(i)"
          @click="hold(i)"
        >
          <span class="dot">{{ text(step.number) }}</span>
          <h3 class="t-h3">{{ text(step.title) }}</h3>
          <p>{{ text(step.description) }}</p>
        </li>
      </ol>
    </div>
  </CommonAppSection>
</template>

<script setup lang="ts">
import { processSteps } from '~/data/process'

const { t, text } = useCopy()
const current = ref(0)
const progress = ref(0)
const reduced = useReducedMotion()
let timer: ReturnType<typeof setInterval> | undefined
let raf = 0

function target() {
  return processSteps.length < 2 ? 0 : (current.value / (processSteps.length - 1)) * 100
}

function tick() {
  progress.value += (target() - progress.value) * 0.08
  raf = requestAnimationFrame(tick)
}

function play() {
  stop()
  if (reduced.value) return
  timer = setInterval(() => {
    current.value = (current.value + 1) % processSteps.length
  }, 2400)
}

function stop() {
  if (timer) clearInterval(timer)
  timer = undefined
}

function hold(i: number) {
  current.value = i
  play()
}

onMounted(() => {
  play()
  raf = requestAnimationFrame(tick)
})
onUnmounted(() => {
  stop()
  cancelAnimationFrame(raf)
})
watch(reduced, (off) => {
  if (off) {
    stop()
    progress.value = target()
  }
  else play()
})
</script>

<style scoped>
h2 {
  margin-bottom: var(--space-7);
}

.timeline {
  --dot: 28px;
  position: relative;
}

.rail {
  position: absolute;
  inset-inline: calc(100% / 12);
  top: calc(var(--dot) / 2 - 1.5px);
  height: 3px;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 99px;
  pointer-events: none;
}

.fill {
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  width: var(--p);
  border-radius: inherit;
  background: linear-gradient(to left, var(--tapin-primary), var(--tapin-route));
}

html[dir='ltr'] .fill {
  background: linear-gradient(to right, var(--tapin-primary), var(--tapin-route));
}

.pkt {
  position: absolute;
  top: 50%;
  inset-inline-start: var(--p);
  width: 14px;
  height: 14px;
  margin-top: -7px;
  margin-inline-start: -7px;
  background: var(--tapin-primary);
  transform: rotate(45deg);
  box-shadow: 0 0 0 6px rgba(255, 84, 22, 0.18);
  animation: pulse 1.2s var(--tapin-ease) infinite;
}

ol {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0;
}

li {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0 10px;
  opacity: 0.34;
  cursor: pointer;
  transition: opacity 400ms var(--tapin-ease);
}

li.on,
li.done {
  opacity: 1;
}

.dot {
  width: var(--dot);
  height: var(--dot);
  margin-bottom: 14px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.28);
  background: var(--tapin-ink);
  color: var(--tapin-muted-dark);
  font-size: 0.62rem;
  font-weight: 800;
  display: grid;
  place-items: center;
  z-index: 1;
  transition: background 400ms var(--tapin-ease), border-color 400ms var(--tapin-ease), transform 400ms var(--tapin-ease), color 400ms var(--tapin-ease);
}

li.done .dot,
li.on .dot {
  background: var(--tapin-primary);
  border-color: var(--tapin-primary);
  color: #07090d;
}

li.on .dot {
  transform: scale(1.12);
  box-shadow: 0 0 0 6px rgba(255, 84, 22, 0.16);
}

.t-h3 {
  font-size: 0.88rem;
  margin: 0 0 6px;
  line-height: 1.45;
}

li.on .t-h3 {
  color: #fff;
}

p {
  margin: 0;
  color: var(--tapin-muted-dark);
  font-size: 0.8rem;
}

@keyframes pulse {
  50% { box-shadow: 0 0 0 12px rgba(255, 84, 22, 0); }
}

@media (max-width: 1100px) {
  ol {
    display: flex;
    overflow-x: auto;
    padding-bottom: 8px;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
  }

  li {
    flex: 0 0 min(220px, 72vw);
    scroll-snap-align: start;
  }

  .rail,
  .pkt {
    display: none;
  }

  h2 {
    white-space: normal;
  }
}

@media (max-width: 800px) {
  li {
    flex-basis: min(260px, 78vw);
  }
}
</style>
