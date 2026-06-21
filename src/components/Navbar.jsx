import { useEffect, useState } from 'react'
import PillNav from './PillNav'
import logo from '/favicon.svg'

const navItems = [
  { label: 'About 关于', href: '#profile' },
  { label: 'Works 作品', href: '#projects' },
  { label: 'Included 能力', href: '#strengths' },
  { label: 'Contacts 联系', href: '#contact' },
  { label: 'Book 预约', href: '#contact' },
]

const sections = ['hero', 'profile', 'projects', 'strengths', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('#hero')

  useEffect(() => {
    let ticking = false

    const updateScrolled = () => {
      setScrolled(window.scrollY >= window.innerHeight * 0.72)
      ticking = false
    }

    const handleScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(updateScrolled)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    updateScrolled()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  useEffect(() => {
    const visible = new Map()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible.set(entry.target.id, entry)
        })

        const current = sections
          .map((id) => visible.get(id))
          .filter((entry) => entry?.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (current?.target?.id) setActiveHref(`#${current.target.id}`)
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0, 0.2, 0.45, 0.7],
      },
    )

    sections.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const navigateTo = (href) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActiveHref(href)
  }

  return (
    <div className={`site-pill-nav${scrolled ? ' scrolled' : ''}`}>
      <PillNav
        logo={logo}
        logoAlt="J1m-AIGC"
        logoHref="#hero"
        items={navItems}
        activeHref={activeHref}
        baseColor="#2d3035"
        pillColor="#111316"
        hoveredPillTextColor="#f7f7f8"
        pillTextColor="#d8dadd"
        ease="power3.out"
        onNavigate={navigateTo}
        initialLoadAnimation
      />
    </div>
  )
}
