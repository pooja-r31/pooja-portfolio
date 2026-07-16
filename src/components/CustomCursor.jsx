import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const dot = dotRef.current
    const ringEl = ringRef.current

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      dot.style.left = e.clientX - 4 + 'px'
      dot.style.top = e.clientY - 4 + 'px'
    }

    const lerp = (a, b, t) => a + (b - a) * t
    let raf

    const animate = () => {
      ring.current.x = lerp(ring.current.x, pos.current.x, 0.12)
      ring.current.y = lerp(ring.current.y, pos.current.y, 0.12)
      ringEl.style.left = ring.current.x - 18 + 'px'
      ringEl.style.top = ring.current.y - 18 + 'px'
      raf = requestAnimationFrame(animate)
    }
    animate()

    const onEnter = () => {
      dot.style.transform = 'scale(2)'
      ringEl.style.width = '60px'
      ringEl.style.height = '60px'
      ringEl.style.borderColor = 'rgba(255,45,149,0.8)'
    }
    const onLeave = () => {
      dot.style.transform = 'scale(1)'
      ringEl.style.width = '36px'
      ringEl.style.height = '36px'
      ringEl.style.borderColor = 'rgba(255,45,149,0.5)'
    }

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button, [role="button"]').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
