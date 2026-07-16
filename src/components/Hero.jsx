import { useEffect, useState, useRef } from 'react'
import { FiDownload, FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const typingWords = [
  'Computer Science Engineer',
  'AI Enthusiast',
  'Full Stack Developer',
  'Data Analytics Learner',
]

export default function Hero() {
  const [typed, setTyped] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    setTimeout(() => setVisible(true), 300)
  }, [])

  useEffect(() => {
    const word = typingWords[wordIdx]
    let timeout

    if (!deleting && charIdx < word.length) {
      timeout = setTimeout(() => {
        setTyped(word.slice(0, charIdx + 1))
        setCharIdx(c => c + 1)
      }, 80)
    } else if (!deleting && charIdx === word.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setTyped(word.slice(0, charIdx - 1))
        setCharIdx(c => c - 1)
      }, 45)
    } else if (deleting && charIdx === 0) {
      setDeleting(false)
      setWordIdx(i => (i + 1) % typingWords.length)
    }

    return () => clearTimeout(timeout)
  }, [charIdx, deleting, wordIdx])

  const fadeStyle = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(30px)',
    transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
  })

  return (
    <section id="home" ref={ref} style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      paddingTop: 100,
      paddingBottom: 60,
      overflow: 'hidden',
    }}>
      {/* Grid background */}
      <div className="grid-bg" style={{
        position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: 800,
          margin: '0 auto',
        }}>
          {/* Badge */}
          <div style={fadeStyle(0)}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '6px 16px',
              background: 'rgba(139,92,246,0.12)',
              border: '1px solid rgba(139,92,246,0.3)',
              borderRadius: 9999,
              fontFamily: 'Poppins, sans-serif',
              fontSize: '0.75rem', color: '#c4b5fd',
              letterSpacing: '0.08em',
              marginBottom: 24,
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: '50%',
                background: '#8B5CF6',
                boxShadow: '0 0 8px #8B5CF6',
                animation: 'pulse-glow 2s ease-in-out infinite',
              }} />
              Available for Opportunities
            </span>
          </div>

          {/* Main Heading */}
          <div style={fadeStyle(0.1)}>
            <p style={{
              fontFamily: 'Hanken Grotesk, sans-serif',
              fontSize: 'clamp(1.2rem, 2vw, 1.4rem)',
              color: '#CFCFD8', marginBottom: 8,
              fontWeight: 400,
            }}>Hi, I'm</p>
            <h1 style={{
              fontFamily: 'Hanken Grotesk, sans-serif',
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              fontWeight: 900,
              lineHeight: 1.0,
              marginBottom: 16,
              background: 'linear-gradient(135deg, #FFFFFF 0%, #FFFFFF 40%, #FF2D95 70%, #8B5CF6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
            }}>
              Pooja R
            </h1>
          </div>

          {/* Typing Text */}
          <div style={{ ...fadeStyle(0.2), marginBottom: 24, height: 36 }}>
            <span style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
              color: '#FF2D95',
              fontWeight: 500,
            }}>
              {typed}
            </span>
            <span className="typing-cursor" />
          </div>

          {/* Description */}
          <p style={{
            ...fadeStyle(0.3),
            fontFamily: 'Inter, sans-serif',
            fontSize: '1.05rem',
            color: '#CFCFD8',
            lineHeight: 1.8,
            marginBottom: 36,
            maxWidth: 640,
          }}>
            Motivated B.Tech Computer Science Engineering student at Achariya College of Engineering and Technology with hands-on experience in AI-powered applications, Full Stack Web Development, and Machine Learning. Passionate about building intelligent, scalable software solutions.
          </p>

          {/* CTA Buttons */}
          <div style={{ ...fadeStyle(0.4), display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 40 }}>
            <a href="/resume.pdf" download="Pooja_R_Resume.pdf" className="btn-glow">
              <FiDownload size={16} />
              <span>Download Resume</span>
            </a>
            <a
              href="#projects"
              className="btn-outline"
              onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
            >
              <span>View Projects</span>
              <FiArrowRight size={16} />
            </a>
          </div>

          {/* Stats Card */}
          <div style={{
            ...fadeStyle(0.45),
            background: 'rgba(9,4,23,0.6)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 16,
            padding: '16px 28px',
            display: 'flex', gap: 32,
            marginBottom: 40,
          }}>
            {[
              { value: '8.41', label: 'CGPA' },
              { value: '3', label: 'Internships' },
              { value: '3', label: 'Projects' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: 'Hanken Grotesk, sans-serif',
                  fontWeight: 700, fontSize: '1.35rem',
                  background: 'linear-gradient(135deg, #FF2D95, #8B5CF6)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>{s.value}</div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.7rem', color: '#8888A0', letterSpacing: '0.05em', textTransform: 'uppercase', marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div style={{ ...fadeStyle(0.5), display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.75rem', color: '#8888A0', letterSpacing: '0.1em' }}>CONNECT</span>
            <div style={{ height: 1, width: 40, background: 'rgba(255,255,255,0.15)' }} />
            {[
              { icon: <FiGithub size={18} />, href: 'https://github.com/pooja-r31', label: 'GitHub' },
              { icon: <FiLinkedin size={18} />, href: 'https://linkedin.com/in/pooja-r31', label: 'LinkedIn' },
              { icon: <FiMail size={18} />, href: 'mailto:pooja.r3118@gmail.com', label: 'Email' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                aria-label={s.label}
                style={{
                  width: 40, height: 40,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 10,
                  color: '#CFCFD8',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,45,149,0.5)'
                  e.currentTarget.style.color = '#FF2D95'
                  e.currentTarget.style.boxShadow = '0 0 15px rgba(255,45,149,0.25)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.color = '#CFCFD8'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          display: 'flex', justifyContent: 'center', marginTop: 60,
          ...fadeStyle(0.6),
        }}>
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
            cursor: 'none',
          }} onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}>
            <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.7rem', color: '#8888A0', letterSpacing: '0.1em' }}>SCROLL</span>
            <div style={{
              width: 1, height: 40,
              background: 'linear-gradient(to bottom, rgba(255,45,149,0.8), transparent)',
              animation: 'pulse-glow 2s ease-in-out infinite',
            }} />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  )
}
