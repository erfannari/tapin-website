import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export default defineNuxtPlugin(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t)),
    smoothWheel: true,
    autoRaf: true
  })

  const router = useRouter()
  router.afterEach((to, from) => {
    if (localeAgnosticPath(to.path) !== localeAgnosticPath(from.path)) {
      lenis.scrollTo(0, { immediate: true })
      return
    }
    if (to.hash) {
      lenis.scrollTo(to.hash, { offset: -80 })
    }
  })
})
