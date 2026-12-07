// Netlify-tillägg: meddelar Bing m.fl. via IndexNow efter varje lyckad
// produktionsdeploy. Får aldrig fälla en deploy — fel skrivs bara i loggen.
import { pingIndexNow } from '../../scripts/indexnow.mjs'

export const onSuccess = async () => {
  if (process.env.CONTEXT !== 'production') {
    console.log('[indexnow] Hoppar över (inte produktion).')
    return
  }
  await pingIndexNow()
}
