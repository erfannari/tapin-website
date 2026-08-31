<template>
  <canvas ref="el" class="field" aria-hidden="true" />
</template>

<script setup lang="ts">
const el = ref<HTMLCanvasElement | null>(null)
const reduced = useReducedMotion()

const VERT = `
attribute vec3 aPos;
attribute float aSeed;
uniform float uTime;
uniform vec2 uRes;
varying float vA;
varying float vH;
void main() {
  float t = uTime * 0.22 + aSeed * 6.2831;
  float x = aPos.x + sin(t + aPos.y * 3.0) * 0.035;
  float y = aPos.y + cos(t * 0.85 + aPos.x * 2.4) * 0.028;
  vA = 0.42 + aSeed * 0.58;
  vH = aSeed;
  gl_PointSize = (2.0 + aSeed * 4.8) * (uRes.y / 900.0);
  gl_Position = vec4(x, y, 0.0, 1.0);
}
`

const FRAG = `
precision mediump float;
varying float vA;
varying float vH;
void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  vec3 orange = vec3(1.0, 0.33, 0.09);
  vec3 gold = vec3(1.0, 0.78, 0.32);
  vec3 mint = vec3(0.24, 0.90, 0.69);
  vec3 cyan = vec3(0.38, 0.78, 1.0);
  vec3 violet = vec3(0.72, 0.45, 1.0);
  vec3 col = mix(orange, gold, smoothstep(0.0, 0.22, vH));
  col = mix(col, mint, smoothstep(0.22, 0.45, vH));
  col = mix(col, cyan, smoothstep(0.45, 0.7, vH));
  col = mix(col, violet, smoothstep(0.7, 1.0, vH));
  float glow = pow(1.0 - d * 2.0, 1.45);
  gl_FragColor = vec4(col, glow * vA * 0.88);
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
  if (!canvas || reduced.value) return
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false })
  if (!gl) return

  const prog = gl.createProgram()!
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  gl.useProgram(prog)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE)

  const count = 2100
  const data = new Float32Array(count * 4)
  for (let i = 0; i < count; i++) {
    data[i * 4] = (Math.random() * 2 - 1) * 1.08
    data[i * 4 + 1] = (Math.random() * 2 - 1) * 1.08
    data[i * 4 + 2] = Math.random()
    data[i * 4 + 3] = Math.random()
  }
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
  const aPos = gl.getAttribLocation(prog, 'aPos')
  const aSeed = gl.getAttribLocation(prog, 'aSeed')
  gl.enableVertexAttribArray(aPos)
  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 16, 0)
  gl.enableVertexAttribArray(aSeed)
  gl.vertexAttribPointer(aSeed, 1, gl.FLOAT, false, 16, 12)

  const uTime = gl.getUniformLocation(prog, 'uTime')
  const uRes = gl.getUniformLocation(prog, 'uRes')
  let raf = 0
  let visible = true
  const start = performance.now()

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
    if (visible) {
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(uTime, (now - start) / 1000)
      gl.drawArrays(gl.POINTS, 0, count)
    }
    raf = requestAnimationFrame(draw)
  }

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
  }, { threshold: 0.05 })
  io.observe(canvas)
  const ro = new ResizeObserver(resize)
  ro.observe(canvas.parentElement || canvas)
  resize()
  raf = requestAnimationFrame(draw)

  onUnmounted(() => {
    cancelAnimationFrame(raf)
    io.disconnect()
    ro.disconnect()
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  })
})
</script>

<style scoped>
.field {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
</style>
