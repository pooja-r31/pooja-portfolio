import { useRef, useEffect } from 'react'

const achievements = [
  {
    title: 'Smart India Hackathon 2025',
    subtitle: 'National Level Participant',
    icon: '🏆',
    accent: '#FF2D95',
    desc: 'Selected and participated in India\'s largest hackathon (SIH 2025), presenting innovative AI-driven solutions for real-world problems.',
  },
  {
    title: 'Distinction in Typewriting',
    subtitle: 'Academic Excellence',
    icon: '⌨️',
    accent: '#8B5CF6',
    desc: 'Secured Distinction grade in Government Typewriting examination, demonstrating precision and technical proficiency.',
  },
  {
    title: 'College Sports Events',
    subtitle: 'Active Participant',
    icon: '⚽',
    accent: '#D946EF',
    desc: 'Active participation in various sports events at college level, demonstrating teamwork, leadership, and competitive spirit.',
  },
]

function AchievementCard({ achievement, index }) {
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
    <div
      ref={ref}
      className="glass-card"
      style={{
        padding: 28,
        display: 'flex', gap: 20, alignItems: 'flex-start',
        opacity: 0,
        transform: index % 2 === 0 ? 'translateX(-30px)' : 'translateX(30px)',
        transition: `opacity 0.7s ease ${index * 0.15}s, transform 0.7s ease ${index * 0.15}s`,
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Left accent bar */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0,
        width: 3,
        background: `linear-gradient(to bottom, ${achievement.accent}, transparent)`,
        borderRadius: '4px 0 0 4px',
      }} />

      {/* Icon */}
      <div style={{
        width: 56, height: 56, borderRadius: 16,
        background: `${achievement.accent}15`,
        border: `1px solid ${achievement.accent}35`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.8rem', flexShrink: 0,
        boxShadow: `0 8px 24px ${achievement.accent}25`,
      }}>{achievement.icon}</div>

      {/* Content */}
      <div style={{ flex: 1 }}>
        <h3 style={{
          fontFamily: 'Hanken Grotesk, sans-serif',
          fontWeight: 700, fontSize: '1.05rem',
          color: 'white', marginBottom: 4,
        }}>{achievement.title}</h3>
        <span style={{
          display: 'inline-block',
          fontFamily: 'Poppins, sans-serif',
          fontSize: '0.75rem', color: achievement.accent,
          fontWeight: 600, marginBottom: 10,
          letterSpacing: '0.05em',
        }}>{achievement.subtitle}</span>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.88rem', color: '#CFCFD8',
          lineHeight: 1.7,
        }}>{achievement.desc}</p>
      </div>
    </div>
  )
}

export default function Achievements() {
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
    <section id="achievements" className="section">
      <div className="container">
        <div
          ref={headRef}
          style={{
            textAlign: 'center', marginBottom: 64,
            opacity: 0, transform: 'translateY(40px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <p className="section-label">Milestones</p>
          <h2 className="section-title neon-text">Achievements</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Key milestones and recognitions that reflect my drive for excellence.
          </p>
        </div>

        <div style={{
          maxWidth: 800, margin: '0 auto',
          display: 'flex', flexDirection: 'column', gap: 20,
        }}>
          {achievements.map((ach, i) => (
            <AchievementCard key={ach.title} achievement={ach} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
