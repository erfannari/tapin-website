<template>
  <div
    class="rail"
    :class="{ on }"
    aria-hidden="true"
  >
    <i />
  </div>
</template>

<script setup lang="ts">
const on = ref(false)
const route = useRoute()
const reduced = useReducedMotion()
let hide: ReturnType<typeof setTimeout> | undefined

function play() {
  if (reduced.value) return
  on.value = false
  requestAnimationFrame(() => {
    on.value = true
  })
  if (hide) clearTimeout(hide)
  hide = setTimeout(() => {
    on.value = false
  }, 620)
}

watch(() => route.path, (to, from) => {
  if (!from || localeAgnosticPath(to) === localeAgnosticPath(from)) return
  play()
})

onUnmounted(() => {
  if (hide) clearTimeout(hide)
})
</script>

<style scoped>
.rail {
  position: fixed;
  inset-inline: 0;
  top: 0;
  z-index: var(--z-intro);
  height: 3px;
  pointer-events: none;
  overflow: hidden;
  opacity: 0;
}

.rail.on {
  opacity: 1;
}

i {
  display: block;
  width: 38%;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, transparent, var(--tapin-primary), #ffc4a8);
  transform: translate3d(-120%, 0, 0);
}

html[dir='rtl'] i {
  background: linear-gradient(270deg, transparent, var(--tapin-primary), #ffc4a8);
  transform: translate3d(120%, 0, 0);
}

.rail.on i {
  animation: sweep 580ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

html[dir='rtl'] .rail.on i {
  animation-name: sweep-rtl;
}

@keyframes sweep {
  from {
    transform: translate3d(-120%, 0, 0);
  }

  to {
    transform: translate3d(280%, 0, 0);
  }
}

@keyframes sweep-rtl {
  from {
    transform: translate3d(120%, 0, 0);
  }

  to {
    transform: translate3d(-280%, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .rail {
    display: none;
  }
}
</style>
