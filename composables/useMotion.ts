/**
 * Scroll-driven motion for the whole page: smooth scroll, heading line reveals,
 * image wipes, the laterite band and a few pointer micro-interactions.
 *
 * Everything is visible by default (server render, no JS, reduced motion).
 * The libraries load after hydration so they never block the first paint.
 */
export function useMotion() {
  let cleanup: (() => void) | undefined

  onMounted(async () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // the hero animates in pure CSS; scroll motion is only needed once the visitor moves,
    // so the libraries load on the first interaction and never compete with the first paint
    const events = ['pointermove', 'pointerdown', 'wheel', 'touchstart', 'keydown', 'scroll'] as const
    await new Promise<void>((resolve) => {
      const go = () => {
        events.forEach((ev) => window.removeEventListener(ev, go))
        resolve()
      }
      events.forEach((ev) => window.addEventListener(ev, go, { passive: true, once: true }))
    })

    const [{ gsap }, { ScrollTrigger }, { SplitText }, { default: Lenis }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/SplitText'),
      import('lenis'),
    ])
    gsap.registerPlugin(ScrollTrigger, SplitText)

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const ctx = gsap.context(() => {})

    // ---------- smooth scroll ----------
    const lenis = new Lenis({ duration: 1.1, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // in-page anchors glide instead of jumping
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')!
      const target = id === '#top' ? 0 : document.querySelector<HTMLElement>(id)
      if (target === null) return
      e.preventDefault()
      lenis.scrollTo(target as HTMLElement | number, { duration: 1.4 }) // scroll-padding-top already clears the nav
      history.replaceState(null, '', id)
      if (target instanceof HTMLElement) target.focus({ preventScroll: true })
    }
    document.addEventListener('click', onClick)

    // the case-study dialog must scroll on its own
    const dialogObserver = new MutationObserver(() => {
      const open = document.querySelector('dialog[open]')
      open ? lenis.stop() : lenis.start()
    })
    document.querySelectorAll('dialog').forEach((d) => dialogObserver.observe(d, { attributes: true, attributeFilter: ['open'] }))

    ctx.add(() => {
      // ---------- section titles: lines rise out of a mask ----------
      // each heading is split only when it reaches the screen, to keep the setup cheap
      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          once: true,
          onEnter: () => {
            const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line-inner' })
            gsap.from(split.lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.09 })
          },
        })
      })

      // ---------- the signature wire grows out of its node ----------
      gsap.utils.toArray<HTMLElement>('.node-label').forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
        tl.from(el.querySelector('.node-label__node'), { scale: 0, duration: 0.5, ease: 'back.out(2)' })
          .from(el.querySelector('.node-label__wire'), { scaleX: 0, duration: 0.6, ease: 'expo.out' }, '-=0.2')
          .from(el.querySelectorAll('.node-label__num, .node-label__text'), { opacity: 0, x: -8, duration: 0.5, stagger: 0.06 }, '-=0.35')
      })

      // ---------- generic fade and rise, batched so siblings stagger ----------
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, y: 32 },
            { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true },
          ),
      })
      gsap.set('[data-reveal]', { opacity: 0 })

      // ---------- images wipe in from the bottom, then settle ----------
      gsap.utils.toArray<HTMLElement>('[data-clip]').forEach((el) => {
        const img = el.querySelector('img')
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
        tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' })
        if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0.1)
      })

      // ---------- the laterite band slides with the scroll ----------
      gsap.utils.toArray<HTMLElement>('[data-band]').forEach((row) => {
        const dir = Number(row.dataset.band)
        gsap.fromTo(
          row,
          { xPercent: dir < 0 ? 0 : -25 },
          {
            xPercent: dir < 0 ? -25 : 0,
            ease: 'none',
            scrollTrigger: { trigger: row.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          },
        )
      })

      // ---------- slow parallax layers ----------
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.parallax)
        gsap.to(el, {
          yPercent: speed * 100,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top top', end: 'bottom top', scrub: true },
        })
      })

      // ---------- timeline spine draws as you read ----------
      const spine = document.querySelector<HTMLElement>('[data-spine]')
      if (spine) {
        gsap.fromTo(
          spine,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: spine.parentElement, start: 'top 70%', end: 'bottom 70%', scrub: 0.5 } },
        )
      }
    })

    // ---------- magnetic buttons ----------
    const magnets: Array<() => void> = []
    if (finePointer) {
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          xTo((e.clientX - r.left - r.width / 2) * 0.25)
          yTo((e.clientY - r.top - r.height / 2) * 0.35)
        }
        const leave = () => (xTo(0), yTo(0))
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        magnets.push(() => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
        })
      })
    }

    // fonts can shift line breaks: re-measure once they are in
    document.fonts?.ready.then(() => ScrollTrigger.refresh())

    cleanup = () => {
      document.removeEventListener('click', onClick)
      dialogObserver.disconnect()
      magnets.forEach((fn) => fn())
      gsap.ticker.remove(raf)
      lenis.destroy()
      ctx.revert()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  })

  onUnmounted(() => cleanup?.())
}
