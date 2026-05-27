import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'

const SERVICES = [
  { id: '01', name: 'СТРАТЕГИЯ', desc: 'Анализируем рынок и аудиторию. Строим контент-систему под ваши цели и бюджет.' },
  { id: '02', name: 'ПРОДАКШН', desc: 'Полный цикл съёмки. Сценарий, локация, команда, оборудование — всё на нашей стороне.' },
  { id: '03', name: 'МОНТАЖ', desc: 'Монтаж, цветокоррекция, звук. Сдаём в срок без правок по кругу.' },
  { id: '04', name: 'ДИСТРИБУЦИЯ', desc: 'Запускаем контент в нужных каналах. Отслеживаем каждый показатель.' },
  { id: '05', name: 'AI-КОНТЕНТ', desc: 'Производим контент с ИИ в 3 раза быстрее. Без потери качества.' },
]

export default function MetalSection() {
  const [activeId, setActiveId] = useState('01')
  const [isHovering, setIsHovering] = useState(false)
  const [cursorVisible, setCursorVisible] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const cursorX = useMotionValue(-500)
  const cursorY = useMotionValue(-500)
  const springX = useSpring(cursorX, { damping: 20, stiffness: 150 })
  const springY = useSpring(cursorY, { damping: 20, stiffness: 150 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 140)
      cursorY.set(e.clientY - 190)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [cursorX, cursorY])

  useEffect(() => {
    if (isHovering) {
      if (timerRef.current) clearInterval(timerRef.current)
      return
    }
    timerRef.current = setInterval(() => {
      setActiveId(prev => {
        const idx = SERVICES.findIndex(s => s.id === prev)
        return SERVICES[(idx + 1) % SERVICES.length].id
      })
    }, 3000)
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [isHovering])

  const active = SERVICES.find(s => s.id === activeId)!

  return (
    <section style={{ height: '100vh', position: 'relative', overflow: 'hidden', backgroundColor: '#000' }}>
      {/* Video */}
      <video
        src="/videos/metal_abstract.mp4"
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
          opacity: 0.6,
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} />

      {/* Left panel */}
      <div
        style={{
          position: 'absolute',
          left: '48px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <span
          style={{
            fontFamily: 'Unbounded, sans-serif',
            fontSize: '10px',
            letterSpacing: '0.35em',
            color: 'rgba(255,255,255,0.3)',
            marginBottom: '32px',
            display: 'block',
          }}
        >
          ЧТО МЫ ДЕЛАЕМ
        </span>

        {SERVICES.map(svc => {
          const isActive = svc.id === activeId
          return (
            <div
              key={svc.id}
              onMouseEnter={() => { setActiveId(svc.id); setIsHovering(true); setCursorVisible(true) }}
              onMouseLeave={() => { setIsHovering(false); setCursorVisible(false) }}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '24px',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                paddingTop: '16px',
                paddingBottom: '16px',
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  fontFamily: 'Unbounded, sans-serif',
                  fontSize: '11px',
                  color: '#E8000D',
                  flexShrink: 0,
                }}
              >
                {svc.id}
              </span>
              <span
                style={{
                  fontFamily: 'Unbounded, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(32px, 4vw, 60px)',
                  color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.2)',
                  transition: 'color 300ms, transform 300ms',
                  transform: isActive ? 'translateX(8px)' : 'translateX(0)',
                  display: 'block',
                  lineHeight: 1,
                }}
              >
                {svc.name}
              </span>
            </div>
          )
        })}
      </div>

      {/* Right panel */}
      <div
        style={{
          position: 'absolute',
          right: '48px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          maxWidth: '300px',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.p
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            style={{
              fontFamily: 'Unbounded, sans-serif',
              fontWeight: 400,
              fontSize: '15px',
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.65)',
            }}
          >
            {active.desc}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Floating cursor card */}
      <AnimatePresence>
        {cursorVisible && (
          <motion.div
            initial={{ scale: 0.5, filter: 'blur(10px)', opacity: 0 }}
            animate={{ scale: 1, filter: 'blur(0px)', opacity: 1 }}
            exit={{ scale: 0.5, filter: 'blur(10px)', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            style={{
              position: 'fixed',
              left: 0,
              top: 0,
              x: springX,
              y: springY,
              width: '280px',
              height: '380px',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(30,30,30,0.9)',
              pointerEvents: 'none',
              zIndex: 50,
            }}
          />
        )}
      </AnimatePresence>
    </section>
  )
}