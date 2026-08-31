<template>
  <canvas ref="el" class="ribbon" aria-hidden="true" />
</template>

<script setup lang="ts">
const props = defineProps<{
  progress: number
  steps: number
}>()

const el = ref<HTMLCanvasElement | null>(null)
const reduced = useReducedMotion()

const VERT = `
attribute vec3 aPos;
attribute float aKind;
uniform float uTime;
uniform float uProgress;
uniform vec2 uRes;
varying float vKind;
varying float vGlow;
void main() {
  float wave = sin(aPos.x * 3.4 + uTime * 1.6) * 0.08;
  float z = aPos.z + wave;
  float persp = 1.65 / (1.85 + z);
  vec2 p = vec2(aPos.x, aPos.y * persp);
  p.x *= uRes.y / max(uRes.x, 1.0) * (uRes.x / uRes.y);
  vKind = aKind;
  float along = (aPos.x + 1.0) * 0.5;
  vGlow = smoothstep(0.12, 0.0, abs(along - uProgress));
  gl_PointSize = mix(2.0, 14.0, aKind) * persp * (uRes.y / 220.0);
  gl_Position = vec4(p, 0.0, 1.0);
}
`

const FRAG = `
precision mediump float;
varying float vKind;
varying float vGlow;
void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  vec3 rail = mix(vec3(1.0, 0.33, 0.09), vec3(0.24, 0.90, 0.69), vKind);
  vec3 packet = vec3(1.0, 0.85, 0.4);
  vec3 col = mix(rail, packet, step(0.85, vKind));
  float a = pow(1.0 - d * 2.0, 1.4) * (0.35 + vGlow * 0.9);
  if (vKind > 0.85) a = pow(1.0 - d * 2.0, 1.1);
  gl_FragColor = vec4(col, a);
}
`

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  return sh
}

onMounted(() => {
  const canvas = el.value
  if (!canvas) return
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false })
  if (!gl || reduced.value) return

  const prog = gl.createProgram()!
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  gl.useProgram(prog)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE)

  const rail = 180
  const dust = 90
  const count = rail + dust + 1
  const data = new Float32Array(count * 4)
  for (let i = 0; i < rail; i++) {
    const x = (i / (rail - 1)) * 2 - 1
    data[i * 4] = x
    data[i * 4 + 1] = Math.sin(x * 2.2) * 0.18
    data[i * 4 + 2] = Math.cos(x * 1.6) * 0.25
    data[i * 4 + 3] = i / rail
  }
  for (let i = 0; i < dust; i++) {
    const o = rail + i
    data[o * 4] = (Math.random() - 0.5) * 2
    data[o * 4 + 1] = (Math.random() - 0.5) * 0.7
    data[o * 4 + 2] = (Math.random() - 0.5) * 0.8
    data[o * 4 + 3] = 0.35 + Math.random() * 0.3
  }
  const packet = count - 1
  data[packet * 4 + 3] = 1

  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW)
  const aPos = gl.getAttribLocation(prog, 'aPos')
  const aKind = gl.getAttribLocation(prog, 'aKind')
  gl.enableVertexAttribArray(aPos)
  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 16, 0)
  gl.enableVertexAttribArray(aKind)
  gl.vertexAttribPointer(aKind, 1, gl.FLOAT, false, 16, 12)

  const uTime = gl.getUniformLocation(prog, 'uTime')
  const uProgress = gl.getUniformLocation(prog, 'uProgress')
  const uRes = gl.getUniformLocation(prog, 'uRes')
  let raf = 0
  const start = performance.now()
  let shown = 0

  const resize = () => {
    const parent = canvas.parentElement
    if (!parent) return
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    const w = parent.clientWidth
    const h = parent.clientHeight
    canvas.width = Math.max(1, Math.floor(w * dpr))
    canvas.height = Math.max(1, Math.floor(h * dpr))
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(uRes, canvas.width, canvas.height)
  }

  const draw = (now: number) => {
    const target = props.steps > 1 ? props.progress / (props.steps - 1) : 0
    shown += (target - shown) * 0.06
    const x = shown * 2 - 1
    data[packet * 4] = x
    data[packet * 4 + 1] = Math.sin(x * 2.2) * 0.18
    data[packet * 4 + 2] = Math.cos(x * 1.6) * 0.25
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, data)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(uTime, (now - start) / 1000)
    gl.uniform1f(uProgress, shown)
    gl.drawArrays(gl.POINTS, 0, count)
    raf = requestAnimationFrame(draw)
  }

  const ro = new ResizeObserver(resize)
  ro.observe(canvas.parentElement || canvas)
  resize()
  raf = requestAnimationFrame(draw)

  onUnmounted(() => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  })
})
</script>

<style scoped>
.ribbon {
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
