import { useEffect } from 'react'

const selector = '.field-notes article, .role-list details, .practice-strip, .project-card'

export default function ReplayReveals() {
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const observed = new Set()
    const entered = new Map()
    const running = new Map()

    function cancel(target) {
      const effects = running.get(target)
      effects?.forEach(effect => effect.cancel())
      running.delete(target)
    }

    const observer = new IntersectionObserver(entries => {
      const arrivals = []
      for (const entry of entries) {
        const { target } = entry
        if (!entry.isIntersecting) {
          // Rearm only after leaving the viewport, including the top and bottom edges.
          entered.set(target, entry.boundingClientRect.top >= (entry.rootBounds?.bottom ?? innerHeight) ? 'below' : 'above')
          continue
        }
        if (entered.get(target) === 'inside') continue
        arrivals.push({ entry, from: entered.get(target) ?? 'below' })
        entered.set(target, 'inside')
      }

      let above = 0
      let below = 0
      arrivals.sort((a, b) => {
        if (a.from !== b.from) return a.from === 'below' ? -1 : 1
        const distance = a.entry.boundingClientRect.top - b.entry.boundingClientRect.top
        return (a.from === 'below' ? distance : -distance) || a.entry.boundingClientRect.left - b.entry.boundingClientRect.left
      })

      for (const { entry: { target }, from } of arrivals) {
        if (preference.matches || target.matches(':focus-within')) continue
        cancel(target)
        const card = target.matches('.project-card')
        const children = card ? [target.querySelector('.project-card-main')] : [...target.children]
        const order = from === 'below' ? below++ : above++
        const effects = children.map(child => child.animate([
          { opacity: card ? .38 : .32, transform: `translateY(${from === 'below' ? 22 : -22}px)` },
          { opacity: 1, transform: 'translateY(0)' },
        ], {
          duration: 460,
          delay: Math.min(order, 4) * 65,
          easing: 'cubic-bezier(.22,.77,.25,1)',
          fill: 'backwards',
        }))
        running.set(target, effects)
        Promise.allSettled(effects.map(effect => effect.finished)).then(() => {
          if (running.get(target) === effects) running.delete(target)
        })
      }
    })

    function observeReveals() {
      for (const target of observed) {
        if (target.isConnected) continue
        observer.unobserve(target)
        observed.delete(target)
        entered.delete(target)
        cancel(target)
      }
      for (const target of document.querySelectorAll(selector)) {
        if (observed.has(target)) continue
        observed.add(target)
        observer.observe(target)
      }
    }

    function onFocus(event) {
      for (const target of running.keys()) {
        if (target.contains(event.target)) cancel(target)
      }
    }

    function onPreference() {
      if (preference.matches) for (const target of running.keys()) cancel(target)
    }

    observeReveals()
    const gallery = document.querySelector('.project-grid')
    const filters = gallery && new MutationObserver(observeReveals)
    filters?.observe(gallery, { childList: true })
    document.addEventListener('focusin', onFocus)
    preference.addEventListener('change', onPreference)
    return () => {
      observer.disconnect()
      filters?.disconnect()
      for (const target of running.keys()) cancel(target)
      document.removeEventListener('focusin', onFocus)
      preference.removeEventListener('change', onPreference)
    }
  }, [])
  return null
}
