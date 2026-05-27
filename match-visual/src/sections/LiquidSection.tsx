import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

export default function LiquidSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [showHeading, setShowHeading] = useState(false)
  const [showSubtext, setShowSubtext] = useState(false)
  const [showButton, setShowButton] = useState(false)

  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (!video || !video.duration) return
    const pct = video.currentTime / video.duration
    if (pct >= 0.3) setShowHeading(true)
    if (pct >= 0.5) setShowSubtext(true)
    if (pct >= 0.65) setShowButton(true)
  }

  return (
    <section style={{ height: '100vh', position: 'relative', overflow: 'hidden', backgroundColor: '#000' }}>
      {/* Video */}
      <video
        ref={videoRef}
        src="/videos/liquid_metal.mp4"
        autoPlay
        muted
        playsInline
        onTimeUpdate={handleTimeUpdate}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.7) 100%)',
        }}
      />

      {/* Content — bottom left */}
      <div
        style={{
          position: 'absolute',
          bottom: '64px',
          left: '48px',
          zIndex: 10,
        }}
      >
        {/* Label */}
        <p
          style={{
            fontFamily: 'Unbounded, sans-serif',
            fontWeight: 400,
            fontSize: '11px',
            letterSpacing: '0.3em',
            color: 'rgba(255,255,255,0.4)',
            marginBottom: '16px',
          }}
        >
          ГОТОВЫ К НАСТОЯЩЕМУ
        </p>

        {/* Heading */}
        <div style={{ overflow: 'hidden' }}>
          <AnimatePresence>
            {showHeading && (
              <motion.h2
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, ease }}
                style={{
                  fontFamily: 'Unbounded, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(72px, 12vw, 180px)',
                  color: '#E8000D',
                  lineHeight: 1,
                  margin: 0,
                }}
              >
                МЭТЧУ?
              </motion.h2>
            )}
          </AnimatePresence>
        </div>

        {/* Subtext */}
        <AnimatePresence>
          {showSubtext && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              style={{
                fontFamily: 'Unbounded, sans-serif',
                fontWeight: 400,
                fontSize: '16px',
                color: 'rgba(255,255,255,0.7)',
                marginTop: '16px',
              }}
            >
              Создаём контент который{' '}
              <span style={{ color: '#E8000D' }}>продаёт</span>
              . Красиво.
            </motion.p>
          )}
        </AnimatePresence>

        {/* Button */}
        <AnimatePresence>
          {showButton && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              style={{
                marginTop: '32px',
                display: 'block',
                border: '2px solid #FFFFFF',
                borderRadius: '100px',
                padding: '16px 48px',
                color: '#FFFFFF',
                background: 'transparent',
                fontFamily: 'Unbounded, sans-serif',
                fontWeight: 400,
                fontSize: '11px',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'background 300ms, color 300ms',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#FFFFFF'
                e.currentTarget.style.color = '#000000'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = '#FFFFFF'
              }}
            >
              РАССЧИТАТЬ СТОИМОСТЬ
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Top-right label */}
      <span
        style={{
          position: 'absolute',
          top: '40px',
          right: '48px',
          fontFamily: 'Unbounded, sans-serif',
          fontWeight: 400,
          fontSize: '10px',
          letterSpacing: '0.35em',
          color: 'rgba(255,255,255,0.3)',
          zIndex: 10,
        }}
      >
        ЖИДКИЙ МЕТАЛЛ
      </span>
    </section>
  )
}