<template>
  <div class="track">
    <div class="head">
      <strong>{{ t('mock.parcel') }} #TP-92831</strong>
      <span>{{ t('mock.post') }} · {{ t('mock.route') }}</span>
    </div>
    <div class="body">
      <ol>
        <li
          v-for="(s, i) in steps"
          :key="s"
          :class="{ done: i < current, on: i === current }"
          @click="emit('select', i)"
        >
          <i />
          <span>{{ s }}</span>
        </li>
      </ol>
      <aside>
        <p class="status">{{ t('mock.inTransit') }}</p>
        <dl>
          <div>
            <dt>{{ t('shipping.origin') }}</dt>
            <dd>{{ text({ fa: 'تهران', en: 'Tehran' }) }}</dd>
          </div>
          <div>
            <dt>{{ t('shipping.dest') }}</dt>
            <dd>{{ text({ fa: 'اصفهان', en: 'Isfahan' }) }}</dd>
          </div>
        </dl>
        <p class="note">{{ t('mock.recipient') }}</p>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ current?: number }>(), { current: 3 })
const emit = defineEmits<{ select: [index: number] }>()

const { t, text } = useCopy()
const steps = computed(() => [
  t('mock.t6'),
  t('mock.t1'),
  t('mock.t2'),
  t('mock.t3'),
  t('mock.t4'),
  t('mock.t5'),
])
</script>

<style scoped>
.track {
  background: var(--tapin-surface-elevated);
  border: 1px solid var(--tapin-border);
  border-radius: var(--tapin-radius-lg);
  padding: 22px;
  height: 100%;
  box-shadow: 0 18px 40px rgba(12, 16, 22, 0.06);
}

.head {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--tapin-border);
}

.head span {
  color: var(--tapin-muted);
  font-size: 0.85rem;
}

.body {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(160px, 0.85fr);
  gap: 22px;
  align-items: stretch;
}

aside {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  background: var(--tapin-surface);
  border: 1px solid var(--tapin-border);
  border-radius: var(--tapin-radius-md);
}

.status {
  margin: 0;
  display: inline-flex;
  align-self: start;
  padding: 6px 10px;
  border-radius: 999px;
  background: #ffe8de;
  color: var(--tapin-primary);
  font-size: 0.78rem;
  font-weight: 800;
}

dl {
  margin: 0;
  display: grid;
  gap: 12px;
}

dt {
  color: var(--tapin-muted);
  font-size: 0.75rem;
  font-weight: 700;
}

dd {
  margin: 4px 0 0;
  font-size: 1rem;
  font-weight: 800;
}

.note {
  margin: auto 0 0;
  color: var(--tapin-muted);
  font-size: 0.82rem;
  line-height: 1.6;
}

ol {
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
}

ol::before {
  content: '';
  position: absolute;
  inset-inline-start: 5px;
  top: 16px;
  bottom: 16px;
  width: 2px;
  background: var(--tapin-border);
}

li {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  color: var(--tapin-muted);
  cursor: pointer;
  transition: color 320ms var(--tapin-ease);
}

i {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid var(--tapin-border);
  display: block;
  flex: none;
  background: var(--tapin-surface-elevated);
  z-index: 1;
  transition: background 320ms var(--tapin-ease), border-color 320ms var(--tapin-ease), box-shadow 320ms var(--tapin-ease);
}

.done {
  color: var(--tapin-text);
}

.done i {
  background: var(--tapin-route);
  border-color: var(--tapin-route);
}

.on {
  color: var(--tapin-primary);
  font-weight: 800;
}

.on i {
  background: var(--tapin-primary);
  border-color: var(--tapin-primary);
  box-shadow: 0 0 0 5px rgba(255, 84, 22, 0.16);
}

@media (max-width: 640px) {
  .body {
    grid-template-columns: 1fr;
  }
}
</style>
