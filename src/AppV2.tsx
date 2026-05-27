import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import './AppV2.css'

const SLIDES = [
  { label: 'Brand Identity',  color: '#1a1a2e', num: '01' },
  { label: 'Motion Design',   color: '#16213e', num: '02' },
  { label: 'Web Experience',  color: '#0f3460', num: '03' },
  { label: 'Campaign',        color: '#533483', num: '04' },
  { label: 'Documentary',     color: '#2b2d42', num: '05' },
]
const N = SLIDES.length
const ANGLE_GAP = 36          // degrees between slides on the arc
const RADIUS_VW  = 55         // vw units — radius of the circular arc
const CURVE_DEG  = 18         // max Y-rotation on each card (curved screen illusion)

// wrap index into [0, N)
const wrap = (i: number) => ((i % N) + N) % N

export default function AppV2() {
  const trackRef   = useRef<HTMLDivElement>(null)
  const cursorRef  = useRef<HTMLDivElement>(null)
  const titleRef   = useRef<HTMLDivElement>(null)
  const idxRef     = useRef(0)                    // current float index
  const velRef     = useRef(0)
  const rafRef     = useRef(0)
  const animRef    = useRef(false)
  const mousePos   = useRef({ x: -200, y: -200 })
  const cursorCur  = useRef({ x: -200, y: -200 })
  const camRot     = useRef({ x: 0, y: 0 })      // camera tilt from mouse
  const isDragRef  = useRef(false)
  const dragStart  = useRef(0)
  const dragBase   = useRef(0)
  const [active, setActive] = useState(0)

  // ── build slides DOM ──────────────────────────────────────────────────────
  const cards = useRef<HTMLDivElement[]>([])

  // ── position all cards from current float index ───────────────────────────
  const layout = useCallback((fi: number, moveDiff = 0) => {
    const track = trackRef.current
    if (!track) return

    const dragPower = Math.min(1, Math.abs(moveDiff) / 3)
    const radiusMul = 1 + 0.4 * dragPower         // arc expands when dragging
    const radius    = RADIUS_VW * radiusMul

    cards.current.forEach((card, i) => {
      let sd = i - fi
      // wrap to [-N/2, N/2]
      while (sd >  N / 2) sd -= N
      while (sd < -N / 2) sd += N

      const angleDeg  = sd * ANGLE_GAP
      const angleRad  = (angleDeg * Math.PI) / 180
      // circular arc: X = sin(angle)*radius, Z = cos(angle)*radius - radius
      const x   = Math.sin(angleRad) * radius   // in vw
      const z   = (Math.cos(angleRad) - 1) * radius * 0.6  // negative = behind

      // card's own Y-rotation to face centre
      const rotY  = -angleDeg
      // extra curve deformation: edges of each card tilt in Z
      const curveDeg = CURVE_DEG * Math.min(1, Math.abs(sd)) * Math.sign(sd)

      // blur + opacity for distant slides
      const dist  = Math.abs(sd)
      const blur  = dist * 3 * (1 + dragPower)
      const opacity = Math.max(0.15, 1 - 0.5 * dist)
      const scale = 1 - Math.sin(Math.PI * 0.5 * dist * 0.05)

      // z-index: centre card on top
      const zIndex = Math.round(10 - dist * 2)

      gsap.set(card, {
        x: `${x}vw`,
        z: `${z}vw`,
        rotationY: rotY + camRot.current.y * 5,
        rotationX: camRot.current.x * 5,
        scale,
        filter: `blur(${blur}px)`,
        opacity,
        zIndex,
        immediateRender: true,
      })

      // inner "screen curve": each card's face tilts
      const inner = card.querySelector<HTMLDivElement>('.v2-card-inner')
      if (inner) {
        gsap.set(inner, {
          rotationY: curveDeg * (0.3 + 0.7 * dragPower),
          immediateRender: true,
        })
      }
    })

    // tilt whole track with mouse
    if (track) {
      gsap.set(track, {
        rotationX: camRot.current.x * 3,
        rotationY: camRot.current.y * 2,
        immediateRender: true,
      })
    }
  }, [])

  // ── animation loop ─────────────────────────────────────────────────────────
  const startLoop = useCallback(() => {
    if (animRef.current) return
    animRef.current = true
    let last = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now

      velRef.current *= Math.pow(0.8, dt * 60)
      idxRef.current += velRef.current * dt

      layout(idxRef.current, velRef.current)

      const ai = wrap(Math.round(idxRef.current))
      setActive(ai)

      if (Math.abs(velRef.current) > 0.001) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        velRef.current = 0
        layout(idxRef.current, 0)
        animRef.current = false
      }
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [layout])

  // ── scroll ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      velRef.current += e.deltaY * 0.004
      velRef.current = Math.max(-4, Math.min(4, velRef.current))
      startLoop()
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [startLoop])

  // ── drag ───────────────────────────────────────────────────────────────────
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      isDragRef.current = true
      dragStart.current = e.clientX
      dragBase.current  = idxRef.current
      cancelAnimationFrame(rafRef.current)
      animRef.current = false
    }
    const onMove = (e: PointerEvent) => {
      if (!isDragRef.current) return
      const dx  = e.clientX - dragStart.current
      const nfi = dragBase.current - dx / (window.innerWidth / 6)
      const diff = nfi - idxRef.current
      idxRef.current = nfi
      layout(nfi, diff * 60)
      setActive(wrap(Math.round(nfi)))
    }
    const onUp = () => { isDragRef.current = false }
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup',   onUp)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup',   onUp)
    }
  }, [layout])

  // ── mouse parallax ─────────────────────────────────────────────────────────
  useEffect(() => {
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t
    let raf2 = 0
    const onMove = (e: MouseEvent) => {
      mousePos.current.x = (e.clientX / window.innerWidth)  * 2 - 1
      mousePos.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const tick = () => {
      const lf = 0.05
      camRot.current.x = lerp(camRot.current.x, mousePos.current.y * -1, lf)
      camRot.current.y = lerp(camRot.current.y, mousePos.current.x,      lf)
      // passive re-layout only if not already animating
      if (!animRef.current && !isDragRef.current) layout(idxRef.current, 0)
      // cursor
      if (cursorRef.current) {
        cursorCur.current.x = lerp(cursorCur.current.x, mousePos.current.x, 0.12)
        cursorCur.current.y = lerp(cursorCur.current.y, mousePos.current.y, 0.12)
        const cx = (cursorCur.current.x * 0.5 + 0.5) * window.innerWidth
        const cy = (cursorCur.current.y * 0.5 + 0.5) * window.innerHeight
        cursorRef.current.style.transform = `translate(${cx - 9}px, ${cy - 9}px)`
      }
      raf2 = requestAnimationFrame(tick)
    }
    window.addEventListener('mousemove', onMove)
    raf2 = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf2)
    }
  }, [layout])

  // ── initial layout ─────────────────────────────────────────────────────────
  useEffect(() => {
    layout(0, 0)
  }, [layout])

  // ── nav buttons ────────────────────────────────────────────────────────────
  const go = (dir: number) => {
    velRef.current += dir * 1.5
    startLoop()
  }

  return (
    <div className="v2-root">
      {/* 3D stage */}
      <div className="v2-stage">
        <div className="v2-track" ref={trackRef}>
          {SLIDES.map((s, i) => (
            <div
              key={i}
              className="v2-card"
              ref={el => { if (el) cards.current[i] = el }}
              style={{ background: s.color }}
            >
              <div className="v2-card-inner">
                <div className="v2-card-grid" />
                <span className="v2-card-num">{s.num}</span>
                <span className="v2-card-label">{s.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* vignette */}
      <div className="v2-vignette" />

      {/* title */}
      <div className="v2-title-wrap">
        <div
          className="v2-title-track"
          ref={titleRef}
          style={{ transform: `translateY(${-active * 3.5}rem)` }}
        >
          {SLIDES.map((s, i) => (
            <div key={i} className="v2-title-item">{s.label}</div>
          ))}
        </div>
      </div>

      {/* nav */}
      <nav className="v2-nav">
        <button onClick={() => go(-1)} aria-label="prev">
          <svg viewBox="0 0 14 14"><path d="M9 1 3 7l6 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
        </button>
        <span className="v2-nav-idx">
          <b>{String(active + 1).padStart(2,'0')}</b>
          <span className="v2-sep">/</span>
          {String(N).padStart(2,'0')}
        </span>
        <button onClick={() => go(1)} aria-label="next">
          <svg viewBox="0 0 14 14"><path d="M5 1l6 6-6 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
        </button>
      </nav>

      <div className="v2-hint">Scroll or drag · <a href="/">WebGL version →</a></div>

      {/* cursor */}
      <div className="v2-cursor" ref={cursorRef} />
    </div>
  )
}
