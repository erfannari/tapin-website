<template>
  <form class="form" @submit.prevent="submit">
    <div v-if="status === 'success'" class="ok" role="status">
      {{ t('form.ok') }}
    </div>
    <template v-else>
      <label>
        {{ t('form.name') }}
        <input v-model="name" required maxlength="80" name="name" autocomplete="name">
      </label>
      <label>
        {{ t('form.mobile') }}
        <input v-model="mobile" required maxlength="15" name="mobile" inputmode="tel" autocomplete="tel">
      </label>
      <label>
        {{ t('form.volume') }}
        <select v-model="volume" required>
          <option disabled value="">{{ t('form.select') }}</option>
          <option v-for="v in shipmentVolumes" :key="v.en" :value="v.en">{{ text(v) }}</option>
        </select>
      </label>
      <label>
        {{ t('form.source') }}
        <select v-model="source" required>
          <option disabled value="">{{ t('form.select') }}</option>
          <option v-for="v in referralSources" :key="v.en" :value="v.en">{{ text(v) }}</option>
        </select>
      </label>
      <label>
        {{ t('form.email') }}
        <input v-model="email" type="email" name="email" autocomplete="email">
      </label>
      <label>
        {{ t('form.note') }}
        <textarea v-model="note" maxlength="500" rows="4" />
      </label>
      <p v-if="status === 'error'" class="err" role="alert">{{ error }}</p>
      <CommonAppButton type="submit">{{ t('form.send') }}</CommonAppButton>
    </template>
  </form>
</template>

<script setup lang="ts">
import { referralSources, shipmentVolumes } from '~/data/contact'

const { t, text } = useCopy()
const name = ref('')
const mobile = ref('')
const volume = ref('')
const source = ref('')
const email = ref('')
const note = ref('')
const status = ref<'idle' | 'success' | 'error'>('idle')
const error = ref('')

function submit() {
  const digits = mobile.value.replace(/\D/g, '').replace(/^98/, '0')
  if (!/^09\d{9}$/.test(digits) && !/^۰۹[۰-۹]{9}$/.test(mobile.value)) {
    status.value = 'error'
    error.value = t('form.mobileErr')
    return
  }
  status.value = 'success'
}
</script>

<style scoped>
.form {
  display: grid;
  gap: 14px;
  background: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--tapin-radius-lg);
  padding: var(--space-5);
}

label {
  display: grid;
  gap: 6px;
  font-weight: 700;
  font-size: 0.9rem;
}

input,
select,
textarea {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: var(--tapin-radius-sm);
  padding: 10px 12px;
  background: var(--color-surface);
}

.ok {
  background: rgba(30, 201, 138, 0.12);
  color: var(--color-success);
  padding: 16px;
  border-radius: var(--tapin-radius-md);
}

.err {
  color: var(--color-error);
  margin: 0;
}
</style>
