import { useRef, useEffect } from 'react'

const educationData = [
  {
    degree: 'B.Tech — Computer Science Engineering',
    institution: 'Achariya College of Engineering and Technology',
    period: '2023 – 2027',
    score: '8.41 CGPA',
    scoreLabel: 'Current CGPA',
    icon: '🎓',
    accent: '#8B5CF6',
  },
]

function EduCard({ edu, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = 1
          el.style.transform = 'translateX(0)'
        }
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div style={{ position: 'relative' }}>
      {/* Dot */}
      <div style={{
        position: 'absolute',
        left: -44, top: 24,
        width: 14, height: 14,
        borderRadius: '50%',
        background: edu.accent,
        boxShadow: `0 0 16px ${edu.accent}80`,
        border: '2px solid rgba(255,255,255,0.2)',
      }} />

      {/* Card */}
      <div
        ref={ref}
        className="glass-card"
        style={{
          padding: 28,
          opacity: 0,
          transform: 'translateX(30px)',
          transition: `opacity 0.7s ease ${index * 0.15}s, transform 0.7s ease ${index * 0.15}s`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: '1.4rem' }}>{edu.icon}</span>
              <h3 style={{
                fontFamily: 'Hanken Grotesk, sans-serif',
                fontWeight: 700, fontSize: '1.05rem', color: 'white',
              }}>{edu.degree}</h3>
            </div>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.9rem', color: '#CFCFD8', marginBottom: 6,
            }}>{edu.institution}</p>
            <span style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '0.75rem', color: '#8888A0', letterSpacing: '0.05em',
            }}>{edu.period}</span>
          </div>

          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{
              fontFamily: 'Hanken Grotesk, sans-serif',
              fontWeight: 800, fontSize: '1.5rem',
              background: `linear-gradient(135deg, ${edu.accent}, #fff)`,
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>{edu.score}</div>
            <div style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '0.7rem', color: '#8888A0', letterSpacing: '0.05em',
            }}>{edu.scoreLabel}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Education() {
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
    <section id="education" className="section">
      <div className="container">
        <div
          ref={headRef}
          style={{
            textAlign: 'center', marginBottom: 64,
            opacity: 0, transform: 'translateY(40px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <p className="section-label">Academic Journey</p>
          <h2 className="section-title neon-text">Education</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            My academic foundations that fuel my passion for technology and innovation.
          </p>
        </div>

        {/* Timeline */}
        <div style={{ maxWidth: 720, margin: '0 auto', position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: 20, top: 24, bottom: 24,
            width: 2,
            background: 'linear-gradient(to bottom, #FF2D95, #8B5CF6, #D946EF, transparent)',
            borderRadius: 2,
          }} />

          <div style={{ paddingLeft: 56, display: 'flex', flexDirection: 'column', gap: 32 }}>
            {educationData.map((edu, i) => (
              <EduCard key={edu.degree} edu={edu} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
