import { useEffect } from 'react'

const sections = '.detail-copy > section, .project-next, .about-portrait, .stack-grid article, .resume-grid section, .contact-options, .contact-form, .research-overview > *'

export default function ScrollReveals() {
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches) return

    const pending = new Set()
    const running = new Map()
    const observed = new WeakSet()
    const observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(({ target }, index) => {
        observer.unobserve(target)
        pending.delete(target)
        if (preference.matches || target.matches(':focus-within')) return
        const effect = target.animate(
          [{ opacity: .75, translate: '0 9px' }, { opacity: 1, translate: '0 0' }],
          { duration: 340, delay: Math.min(index, 2) * 35, easing: 'cubic-bezier(.22,.77,.25,1)', fill: 'backwards' },
        )
        running.set(target, effect)
        effect.onfinish = () => running.delete(target)
      })
    }, { rootMargin: '0px 0px -3% 0px', threshold: .04 })

    function observeNewContent() {
      for (const target of pending) {
        if (!target.isConnected) {
          observer.unobserve(target)
          pending.delete(target)
        }
      }
      for (const target of document.querySelectorAll(sections)) {
        if (observed.has(target)) continue
        observed.add(target)
        if (target.getBoundingClientRect().top < innerHeight * .96) continue
        observer.observe(target)
        pending.add(target)
      }
    }

    observeNewContent()

    function cancelMotion() {
      if (preference.matches) {
        running.forEach(effect => effect.cancel())
        running.clear()
      }
    }

    function revealFocused(event) {
      for (const [target, effect] of running) {
        if (!target.contains(event.target)) continue
        effect.cancel()
        running.delete(target)
      }
    }

    document.addEventListener('focusin', revealFocused)
    preference.addEventListener('change', cancelMotion)
    return () => {
      observer.disconnect()
      running.forEach(effect => effect.cancel())
      document.removeEventListener('focusin', revealFocused)
      preference.removeEventListener('change', cancelMotion)
    }
  }, [])
  return null
}
