# Semrush — let-us-massage.se, 4/12 2026

Hämtat under Pauls provperiod (Semrush, databas Sverige, skrivbord). Positionerna är Semrushs
egna stickprov; Search Console kan visa annat. Provperioden är uppsagd — inget mer går att hämta.

## 1. Läget

| Mått | Värde |
|---|---|
| Authority Score | 9 (låg) |
| Organisk trafik (Semrush uppskattning) | 91/mån, −80 % mot förra mätningen |
| Sökord i topp 100 | 69 |
| Refererande domäner | 227 (de flesta automatiskt skräp) |
| AI-synlighet | 14; nämnd 3 gånger (ChatGPT 1, AI Overview 2), 4 citerade sidor |

## 2. Sökorden sajten syns på (urval)

Position · volym/mån · svårighet (KD 0–100).

| Sökord | Pos | Volym | KD | Sida |
|---|---|---|---|---|
| massage lund | 5 | 2 400 | 22 | / |
| massage i lund | 11 | 320 | 19 | / |
| lund massage | 16 | 170 | 18 | / |
| billig massage lund | 13 | 30 | 12 | / |
| triggerpunkter nacke yrsel | 4 | 210 | 28 | /artiklar/stillasittande-arbete-nack-och-rygg-lund/ |
| myofasciell | 5 | 140 | 10 | /metoder/myofascial-release/ |
| triggerpunkter under foten | 20 | 720 | 14 | triggerpunktsartikeln |
| triggerpunkter schema | 14 | 590 | 13 | triggerpunktsartikeln |
| muskelknutor | 28 | 590 | 11 | triggerpunktsartikeln |
| triggerpunkter nacke | 51 | 480 | 7 | triggerpunktsartikeln |
| muskelknut | 34 | 480 | 10 | triggerpunktsartikeln |
| deep tissue massage | 25 | 480 | 20 | /artiklar/deep-tissue-vs-svensk-massage/ |
| presentkort massage | 52 | 390 | 17 | /presentkort/ |
| friskvårdsbidrag lunds universitet | 15 | 30 | 20 | /artiklar/friskvardsbidrag-massage-lund/ |
| lymfmassage lund | 27 | 90 | 19 | / |
| terapeutisk massage | 15 | 50 | 15 | klassisk-vs-massageterapi |

**Läsning:** "massage lund" på plats 5 är det som ger trafiken. Triggerpunktsartikeln syns på ett
tjugotal ord, men nästan alla långt ned (plats 14–55) — lätta ord (KD 7–14) med volym. Den är sajtens
största outnyttjade tillgång.

## 3. Konkurrenterna och sökordsgapet

Närmaste organiska konkurrenter (andel gemensamma ord): dinkroppilund.info 40 %,
lundsmassagecenter.se 34 %, jackythaimassage.se 29 %, danaspa.se 29 %, kodknad.se 23 %.

Gap mot dinkroppilund.info, lundsmassagecenter.se, danaspa.se och kodknad.se: inget ord där alla
rankar och let-us-massage.se saknas ("missing" = 0). 133 ord där någon av dem rankar men inte
let-us-massage.se. De som passar en massageterapeut i Lund:

| Sökord | Volym | KD | Vem rankar |
|---|---|---|---|
| bindvävsmassage | 1 900 | 18 | lundsmassagecenter 44 |
| fascia behandling | 1 900 | 11 | kodknad 21 |
| fascia massage | 720 | 13 | kodknad 4 |
| massage för axlar och nacke | 320 | 18 | kodknad 36 |
| fascia svenska | 260 | 18 | kodknad 10 |
| bindvävsmassage hemma | 210 | 8 | lundsmassagecenter 28 |
| ryggskott massage | 210 | 11 | kodknad 1 |
| ryggskott övningar / egenvård | 1 300 / 320 | 13 / 20 | kodknad |
| skatteverket friskvårdsbidrag | 1 900 | 15 | kodknad 39 |

Utelämnat: thaimassage, spa, kiropraktor, naprapat, tantra/erotisk och konkurrenternas namn.

**Förslag:** en artikel om bindvävsmassage/fascia (kopplad till /metoder/myofascial-release/) och
en om ryggskott och massage. Friskvårdsartikeln kan nämna Skatteverkets regler tydligare i rubrik och
inledning — den syns i dag bara på "friskvårdsbidrag lunds universitet".

## 4. Länkar

Backlink Gap mot samma fyra: av 410 domäner är nästan alla automatiskt skräp (.sbs, .monster, .xyz).
Riktiga kataloger som länkar till minst en av konkurrenterna, högst Authority Score först:

| Domän | AS | Typ |
|---|---|---|
| hitta.se | 76 | företagskatalog (profilen finns — kolla att webbadressen står med) |
| hemsida.eu | 31 | wellness-katalog |
| thaimassageguiden.se | 25 | massagekatalog |
| 118100.se / 118700.se | 24 / 11 | nummerupplysning |
| bestsalons.com | 17 | salongskatalog |
| allbiz.se | 10 | företagskatalog |

## 5. Sajtgranskning (Site Audit)

Hälsa 95 %, AI-sökhälsa 89 %, 0 fel, 3 varningar — men **bara 5 sidor genomsökta av 22**.

Orsaken är fas 3 i `plan-2026-10-seo.md`, fortfarande ogjord: varje förrenderad sida skickar en tom
`<body>` (`<div id="root"></div>`). Kontrollerat 4/12 med curl: startsidan har ingen H1, ingen
brödtext och inga interna länkar i HTML:en; samma på /presentkort/ och triggerpunktsartikeln. Semrush
renderar inte JavaScript och hittar därför inga länkar att följa. Varningarna ("H1 saknas", "för få
ord", "låg text/HTML-andel") är samma sak.

Google renderar JavaScript och ser sidorna. **Bing gör det sämre — och Bing är källan för ChatGPT:s
och Copilots webbsök**; andra AI-sökrobotar (GPTBot, ClaudeBot, PerplexityBot) kör inte JavaScript
alls. Fas 3 är därför det tekniskt viktigaste som återstår.

Notiser: llms.txt saknas.
