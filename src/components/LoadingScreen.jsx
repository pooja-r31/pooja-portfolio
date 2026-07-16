import { useEffect, useState } from 'react'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100 }
        return p + Math.random() * 15
      })
    }, 120)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="loading-screen">
      {/* Logo */}
      <div style={{
        position: 'relative',
        width: 80, height: 80,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          borderRadius: '50%',
          background: 'conic-gradient(from 0deg, #FF2D95, #D946EF, #8B5CF6, transparent)',
          animation: 'rotate-slow 1.5s linear infinite',
        }} />
        <div style={{
          position: 'absolute', inset: 3,
          borderRadius: '50%',
          background: '#090417',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{
            fontFamily: 'Hanken Grotesk, sans-serif',
            fontWeight: 800,
            fontSize: '1.5rem',
            background: 'linear-gradient(135deg, #FF2D95, #8B5CF6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>PR</span>
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <p style={{
          fontFamily: 'Poppins, sans-serif',
          fontSize: '0.75rem',
          letterSpacing: '0.2em',
          color: '#8888A0',
          textTransform: 'uppercase',
          marginBottom: 20,
        }}>Initializing Portfolio</p>

        {/* Progress bar */}
        <div style={{
          width: 200, height: 2,
          background: 'rgba(255,255,255,0.1)',
          borderRadius: 1, overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${Math.min(progress, 100)}%`,
            background: 'linear-gradient(90deg, #FF2D95, #8B5CF6)',
            transition: 'width 0.15s ease',
            boxShadow: '0 0 10px rgba(255,45,149,0.7)',
          }} />
        </div>
      </div>

      {/* Floating dots */}
      {[...Array(3)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: 6, height: 6,
          borderRadius: '50%',
          background: i === 0 ? '#FF2D95' : i === 1 ? '#D946EF' : '#8B5CF6',
          top: `${20 + i * 30}%`,
          left: `${10 + i * 40}%`,
          animation: `float ${4 + i}s ease-in-out infinite ${i * 0.5}s`,
          opacity: 0.6,
        }} />
      ))}
    </div>
  )
}
