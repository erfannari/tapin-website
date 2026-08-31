<template>
  <CommonAppSection tone="dark">
    <div class="scene">
      <div class="copy">
        <h2 class="t-h2">{{ t('integrations.title') }}</h2>
        <p class="desc">{{ hotItem ? text(hotItem.description) : '' }}</p>
        <div class="cta">
          <CommonAppButton variant="ghost" size="lg" to="/integrations" icon="arrow">{{ t('integrations.all') }}</CommonAppButton>
        </div>
      </div>
      <ul class="board" @mouseleave="play">
        <li
          v-for="item in integrations"
          :key="item.id"
        >
          <button
            type="button"
            class="chip"
            :class="{ on: hot === item.id }"
            @mouseenter="hold(item.id)"
            @focus="hold(item.id)"
            @click="hold(item.id)"
          >
            <strong>{{ item.name }}</strong>
            <span>{{ text(item.category) }}</span>
          </button>
        </li>
      </ul>
    </div>
  </CommonAppSection>
</template>

<script setup lang="ts">
import { integrations } from '~/data/integrations'

const { t, text } = useCopy()
const reduced = useReducedMotion()
const hot = ref(integrations[0]?.id ?? 'woocommerce')
const hotItem = computed(() => integrations.find(i => i.id === hot.value))
let timer: ReturnType<typeof setInterval> | undefined

function hold(id: string) {
  hot.value = id
  play()
}

function play() {
  stop()
  if (reduced.value) return
  timer = setInterval(() => {
    const i = integrations.findIndex(item => item.id === hot.value)
    const next = integrations[(i + 1) % integrations.length]
    if (next) hot.value = next.id
  }, 2800)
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
.scene {
  display: grid;
  grid-template-columns: minmax(220px, 0.52fr) minmax(0, 1.48fr);
  gap: var(--space-6);
  align-items: start;
}

.copy {
  display: grid;
  gap: var(--space-5);
  align-content: start;
  justify-items: start;
}

h2 {
  margin: 0;
  max-width: 16ch;
  font-size: clamp(1.7rem, 3.6vw, 2.65rem);
  font-weight: 900;
  line-height: 1.3;
}

.desc {
  margin: 0;
  min-height: 4.4em;
  color: var(--tapin-muted-dark);
  font-size: 1.02rem;
  line-height: 1.85;
  max-width: 36ch;
}

.cta :deep(.btn) {
  width: auto;
  max-width: 100%;
  background: #171d28;
  border-color: #4a5568;
  color: var(--tapin-text-on-dark);
  padding-inline: 20px;
}

.cta :deep(.btn:hover) {
  background: #1e2633;
  border-color: var(--tapin-primary);
}

.board {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 12px;
  align-items: stretch;
}

.board li {
  min-width: 0;
  min-height: 0;
}

.chip {
  width: 100%;
  height: 100%;
  min-height: 108px;
  display: grid;
  align-content: space-between;
  gap: 8px;
  text-align: start;
  background: var(--tapin-ink-elevated);
  color: var(--tapin-text-on-dark);
  border: 1px solid var(--tapin-border-dark);
  border-radius: 12px;
  padding: 14px 16px;
  cursor: pointer;
  transition: border-color 280ms var(--tapin-ease), color 280ms var(--tapin-ease), background 280ms var(--tapin-ease);
}

.chip strong {
  font-size: 0.92rem;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.chip span {
  color: var(--tapin-muted-dark);
  font-size: 0.78rem;
  font-weight: 700;
}

.chip.on {
  border-color: var(--tapin-primary);
  background: #1b1410;
}

.chip.on strong {
  color: var(--tapin-primary);
}

.chip.on span {
  color: var(--tapin-primary-light);
}

@media (min-width: 1100px) {
  .board {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

@media (max-width: 960px) {
  .scene {
    grid-template-columns: 1fr;
  }

  h2 {
    max-width: none;
  }

  .chip {
    min-height: 92px;
  }
}
</style>
