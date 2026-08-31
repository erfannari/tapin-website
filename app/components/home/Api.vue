<template>
  <CommonAppSection>
    <div class="scene">
      <div class="copy">
        <h2 class="t-h2">{{ t('api.title') }}</h2>
        <div class="actions">
          <CommonAppButton :href="docsUrl">{{ t('api.cta') }}</CommonAppButton>
          <CommonAppButton variant="outline" to="/developers">{{ t('api.page') }}</CommonAppButton>
        </div>
      </div>
      <div class="term" dir="ltr">
        <div class="panes">
          <article :class="{ on: pane === 'req' }" @click="hold('req')">
            <header>
              <span>{{ t('api.req') }}</span>
              <code>application/json</code>
            </header>
            <pre v-html="paint(apiSamples.quoteRequest)" />
          </article>
          <article :class="{ on: pane === 'res' }" @click="hold('res')">
            <header>
              <span>{{ t('api.res') }}</span>
              <code class="ok">200 · success</code>
            </header>
            <pre v-html="paint(apiSamples.quoteResponse)" />
          </article>
        </div>
      </div>
    </div>
  </CommonAppSection>
</template>

<script setup lang="ts">
import { apiSamples } from '~/data/api'
import { docsUrl } from '~/data/navigation'

const { t } = useI18n()
const reduced = useReducedMotion()
const pane = ref<'req' | 'res'>('req')
let timer: ReturnType<typeof setInterval> | undefined

function paint(src: string) {
  const safe = src
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
  return safe
    .replace(/("(?:\\.|[^"\\])*")(\s*:)/g, '<span class="k">$1</span>$2')
    .replace(/:\s*("(?:\\.|[^"\\])*")/g, ': <span class="s">$1</span>')
    .replace(/:\s*(-?\d+(?:\.\d+)?)/g, ': <span class="n">$1</span>')
}

function hold(next: 'req' | 'res') {
  pane.value = next
  play()
}

function play() {
  stop()
  if (reduced.value) return
  timer = setInterval(() => {
    pane.value = pane.value === 'req' ? 'res' : 'req'
  }, 3200)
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
  grid-template-columns: minmax(240px, 0.72fr) minmax(0, 1.28fr);
  gap: var(--space-7);
  align-items: center;
}

.copy {
  display: grid;
  gap: var(--space-5);
  align-content: start;
}

h2 {
  margin: 0;
  max-width: 12ch;
  font-size: clamp(1.7rem, 3.6vw, 2.65rem);
  font-weight: 900;
  line-height: 1.3;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.term {
  background: var(--tapin-ink);
  border: 1px solid var(--tapin-border-dark);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 24px 48px rgba(7, 9, 13, 0.12);
}

.panes {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

article {
  min-width: 0;
  opacity: 0.55;
  cursor: pointer;
  transition: opacity 320ms var(--tapin-ease), background 320ms var(--tapin-ease);
}

article + article {
  border-inline-start: 1px solid var(--tapin-border-dark);
}

article.on {
  opacity: 1;
  background: #10141c;
}

header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  background: #12151d;
  color: var(--tapin-muted-dark);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.02em;
}

code {
  font-weight: 700;
  color: #8b96a8;
}

code.ok {
  color: var(--tapin-route);
}

pre {
  margin: 0;
  padding: 16px 14px 18px;
  color: #d7e2ee;
  font-size: 0.78rem;
  line-height: 1.65;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

pre :deep(.k) {
  color: #ff8a54;
}

pre :deep(.s) {
  color: #f4f1ea;
}

pre :deep(.n) {
  color: var(--tapin-route);
}

@media (max-width: 960px) {
  .scene {
    grid-template-columns: 1fr;
  }

  h2 {
    max-width: none;
  }

  .panes {
    grid-template-columns: 1fr;
  }

  article + article {
    border-inline-start: 0;
    border-top: 1px solid var(--tapin-border-dark);
  }

  article {
    opacity: 1;
  }
}
</style>
