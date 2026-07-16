import { useState, useEffect } from 'react'
import { FiMenu, FiX, FiDownload } from 'react-icons/fi'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Internships', href: '#internships' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setActive(href)
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      zIndex: 1000,
      padding: '0 24px',
      transition: 'all 0.4s ease',
      background: scrolled ? 'rgba(9,4,23,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(24px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 70,
      }}>
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNav('#home') }}
          style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'linear-gradient(135deg, #FF2D95, #8B5CF6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(255,45,149,0.4)',
            fontFamily: 'Hanken Grotesk, sans-serif',
            fontWeight: 800, fontSize: '0.95rem', color: 'white',
          }}>PR</div>
          <span style={{
            fontFamily: 'Hanken Grotesk, sans-serif',
            fontWeight: 700, fontSize: '1rem', color: 'white',
          }}>Pooja R</span>
        </a>

        {/* Desktop Nav Links */}
        <div style={{
          display: 'flex', gap: 4,
          '@media (maxWidth: 900px)': { display: 'none' },
        }} className="desktop-nav">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
              style={{
                padding: '6px 12px',
                borderRadius: 8,
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.82rem',
                fontWeight: 500,
                color: active === link.href ? '#FF2D95' : '#CFCFD8',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { if (active !== link.href) e.target.style.color = 'white' }}
              onMouseLeave={e => { if (active !== link.href) e.target.style.color = '#CFCFD8' }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Resume Button */}
        <a
          href="/resume.pdf"
          download="Pooja_R_Resume.pdf"
          className="btn-glow"
          style={{ padding: '8px 18px', fontSize: '0.82rem', display: 'flex', gap: 6 }}
        >
          <FiDownload size={14} />
          <span>Resume</span>
        </a>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: 'none', background: 'none', border: 'none',
            color: 'white', cursor: 'none', padding: 4,
          }}
          className="hamburger-btn"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div style={{
          background: 'rgba(9,4,23,0.97)',
          backdropFilter: 'blur(24px)',
          padding: '16px 24px 24px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}>
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
              style={{
                display: 'block',
                padding: '12px 0',
                fontFamily: 'Inter, sans-serif',
                fontSize: '1rem',
                color: active === link.href ? '#FF2D95' : '#CFCFD8',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: block !important; }
        }
        @media (min-width: 901px) {
          .hamburger-btn { display: none !important; }
        }
      `}</style>
    </nav>
  )
}
