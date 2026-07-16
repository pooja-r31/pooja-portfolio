import { useRef, useEffect } from 'react'
import readifyImg from '../assets/readify_ai.png'
import truthguardImg from '../assets/truthguard_ai.png'
import trackingImg from '../assets/tracking_system.png'

const projects = [
  {
    title: 'Readify AI',
    subtitle: 'AI-powered Book Recommendation System',
    description: 'An intelligent book recommendation platform featuring emotion-based search, NLP-powered discovery, real-time price comparison across e-commerce platforms, and personalized recommendations using machine learning.',
    image: readifyImg,
    tags: ['React.js', 'Node.js', 'MongoDB', 'NLP', 'AI/ML'],
    tagClass: 'chip-purple',
    github: 'https://github.com/pooja-r31',
    live: null,
    accent: '#8B5CF6',
    features: ['Emotion-based recommendations', 'NLP-powered search', 'Real-time price comparison', 'Personalized discovery'],
  },
  {
    title: 'TruthGuard AI',
    subtitle: 'AI-powered Fake News Detection Platform',
    description: 'A comprehensive AI platform detecting fake news, cyberbullying, and deepfakes. Includes consent-based media protection with biometric face-matching and automated inspection engines generating real/fake verdicts.',
    image: truthguardImg,
    tags: ['Python', 'Machine Learning', 'NLP', 'HTML', 'CSS'],
    tagClass: 'chip-pink',
    github: 'https://github.com/pooja-r31',
    live: null,
    accent: '#FF2D95',
    features: ['Fake News Detection', 'Cyberbullying Detection', 'Deepfake Detection', 'Consent Media Protection'],
  },
  {
    title: 'Internal Tracking System',
    subtitle: 'Online Internal Marks Tracking Platform',
    description: 'A web-based platform enabling students to view and track internal marks and academic performance online. Features automated calculation, centralized database, and a student performance dashboard.',
    image: trackingImg,
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    tagClass: 'chip-blue',
    github: 'https://github.com/pooja-r31',
    live: null,
    accent: '#D946EF',
    features: ['Academic record management', 'Automated marks calculation', 'Centralized database', 'Performance dashboard'],
  },
]

function ProjectCard({ project, index }) {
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
        overflow: 'hidden',
        opacity: 0,
        transform: 'translateY(40px)',
        transition: `opacity 0.7s ease ${index * 0.15}s, transform 0.7s ease ${index * 0.15}s`,
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* Project Image */}
      <div style={{
        position: 'relative', overflow: 'hidden',
        height: 220, flexShrink: 0,
      }}>
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        {/* Overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(to top, ${project.accent}40, transparent 60%)`,
        }} />
        {/* Number badge */}
        <div style={{
          position: 'absolute', top: 16, left: 16,
          background: `${project.accent}25`,
          backdropFilter: 'blur(12px)',
          border: `1px solid ${project.accent}50`,
          borderRadius: 8, padding: '4px 10px',
          fontFamily: 'Poppins, sans-serif',
          fontSize: '0.7rem', color: 'white',
          letterSpacing: '0.05em',
        }}>0{index + 1}</div>
      </div>

      {/* Content */}
      <div style={{ padding: 28, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{
          fontFamily: 'Hanken Grotesk, sans-serif',
          fontWeight: 700, fontSize: '1.3rem',
          color: 'white', marginBottom: 6,
        }}>{project.title}</h3>
        <p style={{
          fontFamily: 'Poppins, sans-serif',
          fontSize: '0.8rem', color: project.accent,
          marginBottom: 12, fontWeight: 500,
        }}>{project.subtitle}</p>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.9rem', color: '#CFCFD8',
          lineHeight: 1.7, marginBottom: 20, flex: 1,
        }}>{project.description}</p>

        {/* Features */}
        <div style={{ marginBottom: 20 }}>
          {project.features.map(f => (
            <div key={f} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '4px 0',
            }}>
              <div style={{
                width: 5, height: 5, borderRadius: '50%',
                background: project.accent, flexShrink: 0,
                boxShadow: `0 0 6px ${project.accent}`,
              }} />
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.82rem', color: '#CFCFD8' }}>{f}</span>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {project.tags.map(tag => (
            <span key={tag} className={`chip ${project.tagClass}`}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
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
    <section id="projects" className="section">
      <div className="container">
        <div
          ref={headRef}
          style={{
            textAlign: 'center', marginBottom: 64,
            opacity: 0, transform: 'translateY(40px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <p className="section-label">Featured Work</p>
          <h2 className="section-title neon-text">Projects</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            AI-powered applications and intelligent systems built with modern tech stacks.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 24,
        }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
