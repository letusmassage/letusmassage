// Förrenderingens ingång: byggs med `vite build --ssr` och anropas av
// scripts/prerender.mjs för varje sida, så att HTML:en innehåller rubriker, text och
// länkar redan innan JavaScript körs (sökrobotar och AI-tjänster som inte kör JS).
// Trädet måste vara detsamma som i src/main.tsx, annars misslyckas hydreringen.
import './i18n'
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { AppRoutes } from './App'

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <HelmetProvider context={{}}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  )
}
