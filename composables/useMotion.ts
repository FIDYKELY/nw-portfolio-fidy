/**
 * Mouvement au scroll pour toute la page : défilement doux, titres qui montent ligne par ligne,
 * fondus, images qui se dévoilent, bandeau, compteurs, méthode en défilement horizontal.
 *
 * Tout est visible par défaut (rendu serveur, sans JS, mouvement réduit). Les bibliothèques
 * se chargent après le premier affichage (première interaction ou temps mort du navigateur).
 */
export function useMotion() {
  let cleanup: (() => void) | undefined

  onMounted(async () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const events = ['pointermove', 'pointerdown', 'wheel', 'touchstart', 'keydown', 'scroll'] as const
    await new Promise<void>((resolve) => {
      let done = false
      const go = () => {
        if (done) return
        done = true
        events.forEach((ev) => window.removeEventListener(ev, go))
        resolve()
      }
      events.forEach((ev) => window.addEventListener(ev, go, { passive: true, once: true }))
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
      if (idle) idle(go, { timeout: 2200 })
      else setTimeout(go, 1500)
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
    const mm = gsap.matchMedia()

    // ---------- défilement doux ----------
    const lenis = new Lenis({ duration: 1.15, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')!
      const target = id === '#top' ? 0 : document.querySelector<HTMLElement>(id)
      if (target === null) return
      e.preventDefault()
      lenis.scrollTo(target as HTMLElement | number, { duration: 1.6, offset: id === '#methode' ? 0 : -8 })
      history.replaceState(null, '', id)
      if (target instanceof HTMLElement) target.focus({ preventScroll: true })
    }
    document.addEventListener('click', onClick)

    // la boîte de dialogue et le menu mobile défilent seuls
    const freeze = new MutationObserver(() => {
      const locked = document.querySelector('dialog[open]') || document.documentElement.style.overflow === 'hidden'
      locked ? lenis.stop() : lenis.start()
    })
    freeze.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] })
    document.querySelectorAll('dialog').forEach((d) => freeze.observe(d, { attributes: true, attributeFilter: ['open'] }))

    ctx.add(() => {
      // ---------- hero : le texte s'éloigne, le panneau reste un peu plus ----------
      gsap.to('.hero__text', {
        yPercent: -18,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero__run', {
        yPercent: -8,
        scale: 0.94,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })

      // ---------- titres : les lignes sortent d'un masque ----------
      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: () => {
            const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line-inner' })
            gsap.from(split.lines, { yPercent: 115, rotate: 2, duration: 1.2, ease: 'expo.out', stagger: 0.1 })
          },
        })
      })

      // ---------- fondu et montée, groupés pour que les voisins s'enchaînent ----------
      gsap.set('[data-reveal]', { opacity: 0, y: 36 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 92%',
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
      })

      // ---------- images : volet du bas, puis l'image se pose ----------
      gsap.utils.toArray<HTMLElement>('[data-clip]').forEach((el) => {
        const img = el.querySelector('img')
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
        tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1.4, ease: 'expo.inOut' })
        if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 2, ease: 'expo.out', clearProps: 'transform' }, 0.15)
      })

      // ---------- compteurs ----------
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const to = Number(el.dataset.count)
        const obj = { v: 0 }
        el.textContent = '0'
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: () =>
            gsap.to(obj, { v: to, duration: 2, ease: 'expo.out', onUpdate: () => (el.textContent = String(Math.round(obj.v))) }),
        })
      })

      // ---------- bandeau : suit le scroll dans les deux sens ----------
      gsap.utils.toArray<HTMLElement>('[data-band]').forEach((row) => {
        const dir = Number(row.dataset.band)
        gsap.fromTo(
          row,
          { xPercent: dir < 0 ? 0 : -22 },
          {
            xPercent: dir < 0 ? -22 : 0,
            ease: 'none',
            scrollTrigger: { trigger: row.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          },
        )
      })

      // ---------- parallaxe lente ----------
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.parallax) * 100,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })

      // ---------- le nom du pied de page monte lettre par lettre, la dernière s'allume ----------
      const chars = gsap.utils.toArray<HTMLElement>('[data-foot-ch]')
      if (chars.length) {
        gsap.from(chars, {
          yPercent: 60,
          opacity: 0,
          ease: 'expo.out',
          stagger: 0.04,
          duration: 1.4,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: chars[0].parentElement, start: 'top 95%', once: true },
        })
      }

      // ---------- la ligne du parcours se dessine en lisant ----------
      const spine = document.querySelector<HTMLElement>('[data-spine]')
      if (spine) {
        gsap.fromTo(
          spine,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: spine.parentElement, start: 'top 70%', end: 'bottom 70%', scrub: 0.5 } },
        )
      }
    })

    // ---------- méthode : défilement horizontal épinglé (grand écran seulement) ----------
    mm.add('(min-width: 901px)', () => {
      const section = document.querySelector<HTMLElement>('[data-pipe]')
      const sticky = section?.querySelector<HTMLElement>('.pipe__sticky')
      const track = section?.querySelector<HTMLElement>('[data-pipe-track]')
      if (!section || !sticky || !track) return
      const fill = section.querySelector<HTMLElement>('[data-pipe-fill]')
      const stops = gsap.utils.toArray<HTMLElement>('[data-pipe-stop]', section)
      const steps = gsap.utils.toArray<HTMLElement>('[data-pipe-step]', section)
      const dist = () => track.scrollWidth + parseFloat(getComputedStyle(track).paddingLeft) - document.documentElement.clientWidth

      const mark = (p: number) => {
        const idx = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999))
        stops.forEach((s, i) => s.classList.toggle('is-on', i <= idx))
        steps.forEach((s, i) => s.classList.toggle('is-on', i === idx))
      }
      mark(0)

      gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: sticky,
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (fill) fill.style.transform = `scaleX(${self.progress})`
            mark(self.progress)
          },
        },
      })
    })

    // ---------- boutons magnétiques ----------
    const magnets: Array<() => void> = []
    if (finePointer) {
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          xTo((e.clientX - r.left - r.width / 2) * 0.28)
          yTo((e.clientY - r.top - r.height / 2) * 0.4)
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

    document.fonts?.ready.then(() => ScrollTrigger.refresh())

    cleanup = () => {
      document.removeEventListener('click', onClick)
      freeze.disconnect()
      magnets.forEach((fn) => fn())
      gsap.ticker.remove(raf)
      lenis.destroy()
      mm.revert()
      ctx.revert()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  })

  onUnmounted(() => cleanup?.())
}
