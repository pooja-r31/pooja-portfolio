import { useRef, useEffect } from 'react'

const certifications = [
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    icon: '☁️',
    accent: '#8B5CF6',
    desc: 'Comprehensive course covering cloud computing fundamentals, service models, and deployment strategies.',
  },
  {
    title: 'Internet of Things (IoT)',
    issuer: 'Cisco',
    icon: '📡',
    accent: '#FF2D95',
    desc: 'IoT architecture, connectivity protocols, and smart device programming through Cisco\'s certified curriculum.',
  },
  {
    title: 'AI & Machine Learning Workshop',
    issuer: 'IIT Madras',
    icon: '🧠',
    accent: '#D946EF',
    desc: 'Hands-on workshop on artificial intelligence and machine learning concepts from IIT Madras faculty.',
  },
]

function CertCard({ cert, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = 1
          el.style.transform = 'translateY(0) scale(1)'
        }
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="glass-card"
      style={{
        padding: 32, textAlign: 'center',
        opacity: 0,
        transform: 'translateY(40px) scale(0.95)',
        transition: `opacity 0.7s ease ${index * 0.15}s, transform 0.7s ease ${index * 0.15}s`,
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Gradient top border */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: 3,
        background: `linear-gradient(90deg, transparent, ${cert.accent}, transparent)`,
      }} />

      {/* Glow */}
      <div style={{
        position: 'absolute', top: -20, left: '50%',
        transform: 'translateX(-50%)',
        width: 120, height: 120, borderRadius: '50%',
        background: `radial-gradient(circle, ${cert.accent}20 0%, transparent 70%)`,
        filter: 'blur(20px)',
        pointerEvents: 'none',
      }} />

      {/* Icon */}
      <div style={{
        width: 64, height: 64, borderRadius: 18,
        background: `${cert.accent}15`,
        border: `1px solid ${cert.accent}40`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '2rem', margin: '0 auto 20px',
        boxShadow: `0 0 30px ${cert.accent}30`,
        animation: `pulse-glow 3s ease-in-out infinite ${index * 0.5}s`,
      }}>{cert.icon}</div>

      <h3 style={{
        fontFamily: 'Hanken Grotesk, sans-serif',
        fontWeight: 700, fontSize: '1.05rem',
        color: 'white', marginBottom: 8,
      }}>{cert.title}</h3>

      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: '4px 14px',
        background: `${cert.accent}15`,
        border: `1px solid ${cert.accent}35`,
        borderRadius: 9999,
        fontFamily: 'Poppins, sans-serif',
        fontSize: '0.75rem', color: cert.accent,
        fontWeight: 600, marginBottom: 16,
        letterSpacing: '0.05em',
      }}>
        ✓ {cert.issuer}
      </div>

      <p style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '0.88rem', color: '#CFCFD8',
        lineHeight: 1.7,
      }}>{cert.desc}</p>
    </div>
  )
}

export default function Certifications() {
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

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div
          ref={headRef}
          style={{
            textAlign: 'center', marginBottom: 64,
            opacity: 0, transform: 'translateY(40px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <p className="section-label">Credentials</p>
          <h2 className="section-title neon-text">Certifications</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Industry-recognized credentials validating my expertise in emerging technologies.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
        }}>
          {certifications.map((cert, i) => (
            <CertCard key={cert.title} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
