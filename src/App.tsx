import Block01 from './components/blocks/AnimBlock01'
import Block04 from './components/blocks/AnimBlock04'
import Block05 from './components/blocks/AnimBlock05'
import Block06 from './components/blocks/AnimBlock06'
import Block07 from './components/blocks/AnimBlock07'
import Block09 from './components/blocks/AnimBlock09'
import Block10 from './components/blocks/AnimBlock10'
import Block11 from './components/blocks/AnimBlock11'
import Block12 from './components/blocks/AnimBlock12'

// Standard wrapper
const s = { width: '100%', overflow: 'hidden', position: 'relative' as const, marginBottom: 80 }

// Wrapper for blocks that use position:fixed internally.
// CSS transform creates a new containing block for fixed descendants,
// so their fixed elements stay within this section instead of covering the viewport.
const sContain = { width: '100%', position: 'relative' as const, marginBottom: 80, transform: 'translateZ(0)' }

export default function App() {
  return (
    <div>
      <div style={s}><Block01 /></div>
      <div style={s}><Block04 /></div>
      <div style={s}><Block05 /></div>
      <div style={s}><Block06 /></div>
      <div style={s}><Block07 /></div>
      <div style={sContain}><Block09 /></div>
      <div style={sContain}><Block10 /></div>
      <div style={s}><Block11 /></div>
      <div style={s}><Block12 /></div>
    </div>
  )
}
