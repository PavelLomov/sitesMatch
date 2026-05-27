import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'

const ACCENT = '#E8000D'
const UB = "'Unbounded', sans-serif"

// ─── DATA ─────────────────────────────────────────────────────────────────────

const CASES = [
  {
    id: '01', name: 'ВЕБИУМ', role: 'Контент-продакшн',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
  },
  {
    id: '02', name: 'СОБАКА.RU', role: 'Медиапроект',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
  {
    id: '03', name: 'АСКОНА', role: 'Бренд-контент',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
  },
  {
    id: '04', name: 'МОСФИЛЬМ', role: 'Продакшн',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
  },
  {
    id: '05', name: 'DIDENOK', role: 'AI-контент',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
  },
]

const TESTIMONIALS = [
  { name: 'Кирилл', role: 'Продюсер · Психодемия', text: 'Принесли сырые 4-часовые записи вебинаров. Сказали что есть 3 дня. Сложный монтаж, результат превзошёл ожидания.' },
  { name: 'Александра', role: 'Директор по маркетингу', text: 'Пришла с бюджетом, но без понимания. Не стали просто сливать деньги в продакшн — помогли выстроить систему.' },
  { name: 'Игорь Ким', role: 'Психолог · YouTube', text: 'Я эксперт, а не сценарист. Мэтч упаковал мои знания в контент который реально работает на привлечение.' },
  { name: 'Мария', role: 'Основатель бренда', text: 'Работаем уже 2 года. За это время выросли с 0 до 500к подписчиков. Системный подход — это их главная сила.' },
  { name: 'Дмитрий', role: 'CEO · EdTech стартап', text: 'Сдали в срок, учли все правки, не пропадали. Для нас это было важнее всего.' },
]

// ─── SECTION 1: CASES ─────────────────────────────────────────────────────────

type CaseItem = typeof CASES[0]

function CasesSection() {
  const [active, setActive] = useState<CaseItem | null>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  return (
    <section
      onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
      style={{
        background: '#000',
        padding: '120px 5% 80px',
        fontFamily: UB,
        position: 'relative',
      }}
    >
      {/* Heading */}
      <div style={{ marginBottom: '56px', userSelect: 'none' }}>
        <div style={{
          fontSize: 'clamp(3rem,12vw,160px)',
          fontWeight: 900,
          color: '#fff',
          lineHeight: 0.88,
        }}>
          ЧТО МЫ
        </div>
        <div style={{
          fontSize: 'clamp(3rem,12vw,160px)',
          fontWeight: 900,
          color: ACCENT,
          lineHeight: 0.88,
        }}>
          СДЕЛАЛИ
        </div>
      </div>

      {/* List */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        {CASES.map((c) => (
          <div
            key={c.id}
            onMouseEnter={() => setActive(c)}
            onMouseLeave={() => setActive(null)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '28px 0',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              cursor: 'default',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }}>
              <span style={{
                color: ACCENT,
                fontFamily: 'monospace',
                fontSize: '13px',
                minWidth: '28px',
                fontWeight: 400,
              }}>
                {c.id}
              </span>
              <div>
                <div style={{
                  fontSize: 'clamp(2rem,6vw,80px)',
                  fontWeight: 900,
                  color: '#fff',
                  lineHeight: 1,
                }}>
                  {c.name}
                </div>
                <div style={{
                  fontSize: '11px',
                  letterSpacing: '0.2em',
                  color: 'rgba(255,255,255,0.4)',
                  marginTop: '4px',
                  fontWeight: 400,
                  textTransform: 'uppercase',
                }}>
                  {c.role}
                </div>
              </div>
            </div>
            <span style={{
              color: active?.id === c.id ? ACCENT : 'rgba(255,255,255,0.2)',
              fontSize: '26px',
              transition: 'color 0.2s, transform 0.2s',
              transform: active?.id === c.id ? 'translateX(6px)' : 'translateX(0)',
              display: 'inline-block',
            }}>
              →
            </span>
          </div>
        ))}
      </div>

      {/* Floating cursor card (fixed so it tracks viewport position) */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 8 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              left: pos.x + 24,
              top: pos.y - 190,
              width: 280,
              height: 380,
              borderRadius: 16,
              border: '1px solid rgba(255,255,255,0.1)',
              overflow: 'hidden',
              pointerEvents: 'none',
              zIndex: 1000,
            }}
          >
            <img
              src={active.image}
              alt={active.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '48px 16px 16px',
              background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)',
            }}>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#fff', fontFamily: UB }}>
                {active.name}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

// ─── SECTION 2: HERO CARDS ─────────────────────────────────────────────────────

function ProjectCard({
  rotation,
  position,
  floatY,
  floatDuration,
  floatDelay = 0,
  placeholderBg,
  title,
  subtitle,
}: {
  rotation: number
  position: React.CSSProperties
  floatY: number[]
  floatDuration: number
  floatDelay?: number
  placeholderBg: string
  title: string
  subtitle: string
}) {
  return (
    <div style={{ position: 'absolute', ...position, zIndex: 3 }}>
      <motion.div
        animate={{ y: floatY }}
        transition={{ duration: floatDuration, repeat: Infinity, ease: 'easeInOut', delay: floatDelay }}
        style={{
          width: 180,
          height: 240,
          background: '#fff',
          borderRadius: 20,
          boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
          border: '1px solid rgba(0,0,0,0.08)',
          rotate: rotation,
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          position: 'relative',
        }}
      >
        {/* Tape strip */}
        <div style={{
          position: 'absolute',
          top: -8,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 40,
          height: 14,
          background: ACCENT,
          borderRadius: 2,
        }} />
        {/* Placeholder */}
        <div style={{
          flex: 1,
          background: placeholderBg,
          borderRadius: 12,
        }} />
        {/* Labels */}
        <div>
          <div style={{ fontFamily: UB, fontWeight: 700, fontSize: 12, color: '#000' }}>{title}</div>
          <div style={{ fontFamily: UB, fontSize: 10, color: '#999', marginTop: 2 }}>{subtitle}</div>
        </div>
      </motion.div>
    </div>
  )
}

function HeroCardsSection() {
  const lines = [
    { text: 'МЫ', justify: 'flex-start', pl: '8%', pr: '0', color: '#000' },
    { text: 'МЭТЧ', justify: 'center', pl: '0', pr: '0', color: ACCENT },
    { text: 'АГЕНТСТВО', justify: 'flex-end', pl: '0', pr: '8%', color: '#000' },
  ]

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      background: '#fff',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* Headline */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        pointerEvents: 'none',
        userSelect: 'none',
      }}>
        {lines.map(({ text, justify, pl, pr, color }) => (
          <div key={text} style={{ display: 'flex', justifyContent: justify, paddingLeft: pl, paddingRight: pr }}>
            <span style={{
              fontFamily: UB,
              fontWeight: 900,
              fontSize: 'clamp(5rem,15vw,220px)',
              color,
              lineHeight: 0.88,
              display: 'block',
            }}>
              {text}
            </span>
          </div>
        ))}
      </div>

      {/* Card 1 — bottom left */}
      <ProjectCard
        rotation={-8}
        position={{ bottom: '15%', left: '8%' }}
        floatY={[0, -12, 0]}
        floatDuration={4}
        placeholderBg="#f0f0f0"
        title="ВЕБИУМ"
        subtitle="Продакшн"
      />

      {/* Card 2 — top right */}
      <ProjectCard
        rotation={6}
        position={{ top: '10%', right: '8%' }}
        floatY={[0, -16, 0]}
        floatDuration={5}
        floatDelay={1}
        placeholderBg="#e8e8e8"
        title="АСКОНА"
        subtitle="Бренд-контент"
      />

      {/* Bottom bar */}
      <div style={{
        position: 'absolute',
        bottom: 32,
        left: 0,
        right: 0,
        padding: '0 48px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 4,
      }}>
        <span style={{
          fontFamily: UB,
          fontWeight: 400,
          fontSize: 11,
          letterSpacing: '0.15em',
          color: '#999',
        }}>
          300+ ПРОЕКТОВ · 5 СТРАН · 2019
        </span>
        <button style={{
          fontFamily: UB,
          fontSize: 11,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          background: '#000',
          color: '#fff',
          border: 'none',
          borderRadius: 100,
          padding: '12px 32px',
          cursor: 'pointer',
        }}>
          ОСТАВИТЬ ЗАЯВКУ
        </button>
      </div>
    </section>
  )
}

// ─── SECTION 3: TESTIMONIALS ──────────────────────────────────────────────────

type TCard = { name: string; role: string; text: string }

function TestCard({ name, role, text }: TCard) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 16,
      padding: 20,
      width: 220,
      flexShrink: 0,
    }}>
      <p style={{
        fontSize: 13,
        color: 'rgba(255,255,255,0.7)',
        lineHeight: 1.65,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}>
        {text}
      </p>
      <div style={{ marginTop: 12 }}>
        <div style={{ fontFamily: UB, fontWeight: 700, fontSize: 12, color: '#fff' }}>{name}</div>
        <div style={{ fontFamily: UB, fontWeight: 400, fontSize: 10, letterSpacing: '0.1em', color: ACCENT, marginTop: 3 }}>{role}</div>
      </div>
    </div>
  )
}

function MarqueeCol({ items, reverse = false, duration = 30 }: {
  items: TCard[]
  reverse?: boolean
  duration?: number
}) {
  const doubled = [...items, ...items]
  return (
    <div className="marquee-wrap" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 12, flex: '0 0 auto' }}>
      <div
        className="marquee-inner"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          animation: `marquee-up ${duration}s linear infinite`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {doubled.map((item, i) => (
          <TestCard key={i} {...item} />
        ))}
      </div>
    </div>
  )
}

function TestimonialsSection() {
  const cols = [
    [...TESTIMONIALS, ...TESTIMONIALS.slice(0, 2)],
    [...TESTIMONIALS.slice(2), ...TESTIMONIALS.slice(0, 3)],
    [...TESTIMONIALS.slice(1), ...TESTIMONIALS.slice(0, 2)],
    [...TESTIMONIALS, ...TESTIMONIALS.slice(0, 2)],
  ]

  return (
    <section style={{
      background: '#000',
      borderRadius: '40px 40px 0 0',
      marginTop: -40,
      position: 'relative',
      zIndex: 10,
      padding: '100px 40px 120px',
      overflow: 'hidden',
    }}>
      {/* Heading */}
      <h2 style={{
        fontFamily: UB,
        fontWeight: 900,
        fontSize: 'clamp(2rem,8vw,100px)',
        background: 'linear-gradient(180deg, #646973 0%, #ffffff 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        textAlign: 'center',
        marginBottom: 64,
        lineHeight: 1,
        userSelect: 'none',
      }}>
        ГОВОРЯТ КЛИЕНТЫ
      </h2>

      {/* 3D marquee stage */}
      <div style={{ perspective: '300px', overflow: 'hidden', height: 520 }}>
        <div style={{
          transform: 'translateX(-100px) translateY(0px) translateZ(-100px) rotateX(20deg) rotateY(-10deg) rotateZ(20deg)',
          display: 'flex',
          gap: 16,
          height: '100%',
          alignItems: 'flex-start',
        }}>
          {cols.map((col, i) => (
            <MarqueeCol
              key={i}
              items={col}
              reverse={i % 2 === 1}
              duration={28 + i * 5}
            />
          ))}
        </div>
      </div>

      {/* Gradient fades */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5 }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 220, background: 'linear-gradient(to bottom, #000 0%, transparent 100%)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 220, background: 'linear-gradient(to top, #000 0%, transparent 100%)' }} />
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 120, background: 'linear-gradient(to right, #000 0%, transparent 100%)' }} />
        <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: 120, background: 'linear-gradient(to left, #000 0%, transparent 100%)' }} />
      </div>
    </section>
  )
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <main style={{ overflowX: 'hidden' }}>
      <CasesSection />
      <HeroCardsSection />
      <TestimonialsSection />
    </main>
  )
}