import { useEffect, useRef } from 'react'
import { FiMapPin, FiPhone, FiMail, FiExternalLink } from 'react-icons/fi'

const stats = [
  { value: '8.41', label: 'CGPA', suffix: '' },
  { value: '3', label: 'Internships', suffix: '+' },
  { value: '3', label: 'Projects', suffix: '+' },
  { value: '3', label: 'Certifications', suffix: '+' },
]

function useScrollReveal(ref) {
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
  }, [ref])
}

export default function About() {
  const ref = useRef(null)
  const statsRef = useRef(null)

  useScrollReveal(ref)
  useScrollReveal(statsRef)

  return (
    <section id="about" className="section">
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 60, alignItems: 'start',
        }} className="about-grid">

          {/* Left — Text */}
          <div
            ref={ref}
            style={{
              opacity: 0,
              transform: 'translateY(40px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          >
            <p className="section-label">About Me</p>
            <h2 className="section-title neon-text">The Person<br />Behind the Code</h2>

            <div className="glass-card" style={{ padding: 32, marginBottom: 24 }}>
              <p style={{
                fontFamily: 'Inter, sans-serif',
                color: '#CFCFD8', lineHeight: 1.9,
                fontSize: '1rem', marginBottom: 20,
              }}>
                I am currently pursuing a <strong style={{ color: 'white' }}>B.Tech in Computer Science Engineering</strong> at <strong style={{ color: '#FF2D95' }}>Achariya College of Engineering and Technology</strong>, Puducherry (2023–2027).
              </p>
              <p style={{
                fontFamily: 'Inter, sans-serif',
                color: '#CFCFD8', lineHeight: 1.9, fontSize: '1rem',
                marginBottom: 20,
              }}>
                I enjoy developing AI-powered applications, full-stack web solutions, and intelligent systems that solve practical problems.
              </p>
              <p style={{
                fontFamily: 'Inter, sans-serif',
                color: '#CFCFD8', lineHeight: 1.9, fontSize: '1rem',
              }}>
                My interests include <span style={{ color: '#FF2D95' }}>Artificial Intelligence</span>, <span style={{ color: '#D946EF' }}>Machine Learning</span>, <span style={{ color: '#8B5CF6' }}>Full Stack Development</span>, and <span style={{ color: '#EC4899' }}>Data Analytics</span>. I continuously learn modern technologies while building impactful software projects.
              </p>
            </div>

            {/* Contact Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { icon: <FiMapPin size={14} />, text: 'Puducherry, India' },
                { icon: <FiPhone size={14} />, text: '+91 8148635067' },
                { icon: <FiMail size={14} />, text: 'pooja.r3118@gmail.com', href: 'mailto:pooja.r3118@gmail.com' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 32, height: 32,
                    background: 'rgba(255,45,149,0.1)',
                    border: '1px solid rgba(255,45,149,0.25)',
                    borderRadius: 8,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#FF2D95',
                    flexShrink: 0,
                  }}>{item.icon}</div>
                  {item.href
                    ? <a href={item.href} style={{ color: '#CFCFD8', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' }}>{item.text}</a>
                    : <span style={{ color: '#CFCFD8', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' }}>{item.text}</span>
                  }
                </div>
              ))}
            </div>
          </div>

          {/* Right — Stats */}
          <div>
            {/* Stats grid */}
            <div
              ref={statsRef}
              style={{
                opacity: 0,
                transform: 'translateY(40px)',
                transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 16,
                marginBottom: 24,
              }}
            >
              {stats.map((s, i) => (
                <div key={i} className="glass-card" style={{ padding: 24, textAlign: 'center' }}>
                  <div style={{
                    fontFamily: 'Hanken Grotesk, sans-serif',
                    fontSize: '2.5rem', fontWeight: 800,
                    background: 'linear-gradient(135deg, #FF2D95, #8B5CF6)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    lineHeight: 1,
                  }}>
                    {s.value}{s.suffix}
                  </div>
                  <div style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '0.8rem', color: '#8888A0',
                    letterSpacing: '0.05em', marginTop: 8,
                  }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Skills quick-view */}
            <div className="glass-card" style={{ padding: 24 }}>
              <p style={{
                fontFamily: 'Poppins, sans-serif', fontSize: '0.75rem',
                color: '#8888A0', letterSpacing: '0.1em', marginBottom: 16,
                textTransform: 'uppercase',
              }}>Top Technologies</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {['Python', 'React.js', 'Node.js', 'MongoDB', 'AI/ML', 'NLP', 'SQL', 'GitHub'].map(tech => (
                  <span key={tech} className="chip chip-purple">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
