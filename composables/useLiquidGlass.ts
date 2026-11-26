/**
 * Turns on the refracting lens where the browser can apply an SVG filter to a backdrop
 * (Chromium), and moves the specular sheen of each glass surface with the pointer.
 */
export function useLiquidGlass() {
  onMounted(() => {
    const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands ?? []
    const chromium = brands.some((b) => /Chromium|Google Chrome|Microsoft Edge/.test(b.brand))
    const desktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    // the lens is costly to paint: desktop only, once the page has settled.
    // phones keep the lighter frosted glass.
    if (chromium && desktop) {
      const on = () => document.documentElement.classList.add('lg-refract')
      'requestIdleCallback' in window ? requestIdleCallback(on, { timeout: 2000 }) : setTimeout(on, 800)
    }

    if (!desktop) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const el = (e.target as HTMLElement).closest<HTMLElement>('.glass')
        if (!el) return
        const r = el.getBoundingClientRect()
        el.style.setProperty('--gx', `${e.clientX - r.left}px`)
        el.style.setProperty('--gy', `${e.clientY - r.top}px`)
      })
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    onUnmounted(() => document.removeEventListener('pointermove', onMove))
  })
}
