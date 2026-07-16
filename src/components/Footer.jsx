import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  const handleNav = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer style={{
      position: 'relative',
      paddingTop: 60,
      paddingBottom: 40,
      overflow: 'hidden',
    }}>
      {/* Glowing divider */}
      <div style={{
        position: 'absolute', top: 0, left: '10%', right: '10%',
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(255,45,149,0.5), rgba(139,92,246,0.5), transparent)',
        boxShadow: '0 0 20px rgba(255,45,149,0.3)',
      }} />

      {/* Glow behind */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: 400, height: 200,
        background: 'radial-gradient(ellipse, rgba(139,92,246,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Top */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 24, marginBottom: 40,
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: 'linear-gradient(135deg, #FF2D95, #8B5CF6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Hanken Grotesk, sans-serif',
              fontWeight: 800, fontSize: '1rem', color: 'white',
              boxShadow: '0 0 20px rgba(255,45,149,0.35)',
            }}>PR</div>
            <div>
              <div style={{
                fontFamily: 'Hanken Grotesk, sans-serif',
                fontWeight: 700, fontSize: '1rem', color: 'white',
              }}>Pooja R</div>
              <div style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '0.72rem', color: '#8888A0',
                letterSpacing: '0.05em',
              }}>AI & Full Stack Developer</div>
            </div>
          </div>

          {/* Nav Links */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={e => { e.preventDefault(); handleNav(link.href) }}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.85rem', color: '#CFCFD8',
                  textDecoration: 'none', padding: '4px 8px',
                  borderRadius: 6,
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => e.target.style.color = '#FF2D95'}
                onMouseLeave={e => e.target.style.color = '#CFCFD8'}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social */}
          <div style={{ display: 'flex', gap: 10 }}>
            {[
              { icon: <FiGithub size={18} />, href: 'https://github.com/pooja-r31', label: 'GitHub' },
              { icon: <FiLinkedin size={18} />, href: 'https://linkedin.com/in/pooja-r31', label: 'LinkedIn' },
              { icon: <FiMail size={18} />, href: 'mailto:pooja.r3118@gmail.com', label: 'Email' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                aria-label={s.label}
                style={{
                  width: 38, height: 38,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 9,
                  color: '#8888A0', textDecoration: 'none',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#FF2D95'
                  e.currentTarget.style.borderColor = 'rgba(255,45,149,0.35)'
                  e.currentTarget.style.transform = 'translateY(-3px)'
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(255,45,149,0.2)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = '#8888A0'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Thin divider */}
        <div style={{
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)',
          marginBottom: 28,
        }} />

        {/* Bottom */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
        }}>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.82rem', color: '#8888A0',
          }}>
            © {year} Pooja R. All rights reserved.
          </p>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.82rem', color: '#8888A0',
            display: 'flex', alignItems: 'center', gap: 5,
          }}>
            Designed & Developed with{' '}
            <FiHeart size={13} style={{ color: '#FF2D95', fill: '#FF2D95' }} />
            {' '}by{' '}
            <span style={{
              background: 'linear-gradient(135deg, #FF2D95, #8B5CF6)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              fontWeight: 600,
            }}>Pooja R</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
