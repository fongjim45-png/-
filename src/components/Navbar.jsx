import { useEffect, useState } from 'react'
import { FiGlobe } from 'react-icons/fi'

const navItems = [
  { label: 'About 关于', target: 'profile' },
  { label: 'Works 作品', target: 'projects' },
  { label: 'Included 能力', target: 'strengths' },
  { label: 'Contacts 联系', target: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const trigger = window.innerHeight * 0.72
      setScrolled(window.scrollY >= trigger)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} aria-label="主导航">
      <button className="nav-logo" type="button" onClick={() => scrollTo('hero')}>
        <FiGlobe size={16} />
        <span>J1m-AIGC / Portfolio</span>
      </button>

      <div className="nav-links">
        {navItems.map((item) => (
          <a
            key={item.target}
            href={`#${item.target}`}
            onClick={(event) => {
              event.preventDefault()
              scrollTo(item.target)
            }}
          >
            {item.label}
          </a>
        ))}
      </div>

      <button className="nav-cta" type="button" onClick={() => scrollTo('contact')}>
        Book 预约
      </button>
    </nav>
  )
}
