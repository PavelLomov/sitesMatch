import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

export default function CameraSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [coverHeight, setCoverHeight] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      // cover starts when section top reaches viewport top
      const progress = Math.max(0, Math.min(1, -rect.top / vh))
      setCoverHeight(progress * 100)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const lineVariants = {
    hidden: { y: '110%' },
    visible: (i: number) => ({
      y: '0%',
      transition: { duration: 0.9, ease, delay: i * 0.25 },
    }),
  }

  return (
    <section
      ref={sectionRef}
      style={{ height: '100vh', position: 'relative', overflow: 'hidden' }}
    >
      {/* Video background */}
      <video
        src="/videos/camera_set.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      {/* Black cover — scroll out mechanic */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: '#000000',
          zIndex: 20,
          height: `${coverHeight}%`,
        }}
      />

      {/* Top-left label */}
      <span
        style={{
          position: 'absolute',
          top: '40px',
          left: '48px',
          fontFamily: 'Unbounded, sans-serif',
          fontSize: '10px',
          letterSpacing: '0.35em',
          color: 'rgba(255,255,255,0.5)',
          zIndex: 10,
        }}
      >
        МЫ СОЗДАЁМ
      </span>

      {/* Center text */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          zIndex: 10,
        }}
      >
        {[
          { text: 'СНИМАЕМ', color: '#FFFFFF' },
          { text: 'МОНТИРУЕМ', color: '#E8000D' },
          { text: 'ПУБЛИКУЕМ', color: '#FFFFFF' },
        ].map((line, i) => (
          <div key={line.text} style={{ overflow: 'hidden' }}>
            <motion.div
              custom={i}
              variants={lineVariants}
              initial="hidden"
              animate="visible"
              style={{
                fontFamily: 'Unbounded, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(56px, 9vw, 130px)',
                color: line.color,
                lineHeight: 1.05,
                whiteSpace: 'nowrap',
              }}
            >
              {line.text}
            </motion.div>
          </div>
        ))}
      </div>

      {/* Bottom-right label */}
      <span
        style={{
          position: 'absolute',
          bottom: '40px',
          right: '48px',
          fontFamily: 'Unbounded, sans-serif',
          fontWeight: 400,
          fontSize: '11px',
          letterSpacing: '0.2em',
          color: 'rgba(255,255,255,0.5)',
          zIndex: 10,
        }}
      >
        КОНТЕНТ КОТОРЫЙ РАБОТАЕТ
      </span>
    </section>
  )
}