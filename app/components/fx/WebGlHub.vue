<template>
  <div
    ref="root"
    class="hub"
    :class="{ grab: dragging }"
    role="img"
    :aria-label="t('hero.lead')"
  >
    <canvas ref="el" aria-hidden="true" />
    <button
      v-for="node in labels"
      :key="node.id"
      type="button"
      class="tag"
      :class="{ on: hot === node.id, core: node.core }"
      :style="{ left: node.x + 'px', top: node.y + 'px', zIndex: node.zIndex }"
      :aria-label="node.label"
      @mouseenter="hot = node.id"
      @focus="hot = node.id"
      @mouseleave="hot = ''"
      @blur="hot = ''"
    >
      <span v-if="hot === node.id && details[node.id]" class="cap">{{ text(details[node.id]) }}</span>
      <img :src="node.icon" alt="" width="36" height="36">
    </button>
  </div>
</template>

<script setup lang="ts">
const { t, text } = useCopy()
const el = ref<HTMLCanvasElement | null>(null)
const root = ref<HTMLElement | null>(null)
const reduced = useReducedMotion()
const hot = ref('')
const dragging = ref(false)
const labels = ref<{ id: string; label: string; x: number; y: number; core: boolean; icon: string; zIndex: number }[]>([])

const details: Record<string, { fa: string; en: string }> = {
  store: { fa: 'ثبت سفارش از فروشگاه', en: 'Orders enter from the store' },
  woo: { fa: 'افزونه ووکامرس', en: 'WooCommerce plugin' },
  erp: { fa: 'اتصال ERP و انبار', en: 'ERP and warehouse' },
  tapin: { fa: 'تاپین همه مسیرها را یک‌جا نگه می‌دارد', en: 'Tapin holds every route in one place' },
  post: { fa: 'شرکت ملی پست', en: 'Iran Post' },
  tipax: { fa: 'تیپاکس اکسپرس', en: 'Tipax Express' },
  alopeyk: { fa: 'الوپیک — پیک درون‌شهری', en: 'AloPeyk — intra-city courier' },
  customer: { fa: 'رهگیری تا تحویل', en: 'Track through delivery' }
}

const nodes3d = computed(() => {
  const ring = [
    { id: 'store', label: text({ fa: 'فروشگاه', en: 'Store' }), icon: '/logos/store.svg' },
    { id: 'woo', label: 'Woo', icon: '/logos/woo.svg' },
    { id: 'erp', label: 'ERP', icon: '/logos/erp.svg' },
    { id: 'customer', label: text({ fa: 'مشتری', en: 'Customer' }), icon: '/logos/customer.svg' },
    { id: 'post', label: text({ fa: 'پست', en: 'Post' }), icon: '/logos/color-logo/post.svg' },
    { id: 'tipax', label: text({ fa: 'تیپاکس', en: 'Tipax' }), icon: '/logos/color-logo/tipax.svg' },
    { id: 'alopeyk', label: text({ fa: 'الوپیک', en: 'AloPeyk' }), icon: '/logos/color-logo/alopeyk.svg' }
  ]
  const shuffled = [...ring].sort((a, b) => jitter(a.id) - jitter(b.id))
  const n = shuffled.length
  const slice = (Math.PI * 2) / n
  return [
    { id: 'tapin', label: text({ fa: 'تاپین', en: 'TAPIN' }), icon: '/favicon.ico', core: true, r: 0, inc: 0, lan: 0, speed: 0, a: 0 },
    ...shuffled.map((item, i) => {
      const j = jitter(item.id + 'x')
      return {
        ...item,
        core: false,
        r: 0.56 + i * 0.1,
        inc: 0,
        lan: 0,
        speed: 0.2,
        a: i * slice + (j - 0.5) * slice * 0.85
      }
    })
  ]
})

function jitter(id: string) {
  let h = 2166136261
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619)
  return (h >>> 0) / 4294967296
}

function orbitXYZ(angle: number, r: number, _inc = 0, _lan = 0) {
  return {
    x: Math.cos(angle) * r,
    y: Math.sin(angle) * r,
    z: 0
  }
}

function place(n: (typeof nodes3d.value)[number], t: number) {
  if (n.core) return { x: 0, y: 0, z: 0 }
  return orbitXYZ(n.a + t * n.speed, n.r, n.inc, n.lan)
}

const ROT = `
vec3 spin(vec3 p, vec2 r) {
  float cy = cos(r.x);
  float sy = sin(r.x);
  float cx = cos(r.y);
  float sx = sin(r.y);
  float zr = p.x * sy + p.z * cy;
  float xr = p.x * cy - p.z * sy;
  float yr = p.y * cx - zr * sx;
  zr = p.y * sx + zr * cx;
  return vec3(xr, yr, zr);
}
vec4 toClip(vec3 e, vec2 res) {
  float persp = 2.18 / (2.55 + e.z);
  vec2 ndc = vec2(e.x, e.y) * persp * 0.94;
  ndc.x *= res.y / max(res.x, 1.0);
  ndc.y += 0.1;
  return vec4(ndc, e.z * 0.04, 1.0);
}
`

const PVERT = `
attribute vec3 aPos;
attribute float aKind;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uRot;
varying float vKind;
varying float vA;
varying float vPulse;
${ROT}
void main() {
  vec3 e = spin(aPos, uRot);
  vKind = aKind;
  vA = smoothstep(2.2, -0.9, e.z);
  vPulse = 0.55 + 0.45 * sin(uTime * 3.2 + aPos.x * 4.0);
  float size = mix(2.4, 26.0, aKind);
  if (aKind > 0.92) size = 38.0 + vPulse * 10.0;
  else if (aKind > 0.62) size = 7.5 + vPulse * 3.0;
  gl_PointSize = size * (2.18 / (2.55 + e.z)) * 0.94 * (uRes.y / 420.0);
  gl_Position = toClip(e, uRes);
}
`

const PFRAG = `
precision mediump float;
varying float vKind;
varying float vA;
varying float vPulse;
void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  vec3 orange = vec3(1.0, 0.33, 0.09);
  vec3 mint = vec3(0.24, 0.90, 0.69);
  vec3 gold = vec3(1.0, 0.72, 0.38);
  vec3 cyan = vec3(0.38, 0.78, 1.0);
  vec3 violet = vec3(0.72, 0.48, 1.0);
  float h = fract(vKind * 11.0 + vPulse * 0.15);
  vec3 col = mix(orange, gold, smoothstep(0.0, 0.22, h));
  col = mix(col, mint, smoothstep(0.22, 0.48, h));
  col = mix(col, cyan, smoothstep(0.48, 0.72, h));
  col = mix(col, violet, smoothstep(0.72, 1.0, h));
  if (vKind > 0.9) col = mix(orange, gold, vPulse);
  else if (vKind > 0.62) col = mix(gold, orange, vPulse);
  float glow = pow(max(0.0, 1.0 - d * 2.0), mix(1.8, 1.05, vKind));
  float core = smoothstep(0.22, 0.0, d) * step(0.85, vKind);
  gl_FragColor = vec4(col, (glow * 0.85 + core) * vA);
}
`

const LVERT = `
attribute vec3 aPos;
attribute float aKind;
uniform vec2 uRes;
uniform vec2 uRot;
varying float vKind;
varying float vA;
${ROT}
void main() {
  vec3 e = spin(aPos, uRot);
  vKind = aKind;
  vA = smoothstep(2.4, -1.2, e.z);
  gl_Position = toClip(e, uRes);
}
`

const LFRAG = `
precision mediump float;
varying float vKind;
varying float vA;
void main() {
  vec3 col = vec3(1.0, 0.52, 0.16);
  gl_FragColor = vec4(col, vA * 0.78);
}
`

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  return sh
}

function link(gl: WebGLRenderingContext, vs: string, fs: string) {
  const prog = gl.createProgram()!
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, vs))
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, fs))
  gl.linkProgram(prog)
  return prog
}

function project(x: number, y: number, z: number, rotY: number, rotX: number, w: number, h: number) {
  const cy = Math.cos(rotY)
  const sy = Math.sin(rotY)
  const cx = Math.cos(rotX)
  const sx = Math.sin(rotX)
  let zr = x * sy + z * cy
  const xr = x * cy - z * sy
  const yr = y * cx - zr * sx
  zr = y * sx + zr * cx
  const persp = 2.18 / (2.55 + zr)
  const ndcX = xr * persp * 0.94 * (h / Math.max(w, 1))
  const ndcY = yr * persp * 0.94 + 0.1
  return {
    x: (ndcX * 0.5 + 0.5) * w,
    y: (-ndcY * 0.5 + 0.5) * h,
    z: zr
  }
}

onMounted(() => {
  const canvas = el.value
  const wrap = root.value
  if (!canvas || !wrap) return

  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false })
  if (!gl) {
    labels.value = nodes3d.value.map((n, i) => ({
      id: n.id,
      label: n.label,
      core: n.core,
      icon: n.icon,
      x: 80 + (i % 4) * 110,
      y: 80 + Math.floor(i / 4) * 80,
      zIndex: 1
    }))
    return
  }

  const pProg = link(gl, PVERT, PFRAG)
  const lProg = link(gl, LVERT, LFRAG)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE)

  const DUST = 220
  const CORE = 1
  const PACKETS = 7
  const pointN = DUST + CORE + PACKETS
  const points = new Float32Array(pointN * 4)

  for (let i = 0; i < DUST; i++) {
    points[i * 4] = (Math.random() * 2 - 1) * 1.55
    points[i * 4 + 1] = (Math.random() * 2 - 1) * 1.55
    points[i * 4 + 2] = (Math.random() * 2 - 1) * 0.7
    points[i * 4 + 3] = Math.random() * 0.55
  }
  const coreI = DUST
  points[coreI * 4 + 3] = 1

  const pBuf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, pBuf)
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.DYNAMIC_DRAW)

  const SEG = 128
  const HALF = 0.0026
  const satellites = nodes3d.value.filter(n => !n.core)
  const vertsPer = SEG * 6
  const lineN = satellites.length * vertsPer
  const lines = new Float32Array(lineN * 4)
  satellites.forEach((sat, s) => {
    const tone = 0.4 + s * 0.04
    for (let i = 0; i < SEG; i++) {
      const a0 = (i / SEG) * Math.PI * 2
      const a1 = ((i + 1) / SEG) * Math.PI * 2
      const inner0 = orbitXYZ(a0, sat.r - HALF, sat.inc, sat.lan)
      const outer0 = orbitXYZ(a0, sat.r + HALF, sat.inc, sat.lan)
      const inner1 = orbitXYZ(a1, sat.r - HALF, sat.inc, sat.lan)
      const outer1 = orbitXYZ(a1, sat.r + HALF, sat.inc, sat.lan)
      const tri = [inner0, outer0, inner1, inner1, outer0, outer1]
      tri.forEach((p, k) => {
        const o = (s * vertsPer + i * 6 + k) * 4
        lines[o] = p.x
        lines[o + 1] = p.y
        lines[o + 2] = p.z
        lines[o + 3] = tone
      })
    }
  })
  const lBuf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, lBuf)
  gl.bufferData(gl.ARRAY_BUFFER, lines, gl.STATIC_DRAW)

  const bindPoints = () => {
    gl.useProgram(pProg)
    gl.bindBuffer(gl.ARRAY_BUFFER, pBuf)
    const aPos = gl.getAttribLocation(pProg, 'aPos')
    const aKind = gl.getAttribLocation(pProg, 'aKind')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 16, 0)
    gl.enableVertexAttribArray(aKind)
    gl.vertexAttribPointer(aKind, 1, gl.FLOAT, false, 16, 12)
  }
  const bindLines = () => {
    gl.useProgram(lProg)
    gl.bindBuffer(gl.ARRAY_BUFFER, lBuf)
    const aPos = gl.getAttribLocation(lProg, 'aPos')
    const aKind = gl.getAttribLocation(lProg, 'aKind')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 16, 0)
    gl.enableVertexAttribArray(aKind)
    gl.vertexAttribPointer(aKind, 1, gl.FLOAT, false, 16, 12)
  }

  const pTime = gl.getUniformLocation(pProg, 'uTime')
  const pRes = gl.getUniformLocation(pProg, 'uRes')
  const pRot = gl.getUniformLocation(pProg, 'uRot')
  const lRes = gl.getUniformLocation(lProg, 'uRes')
  const lRot = gl.getUniformLocation(lProg, 'uRot')

  const rot = { y: 0.22, x: 0.7 }
  let last = { x: 0, y: 0 }
  let raf = 0
  const start = performance.now()

  const onDown = (e: PointerEvent) => {
    dragging.value = true
    last = { x: e.clientX, y: e.clientY }
    wrap.setPointerCapture(e.pointerId)
  }
  const onMove = (e: PointerEvent) => {
    if (!dragging.value) return
    rot.y += (e.clientX - last.x) * 0.008
    rot.x = Math.max(0.52, Math.min(0.88, rot.x + (e.clientY - last.y) * 0.004))
    last = { x: e.clientX, y: e.clientY }
  }
  const onUp = () => {
    dragging.value = false
  }

  wrap.addEventListener('pointerdown', onDown)
  wrap.addEventListener('pointermove', onMove)
  wrap.addEventListener('pointerup', onUp)
  wrap.addEventListener('pointercancel', onUp)

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    const w = wrap.clientWidth
    const h = wrap.clientHeight
    canvas.width = Math.max(1, Math.floor(w * dpr))
    canvas.height = Math.max(1, Math.floor(h * dpr))
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    gl.viewport(0, 0, canvas.width, canvas.height)
  }

  const draw = (now: number) => {
    const t = (now - start) / 1000
    const clock = reduced.value ? 0 : t
    const nodes = nodes3d.value
    const sats = nodes.filter(n => !n.core)
    const world = nodes.map(n => place(n, clock))

    labels.value = nodes.map((n, i) => {
      const p = project(world[i]!.x, world[i]!.y, world[i]!.z, rot.y, rot.x, wrap.clientWidth, wrap.clientHeight)
      return {
        id: n.id,
        label: n.label,
        core: n.core,
        icon: n.icon,
        x: p.x,
        y: p.y,
        zIndex: n.core ? 20 : 8 + Math.round((1.6 - p.z) * 5)
      }
    })

    const pkt0 = (coreI + 1) * 4
    for (let i = 0; i < PACKETS; i++) {
      const sat = sats[i % sats.length]!
      const u = (clock * sat.speed * 1.15 + sat.a + i * 0.9) % (Math.PI * 2)
      const p = orbitXYZ(u, sat.r, sat.inc, sat.lan)
      const o = pkt0 + i * 4
      points[o] = p.x
      points[o + 1] = p.y
      points[o + 2] = p.z
      points[o + 3] = 0.8
    }

    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)

    bindLines()
    gl.uniform2f(lRes, canvas.width, canvas.height)
    gl.uniform2f(lRot, rot.y, rot.x)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE)
    gl.drawArrays(gl.TRIANGLES, 0, lineN)

    bindPoints()
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE)
    gl.uniform1f(pTime, t)
    gl.uniform2f(pRes, canvas.width, canvas.height)
    gl.uniform2f(pRot, rot.y, rot.x)
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, points)
    gl.drawArrays(gl.POINTS, 0, pointN)

    raf = requestAnimationFrame(draw)
  }

  const ro = new ResizeObserver(resize)
  ro.observe(wrap)
  resize()
  raf = requestAnimationFrame(draw)

  onUnmounted(() => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    wrap.removeEventListener('pointerdown', onDown)
    wrap.removeEventListener('pointermove', onMove)
    wrap.removeEventListener('pointerup', onUp)
    wrap.removeEventListener('pointercancel', onUp)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  })
})
</script>

<style scoped>
.hub {
  position: relative;
  min-height: 0;
  height: 100%;
  cursor: grab;
  user-select: none;
  touch-action: none;
  overflow: visible;
}

.hub.grab {
  cursor: grabbing;
}

canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.tag {
  position: absolute;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 48px;
  height: 48px;
  padding: 6px;
  transform: translate(-50%, -50%);
  border: 1px solid rgba(62, 230, 176, 0.22);
  background: rgba(12, 18, 28, 0.82);
  backdrop-filter: blur(10px);
  color: #f4f1ea;
  border-radius: 50%;
  cursor: grab;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28);
}

.tag img {
  width: 32px;
  height: 32px;
  flex: none;
  border-radius: 8px;
  object-fit: contain;
  background: transparent;
}

.tag.on {
  border-color: var(--tapin-primary);
  box-shadow: 0 0 0 1px var(--tapin-primary), 0 12px 32px rgba(255, 84, 22, 0.28);
}

.tag.core {
  width: 56px;
  height: 56px;
  padding: 6px;
  border-radius: 50%;
  background: rgba(12, 18, 28, 0.55);
  border-color: rgba(255, 84, 22, 0.35);
  box-shadow: 0 0 40px rgba(255, 84, 22, 0.4);
}

.tag.core img {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: transparent;
  mix-blend-mode: normal;
}

.cap {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  margin: 0;
  padding: 4px 10px;
  border-radius: 8px;
  background: rgba(7, 9, 13, 0.88);
  color: var(--tapin-primary);
  font-weight: 700;
  font-size: 0.88rem;
  white-space: nowrap;
  pointer-events: none;
}

@media (max-width: 720px) {
  .hub {
    min-height: clamp(340px, 82vw, 460px);
  }

  .tag {
    width: 38px;
    height: 38px;
    padding: 5px;
  }

  .tag.core {
    width: 44px;
    height: 44px;
    padding: 6px;
  }

  .tag.core img {
    width: 28px;
    height: 28px;
  }

  .tag img {
    width: 22px;
    height: 22px;
  }

  .cap {
    display: none;
  }
}
</style>
