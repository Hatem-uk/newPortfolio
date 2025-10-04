// Performance optimization utilities

export const debounce = (func, wait, immediate = false) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      timeout = null
      if (!immediate) func(...args)
    }
    const callNow = immediate && !timeout
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
    if (callNow) func(...args)
  }
}

export const throttle = (func, limit) => {
  let inThrottle
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

export const lazyLoadImage = (img, src) => {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const image = entry.target
        image.src = src
        image.classList.remove('lazy')
        imageObserver.unobserve(image)
      }
    })
  })

  imageObserver.observe(img)
}

export const preloadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

export const preloadImages = (srcs) => {
  return Promise.all(srcs.map(src => preloadImage(src)))
}

export const optimizeImages = (images) => {
  return images.map(img => ({
    ...img,
    src: img.src.replace(/\.(jpg|jpeg|png)$/i, '_optimized.$1'),
    loading: 'lazy',
    decoding: 'async'
  }))
}

export const createImagePlaceholder = (width, height, color = '#f0f0f0') => {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = color
  ctx.fillRect(0, 0, width, height)
  return canvas.toDataURL()
}

export const measurePerformance = (name, fn) => {
  const start = performance.now()
  const result = fn()
  const end = performance.now()
  console.log(`${name} took ${end - start} milliseconds`)
  return result
}

export const getDeviceInfo = () => {
  const ua = navigator.userAgent
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)
  const isTablet = /iPad|Android/i.test(ua) && !isMobile
  const isDesktop = !isMobile && !isTablet
  
  return {
    isMobile,
    isTablet,
    isDesktop,
    userAgent: ua
  }
}

export const getConnectionInfo = () => {
  if ('connection' in navigator) {
    const connection = navigator.connection
    return {
      effectiveType: connection.effectiveType,
      downlink: connection.downlink,
      rtt: connection.rtt,
      saveData: connection.saveData
    }
  }
  return null
}

export const shouldReduceMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export const shouldUseHighContrast = () => {
  return window.matchMedia('(prefers-contrast: high)').matches
}

export const getColorScheme = () => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const createResourceHint = (href, as, type = 'preload') => {
  const link = document.createElement('link')
  link.rel = type
  link.href = href
  if (as) link.as = as
  if (type === 'preload' && as === 'font') {
    link.crossOrigin = 'anonymous'
  }
  document.head.appendChild(link)
  return link
}

export const preloadCriticalResources = () => {
  // Preload critical fonts
  createResourceHint('/fonts/inter.woff2', 'font', 'preload')
  createResourceHint('/fonts/poppins.woff2', 'font', 'preload')
  
  // Preload critical images
  createResourceHint('/images/hero-bg.jpg', 'image', 'preload')
}

export const optimizeForPerformance = () => {
  // Disable animations for users who prefer reduced motion
  if (shouldReduceMotion()) {
    document.documentElement.style.setProperty('--animation-duration', '0s')
    document.documentElement.style.setProperty('--transition-duration', '0s')
  }

  // Add performance hints
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => console.log('SW registered'))
      .catch(error => console.log('SW registration failed'))
  }

  // Preload critical resources
  preloadCriticalResources()
}

export const createPerformanceObserver = (callback) => {
  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver(callback)
    observer.observe({ entryTypes: ['navigation', 'paint', 'largest-contentful-paint'] })
    return observer
  }
  return null
}

export const measureWebVitals = () => {
  const observer = createPerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
      if (entry.entryType === 'largest-contentful-paint') {
        console.log('LCP:', entry.startTime)
      }
      if (entry.entryType === 'first-input') {
        console.log('FID:', entry.processingStart - entry.startTime)
      }
      if (entry.entryType === 'layout-shift') {
        if (!entry.hadRecentInput) {
          console.log('CLS:', entry.value)
        }
      }
    })
  })

  return observer
}

export const optimizeScrollPerformance = () => {
  let ticking = false
  
  const updateScrollPosition = () => {
    // Scroll-related updates here
    ticking = false
  }
  
  const requestScrollUpdate = () => {
    if (!ticking) {
      requestAnimationFrame(updateScrollPosition)
      ticking = true
    }
  }
  
  window.addEventListener('scroll', requestScrollUpdate, { passive: true })
  
  return () => {
    window.removeEventListener('scroll', requestScrollUpdate)
  }
}
