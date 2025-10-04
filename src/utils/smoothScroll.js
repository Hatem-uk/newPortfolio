import Lenis from 'lenis'

let lenis = null

export const setupSmoothScroll = async () => {
  if (typeof window === 'undefined') return

  try {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Smooth scroll to top on page load
    lenis.scrollTo(0, { immediate: true })

    return lenis
  } catch (error) {
    console.warn('Smooth scroll setup failed:', error)
    return null
  }
}

export const scrollTo = (target, options = {}) => {
  if (lenis) {
    lenis.scrollTo(target, options)
  }
}

export const stop = () => {
  if (lenis) {
    lenis.stop()
  }
}

export const start = () => {
  if (lenis) {
    lenis.start()
  }
}

export const destroy = () => {
  if (lenis) {
    lenis.destroy()
    lenis = null
  }
}

export default lenis
