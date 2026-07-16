import { useRef, useEffect } from 'react'
import { FiMail, FiGithub, FiLinkedin, FiPhone, FiMapPin } from 'react-icons/fi'

export default function Contact() {
  const headRef = useRef(null)

  useEffect(() => {
    const el = headRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.style.opacity = 1; el.style.transform = 'translateY(0)' } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const contactInfo = [
    { icon: <FiMail size={18} />, label: 'Email', value: 'pooja.r3118@gmail.com', href: 'mailto:pooja.r3118@gmail.com' },
    { icon: <FiPhone size={18} />, label: 'Phone', value: '+91 8148635067', href: 'tel:+918148635067' },
    { icon: <FiMapPin size={18} />, label: 'Location', value: 'Puducherry, India', href: null },
  ]

  return (
    <section id="contact" className="section">
      <div className="container">
        <div
          ref={headRef}
          style={{
            textAlign: 'center', marginBottom: 64,
            opacity: 0, transform: 'translateY(40px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title neon-text">Contact Me</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Have a project in mind or want to collaborate? Let's connect and build something amazing together.
          </p>
        </div>

        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          {/* Contact Details Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 20,
            marginBottom: 32,
          }}>
            {contactInfo.map((info, i) => (
              <div key={i} className="glass-card" style={{ padding: 24, display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'center' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: 'rgba(255,45,149,0.12)',
                  border: '1px solid rgba(255,45,149,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#FF2D95', flexShrink: 0,
                }}>{info.icon}</div>
                <div>
                  <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.7rem', color: '#8888A0', marginBottom: 2, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{info.label}</p>
                  {info.href
                    ? <a href={info.href} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.95rem', color: '#CFCFD8', textDecoration: 'none', fontWeight: 500 }}>{info.value}</a>
                    : <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.95rem', color: '#CFCFD8', fontWeight: 500 }}>{info.value}</span>
                  }
                </div>
              </div>
            ))}
          </div>

          {/* Social Links Card */}
          <div className="glass-card" style={{ padding: 32, maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
            <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.8rem', color: '#8888A0', marginBottom: 20, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600 }}>Find Me On</p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
              {[
                { icon: <FiGithub size={20} />, href: 'https://github.com/pooja-r31', label: 'GitHub', color: '#CFCFD8' },
                { icon: <FiLinkedin size={20} />, href: 'https://linkedin.com/in/pooja-r31', label: 'LinkedIn', color: '#0A66C2' },
                { icon: <FiMail size={20} />, href: 'mailto:pooja.r3118@gmail.com', label: 'Email', color: '#FF2D95' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    flex: '1 1 150px', height: 48,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 12,
                    color: '#CFCFD8',
                    textDecoration: 'none',
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = s.color + '60'
                    e.currentTarget.style.color = s.color
                    e.currentTarget.style.boxShadow = `0 4px 20px ${s.color}25`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                    e.currentTarget.style.color = '#CFCFD8'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  {s.icon}
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
