<template>
  <span class="sr" aria-hidden="true" />
</template>

<script setup lang="ts">
const reduced = useReducedMotion()
let x = 0
let y = 0
let raf = 0

function paint() {
  raf = 0
  const nodes = document.querySelectorAll<HTMLElement>('.mesh')
  for (const el of nodes) {
    const box = el.getBoundingClientRect()
    if (box.width < 2 || box.height < 2) continue
    const mx = x - box.left
    const my = y - box.top
    const inside = mx >= -40 && my >= -40 && mx <= box.width + 40 && my <= box.height + 40
    el.style.setProperty('--mx', `${mx}px`)
    el.style.setProperty('--my', `${my}px`)
    el.style.setProperty('--ox', `${((mx / box.width) - 0.5) * -22}px`)
    el.style.setProperty('--oy', `${((my / box.height) - 0.5) * -22}px`)
    el.style.setProperty('--spot', inside ? '1' : '0')
  }
}

function onMove(e: PointerEvent) {
  x = e.clientX
  y = e.clientY
  if (!raf) raf = requestAnimationFrame(paint)
}

onMounted(() => {
  if (reduced.value) return
  window.addEventListener('pointermove', onMove, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('pointermove', onMove)
  if (raf) cancelAnimationFrame(raf)
})
watch(reduced, (off) => {
  if (off) {
    window.removeEventListener('pointermove', onMove)
    document.querySelectorAll<HTMLElement>('.mesh').forEach((el) => {
      el.style.setProperty('--spot', '0')
      el.style.setProperty('--ox', '0px')
      el.style.setProperty('--oy', '0px')
    })
  }
  else {
    window.addEventListener('pointermove', onMove, { passive: true })
  }
})
</script>

<style scoped>
.sr {
  display: none;
}
</style>
