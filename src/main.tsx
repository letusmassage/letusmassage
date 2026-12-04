import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import i18n from './i18n'
import App from './App.tsx'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Sidorna är förrenderade på svenska (scripts/prerender.mjs). Då tar React över den
// färdiga HTML:en i stället för att rita om den. Har besökaren valt engelska eller
// grekiska, eller är det /admin (som serveras med startsidans fil), stämmer HTML:en
// inte med det som ska visas — då ritas allt om från början.
const prerendered = container.hasChildNodes()
const svenska = (i18n.resolvedLanguage ?? 'sv') === 'sv'
const admin = window.location.pathname.replace(/\/+$/, '') === '/admin'

if (prerendered && svenska && !admin) {
  hydrateRoot(container, app)
} else {
  container.textContent = ''
  createRoot(container).render(app)
}
