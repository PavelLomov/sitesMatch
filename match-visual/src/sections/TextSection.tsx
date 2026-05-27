import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const ROWS = [
  { text: 'ВИДЕОПРОДАКШН', num: '01', tag: 'Видео' },
  { text: 'КОНТЕНТ-СТРАТЕГИЯ', num: '02', tag: 'Стратегия' },
  { text: 'ДИСТРИБУЦИЯ', num: '03', tag: 'Диджитал' },
  { text: 'МОНТАЖ И ЦВЕТ', num: '04', tag: 'Монтаж' },
  { text: 'AI-КОНТЕНТ', num: '05', tag: 'AI' },
]

function ServiceRow({
  row,
  index,
  textRef,
}: {
  row: (typeof ROWS)[0]
  index: number
  textRef: (el: HTMLDivElement | null) => void
}) {
  const rowRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const isVisible = useInView(rowRef, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={rowRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        padding: '14px 48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Flood fill from left */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: '#000',
          width: hovered ? '100%' : '0%',
          transition: 'width 400ms ease',
          zIndex: 0,
        }}
      />

      {/* Row text (moved by scroll via ref) */}
      <div ref={textRef} style={{ position: 'relative', zIndex: 1 }}>
        <span
          style={{
            fontFamily: 'Unbounded, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(48px, 8vw, 120px)',
            color: hovered ? '#FFFFFF' : '#000',
            whiteSpace: 'nowrap',
            letterSpacing: '-0.03em',
            transition: 'color 300ms',
            display: 'block',
          }}
        >
          {row.text}
        </span>
      </div>

      {/* Right: number + tag */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          position: 'relative',
          zIndex: 1,
          flexShrink: 0,
          marginLeft: '24px',
        }}
      >
        <span
          style={{
            fontFamily: 'Unbounded, sans-serif',
            fontSize: '11px',
            color: hovered ? '#E8000D' : '#999',
            transition: 'color 300ms',
          }}
        >
          {row.num}
        </span>
        <span
          style={{
            border: `1px solid ${hovered ? '#E8000D' : 'rgba(0,0,0,0.15)'}`,
            borderRadius: '100px',
            padding: '4px 16px',
            fontFamily: 'Unbounded, sans-serif',
            fontSize: '10px',
            color: hovered ? '#E8000D' : '#666',
            transition: 'border-color 300ms, color 300ms',
            whiteSpace: 'nowrap',
          }}
        >
          {row.tag}
        </span>
      </div>
    </motion.div>
  )
}

export default function TextSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const textRefs = useRef<(HTMLDivElement | null)[]>([])
  const lineRef = useRef<HTMLDivElement>(null)
  const lineVisible = useInView(lineRef as React.RefObject<Element>, { once: true })

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const sectionTop = el.getBoundingClientRect().top + window.scrollY
      const offset = (window.scrollY - sectionTop) * 0.35
      textRefs.current.forEach((ref, i) => {
        if (!ref) return
        const dir = i % 2 === 0 ? -1 : 1
        ref.style.transform = `translateX(${dir * offset}px)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{ backgroundColor: '#FFFFFF', overflow: 'hidden', padding: 0 }}
    >
      {/* Top red line */}
      <div ref={lineRef} style={{ width: '100%', height: '3px', overflow: 'hidden' }}>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={lineVisible ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ height: '100%', background: '#E8000D', transformOrigin: 'left' }}
        />
      </div>

      {/* Label */}
      <p
        style={{
          fontFamily: 'Unbounded, sans-serif',
          fontSize: '10px',
          letterSpacing: '0.35em',
          color: '#999',
          padding: '40px 48px 16px',
        }}
      >
        НАШИ УСЛУГИ
      </p>

      {/* Service rows */}
      {ROWS.map((row, i) => (
        <ServiceRow
          key={row.num}
          row={row}
          index={i}
          textRef={el => { textRefs.current[i] = el }}
        />
      ))}
    </section>
  )
}