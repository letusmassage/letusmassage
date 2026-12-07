/**
 * Pingar IndexNow (Bing, Yandex m.fl.) med sajtens alla adresser, så att ändrat
 * innehåll hämtas på dagar i stället för veckor. ChatGPT och Copilot söker i
 * Bings index. Nyckeln ligger i public/ba5d614b154e8d5c4edb87541018e4a7.txt.
 *
 * Körs automatiskt efter varje lyckad produktionsdeploy på Netlify
 * (plugins/indexnow, onSuccess — då är sajten och nyckelfilen redan ute).
 * Manuellt: `npm run indexnow` (läser dist/sitemap.xml, kräver ett bygge först).
 */
import { readFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const HOST = 'let-us-massage.se'
const KEY = 'ba5d614b154e8d5c4edb87541018e4a7'
const SITEMAP = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'sitemap.xml')

export async function pingIndexNow(log = console.log) {
  let urls
  try {
    const xml = await readFile(SITEMAP, 'utf8')
    urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
  } catch (error) {
    log(`[indexnow] Kunde inte läsa ${SITEMAP}: ${error.message}`)
    return
  }
  if (urls.length === 0) {
    log('[indexnow] Inga adresser i sitemapen — hoppar över.')
    return
  }
  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
    })
    // 200 = mottaget, 202 = mottaget men nyckeln valideras fortfarande.
    if (response.ok) log(`[indexnow] ${urls.length} adresser skickade (HTTP ${response.status}).`)
    else log(`[indexnow] Avvisat: HTTP ${response.status} ${await response.text()}`)
  } catch (error) {
    log(`[indexnow] Kunde inte nå API:et: ${error.message}`)
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  await pingIndexNow()
}
