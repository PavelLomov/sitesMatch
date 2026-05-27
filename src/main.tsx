import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import AppV2 from './AppV2.tsx'
import MinimalistHeroDemo from './MinimalistHeroDemo.tsx'
import { TextRevealDemo } from './components/ui/text-reveal-demo.tsx'
import ZoomParallaxDemo from './ZoomParallaxDemo.tsx'
import ScrollVideoDemo from './scroll-video-demo.tsx'

function Root() {
  const path = window.location.pathname
  if (path.startsWith('/v2')) return <AppV2 />
  if (path.startsWith('/hero')) return <MinimalistHeroDemo />
  if (path.startsWith('/text-reveal')) return <TextRevealDemo />
  if (path.startsWith('/zoom')) return <ZoomParallaxDemo />
  if (path.startsWith('/scroll-video')) return <ScrollVideoDemo />
  return <App />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
