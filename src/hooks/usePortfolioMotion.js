import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function usePortfolioMotion() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const ctx = gsap.context(() => {
      gsap.set('.site-pill-nav', { y: -28, autoAlpha: 0 })
      gsap.set('.curtain-panel-left', { xPercent: 0 })
      gsap.set('.curtain-panel-right', { xPercent: 0 })
      gsap.set('.curtain-line', { scaleY: 0, autoAlpha: 0, transformOrigin: '50% 50%' })
      gsap.set('.hero-background-video', {
        scale: 1.18,
        yPercent: 2,
        filter: 'saturate(0.72) contrast(1.18) brightness(0.38)',
        transformOrigin: '50% 50%',
      })
      gsap.set('.hero-reveal', {
        yPercent: 126,
        clipPath: 'inset(0 0 100% 0)',
      })
      gsap.set('.hero-title-main .hero-reveal', {
        scaleX: 0.58,
        letterSpacing: '0.12em',
        transformOrigin: '50% 50%',
      })
      gsap.set('.hero-title-sub .hero-reveal', {
        x: 72,
      })
      gsap.set('.hero-action-item', {
        y: 44,
        autoAlpha: 0,
        clipPath: 'inset(0 0 100% 0)',
      })

      const opening = gsap.timeline({
        defaults: { ease: 'power4.out' },
      })

      opening
        .to('.curtain-line', {
          scaleY: 1,
          autoAlpha: 1,
          duration: 0.85,
          ease: 'power3.inOut',
        })
        .to('.hero-background-video', {
          scale: 1,
          yPercent: 0,
          filter: 'saturate(1.08) contrast(1.05) brightness(0.72)',
          duration: 2.65,
          ease: 'expo.out',
        }, 0)
        .to('.curtain-panel-left', { xPercent: -103, duration: 1.45, ease: 'expo.inOut' }, 0.38)
        .to('.curtain-panel-right', { xPercent: 103, duration: 1.45, ease: 'expo.inOut' }, 0.38)
        .to('.curtain-line', { scaleY: 0, autoAlpha: 0, duration: 0.85, ease: 'power3.inOut' }, 1.08)
        .to('.site-pill-nav', { y: 0, autoAlpha: 1, duration: 1.35 }, 0.75)
        .to(
          '.hero-title-main .hero-reveal',
          {
            yPercent: 0,
            clipPath: 'inset(0 0 0% 0)',
            scaleX: 1,
            letterSpacing: '0',
            duration: 1.8,
          },
          1.12,
        )
        .to(
          '.hero-title-sub .hero-reveal',
          { x: 0, yPercent: 0, clipPath: 'inset(0 0 0% 0)', duration: 1.45 },
          1.5,
        )
        .to(
          '.hero-action-item',
          { y: 0, autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.25, stagger: 0.18 },
          1.9,
        )

      gsap.to('.hero-background-video', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })

      gsap.utils.toArray('.section-heading').forEach((heading) => {
        const title = heading.querySelector('.section-label-large')
        if (!title) return

        gsap.fromTo(
          title,
          {
            x: -220,
            y: 62,
            scaleX: 0.7,
            autoAlpha: 0,
            clipPath: 'inset(0 100% 0 0)',
            transformOrigin: '0% 50%',
          },
          {
            x: 0,
            y: 0,
            scaleX: 1,
            autoAlpha: 1,
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.6,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 76%',
              once: true,
            },
          },
        )
      })

      const revealCards = (sectionSelector, cardSelector) => {
        const section = document.querySelector(sectionSelector)
        if (!section) return

        const cards = gsap.utils.toArray(cardSelector, section)
        if (!cards.length) return

        gsap.fromTo(
          cards,
          {
            y: 118,
            autoAlpha: 0,
            scale: 0.9,
            clipPath: 'inset(22% 0 0 0)',
            filter: 'blur(10px)',
          },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            clipPath: 'inset(0% 0 0 0)',
            filter: 'blur(0px)',
            duration: 1.55,
            stagger: 0.2,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 68%',
              once: true,
            },
          },
        )
      }

      revealCards('.profile-section', '.profile-portrait, .profile-bio, .stat-glow-card')
      revealCards('.projects-section', '.project-card')
      revealCards('.strengths-section', '.lanyard-card')

      gsap.utils.toArray('.project-card').forEach((card) => {
        const visual = card.querySelector('.project-tilt-visual')
        const image = card.querySelector('.tilted-card-img')

        if (visual) {
          gsap.fromTo(
            visual,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: 1.35,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 76%',
                once: true,
              },
            },
          )
        }

        if (image) {
          gsap.fromTo(
            image,
            { scale: 1.12, yPercent: -5 },
            {
              scale: 1,
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.35,
              },
            },
          )
        }
      })
    })

    return () => ctx.revert()
  }, [])
}
