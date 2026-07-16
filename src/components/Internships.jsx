import { useRef, useEffect } from 'react'

const internships = [
  {
    role: 'Web Development Intern',
    company: 'Ignite Labs',
    period: 'Jun 2024',
    icon: '🌐',
    accent: '#8B5CF6',
    points: [
      'Gained hands-on exposure to frontend development using HTML5 and CSS3',
      'Developed and styled responsive web pages, strengthening foundational frontend skills',
      'Built responsive web interfaces for real-world client projects',
    ],
    tags: ['HTML5', 'CSS3', 'Frontend'],
  },
  {
    role: 'Digital Marketing Intern',
    company: 'Kaashiv Infotech',
    period: 'Jun 2025',
    icon: '📣',
    accent: '#FF2D95',
    points: [
      'Learned and applied fundamental digital marketing strategies and tools',
      'Analyzed campaign performance metrics and contributed to content planning',
      'Developed online brand promotion campaigns',
    ],
    tags: ['Digital Marketing', 'Analytics', 'Content Planning'],
  },
  {
    role: 'Cloud Computing Intern',
    company: 'Cloud Logic Technology',
    period: 'Dec 2025',
    icon: '☁️',
    accent: '#D946EF',
    points: [
      'Gained practical exposure to cloud computing fundamentals and core AWS services',
      'Explored cloud deployment models, storage solutions, and basic infrastructure management',
      'Worked with cloud-based development workflows',
    ],
    tags: ['AWS', 'Cloud Computing', 'Infrastructure'],
  },
]

function InternCard({ intern, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = 1
          el.style.transform = 'translateY(0)'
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
        padding: 28, opacity: 0,
        transform: 'translateY(40px)',
        transition: `opacity 0.7s ease ${index * 0.15}s, transform 0.7s ease ${index * 0.15}s`,
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Accent glow */}
      <div style={{
        position: 'absolute', bottom: -20, right: -20,
        width: 120, height: 120, borderRadius: '50%',
        background: `radial-gradient(circle, ${intern.accent}20 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
        <div style={{
          width: 52, height: 52, borderRadius: 14,
          background: `${intern.accent}15`,
          border: `1px solid ${intern.accent}35`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.5rem', flexShrink: 0,
          boxShadow: `0 8px 24px ${intern.accent}20`,
        }}>{intern.icon}</div>

        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
            <div>
              <h3 style={{
                fontFamily: 'Hanken Grotesk, sans-serif',
                fontWeight: 700, fontSize: '1.05rem',
                color: 'white', marginBottom: 4,
              }}>{intern.role}</h3>
              <p style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '0.85rem', color: intern.accent,
                fontWeight: 500,
              }}>{intern.company}</p>
            </div>
            <span style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '0.72rem', color: '#8888A0',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 6, padding: '3px 10px',
              whiteSpace: 'nowrap',
            }}>{intern.period}</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
        marginBottom: 18,
      }} />

      {/* Points */}
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
        {intern.points.map((pt, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <div style={{
              width: 6, height: 6, borderRadius: '50%',
              background: intern.accent,
              boxShadow: `0 0 6px ${intern.accent}80`,
              marginTop: 7, flexShrink: 0,
            }} />
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.88rem', color: '#CFCFD8', lineHeight: 1.7 }}>{pt}</span>
          </li>
        ))}
      </ul>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {intern.tags.map(tag => (
          <span key={tag} className="chip chip-purple" style={{
            borderColor: `${intern.accent}40`,
            color: intern.accent,
          }}>{tag}</span>
        ))}
      </div>
    </div>
  )
}

export default function Internships() {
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
    <section id="internships" className="section">
      <div className="container">
        <div
          ref={headRef}
          style={{
            textAlign: 'center', marginBottom: 64,
            opacity: 0, transform: 'translateY(40px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <p className="section-label">Professional Experience</p>
          <h2 className="section-title neon-text">Internships</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Real-world exposure across web development, digital marketing, and cloud computing.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {internships.map((intern, i) => (
            <InternCard key={intern.company} intern={intern} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
