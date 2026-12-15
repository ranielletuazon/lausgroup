import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
)

// Fade out the page loader (in index.html) once the page and its fonts are ready.
// It never waits longer than 2.5 seconds, so slow images can't hold the page back.
const hideLoader = () => {
  const loader = document.getElementById('app-loader')
  if (!loader) return
  loader.classList.add('is-hidden')
  setTimeout(() => loader.remove(), 400)
}

Promise.race([
  document.fonts.ready,
  new Promise((resolve) => setTimeout(resolve, 2500)),
]).then(() => requestAnimationFrame(hideLoader))
