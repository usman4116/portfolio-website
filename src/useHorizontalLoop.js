import { useEffect, useRef, useState } from 'react'

export function scrollWithKeys(event) {
  const viewport = event.currentTarget
  const step = Math.max(60, viewport.clientWidth * .57)
  switch (event.key) {
    case 'ArrowLeft':
    case 'ArrowRight':
      event.preventDefault()
      viewport.scrollLeft += event.key === 'ArrowLeft' ? -step : step
      break
    case 'Home':
    case 'End':
      event.preventDefault()
      viewport.scrollLeft = event.key === 'Home' ? 0 : viewport.firstElementChild.offsetWidth - viewport.clientWidth
      break
  }
}

export default function useHorizontalLoop(speed) {
  const frame = useRef(null)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (paused || reduced || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const viewport = frame.current
    const container = viewport.parentElement
    let previous = null
    let distance = viewport.scrollLeft
    let trackedScroll = distance
    let resumeAfter = 0
    let frameId = 0

    function defer() {
      resumeAfter = performance.now() + 1800
    }

    function tick(now) {
      const elapsed = previous === null ? 0 : Math.min(now - previous, 40)
      previous = now
      if (!document.hidden && !container.matches(':hover, :focus-within') && now > resumeAfter) {
        if (viewport.scrollLeft !== trackedScroll) distance = viewport.scrollLeft
        const span = viewport.firstElementChild.offsetWidth
        if (span > 0) {
          distance = (distance + elapsed * speed) % span
          viewport.scrollLeft = distance
          trackedScroll = viewport.scrollLeft
        }
      }
      frameId = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frameId)
      previous = null
      if (entry.isIntersecting) frameId = requestAnimationFrame(tick)
    })
    observer.observe(viewport)
    viewport.addEventListener('pointerdown', defer, { passive: true })
    viewport.addEventListener('pointerup', defer, { passive: true })
    viewport.addEventListener('wheel', defer, { passive: true })
    return () => {
      cancelAnimationFrame(frameId)
      observer.disconnect()
      viewport.removeEventListener('pointerdown', defer)
      viewport.removeEventListener('pointerup', defer)
      viewport.removeEventListener('wheel', defer)
    }
  }, [paused, reduced, speed])

  return { frame, paused, reduced, toggle: () => setPaused(value => !value) }
}
