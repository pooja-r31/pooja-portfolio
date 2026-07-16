import { useRef, useEffect } from 'react'

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: '💻',
    color: '#8B5CF6',
    chipClass: 'chip-purple',
    skills: ['Python', 'Java', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frameworks & Libraries',
    icon: '⚛️',
    color: '#FF2D95',
    chipClass: 'chip-pink',
    skills: ['React.js', 'Node.js'],
  },
  {
    title: 'Databases',
    icon: '🗄️',
    color: '#D946EF',
    chipClass: 'chip-purple',
    skills: ['MongoDB', 'SQL'],
  },
  {
    title: 'Tools & Platforms',
    icon: '🔧',
    color: '#EC4899',
    chipClass: 'chip-pink',
    skills: ['Git', 'GitHub', 'Power BI', 'Excel', 'Canva'],
  },
  {
    title: 'Areas of Interest',
    icon: '🧠',
    color: '#8B5CF6',
    chipClass: 'chip-purple',
    skills: ['Artificial Intelligence', 'Machine Learning', 'Data Analytics', 'Data Visualization', 'Full Stack Dev'],
  },
]

function SkillCard({ category, index }) {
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
        padding: 28,
        opacity: 0,
        transform: 'translateY(40px)',
        transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow accent */}
      <div style={{
        position: 'absolute', top: -30, right: -30,
        width: 100, height: 100,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${category.color}25 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{
          width: 44, height: 44,
          background: `rgba(${category.color === '#8B5CF6' ? '139,92,246' : category.color === '#FF2D95' ? '255,45,149' : '217,70,239'},0.15)`,
          border: `1px solid ${category.color}40`,
          borderRadius: 12,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.3rem',
        }}>{category.icon}</div>
        <h3 style={{
          fontFamily: 'Hanken Grotesk, sans-serif',
          fontWeight: 700, fontSize: '1rem',
          color: 'white',
        }}>{category.title}</h3>
      </div>

      {/* Skills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {category.skills.map(skill => (
          <span
            key={skill}
            className={`chip ${category.chipClass}`}
            style={{ transition: 'all 0.2s ease', cursor: 'default' }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.05)'
              e.currentTarget.style.boxShadow = `0 4px 15px ${category.color}30`
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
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
    <section id="skills" className="section">
      <div className="container">
        {/* Header */}
        <div
          ref={headRef}
          style={{
            textAlign: 'center', marginBottom: 64,
            opacity: 0, transform: 'translateY(40px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <p className="section-label">Technical Arsenal</p>
          <h2 className="section-title neon-text">Skills & Expertise</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A curated set of technologies and tools I work with to build intelligent solutions.
          </p>
        </div>

        {/* Cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 20,
        }}>
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.title} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
