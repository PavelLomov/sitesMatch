import './App.css'
import CameraSection from './sections/CameraSection'
import MetalSection from './sections/MetalSection'
import LiquidSection from './sections/LiquidSection'
import RoseSection from './sections/RoseSection'
import TextSection from './sections/TextSection'

function App() {
  return (
    <main style={{ overflowX: 'hidden', fontFamily: 'Unbounded, sans-serif' }}>
      <CameraSection />
      <MetalSection />
      <LiquidSection />
      <RoseSection />
      <TextSection />
    </main>
  )
}

export default App