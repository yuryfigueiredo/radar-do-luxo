/**
 * ==============================================================================
 * 💎 RADAR DO LUXO — CENTRAL DE PAUTAS QUENTES (HOT FEEDS 24H)
 * ==============================================================================
 * Feeds curados das principais fontes internacionais de luxo e patrimônio:
 * - Robb Report (Motors, Watches, Marine, Aviation, Real Estate, Art)
 * - Forbes Money & Bilionários (Grandes Fortunas & Capital Soberano)
 * - Hodinkee & Monochrome (Alta Relojoaria & Independents)
 * - RM Sotheby's & Christie's (Leilões Recordes & Arte Colecionável)
 * - Architectural Digest & Dezeen (Mansões & Brutalismo)
 * - Boat International (Megaiates & Estaleiros)
 *
 * Cada pauta possui validade de 24 horas a partir da detecção.
 * O usuário ou robô pode com 1 clique: [ ✦ Importar & Redigir com IA ]
 * ==============================================================================
 */

import { calculateEditorialScore } from '../services/rankingEngine.js';

export const INITIAL_HOT_PAUTAS = [
  {
    "id": "pauta-live-destinos-mx3lffy8-ivzj",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Abandoned $50M Superyacht PHI Is a \"Ticking Time Bomb\" - autoevolution",
    "suggestedHook": "Náutica de Elite: Abandoned $50M Superiate PHI Is a \"Ticking Time Bomb\"",
    "summary": "Abandoned $50M Superyacht PHI Is a \"Ticking Time Bomb\" autoevolution",
    "sourceUrl": "https://news.google.com/rss/articles/CBMinwFBVV95cUxOSVFUOXVPdmhqSFBoZEh0eUdUTGZhQktNdzRXQVZndE5aMjM3SDZSV2xzN1Q3LUN5aUY0MHBQQVNOUkhpdkxPaFJWMXd5ZHpMWGxZcllUc2p1MUpnRGFtNE1nSVZBbzV6VTMwOE5IbUxGRHlMX0N1TzQ1Zmh2Y2RVbnhfVjZ6b3Viclk1TVBkRmhtVkc0aUQ4bnhrZDhvdUU?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:18.176Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1783344422200-a5493824bcb9?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-destinos-mx3lfg0v-8rlr",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Walmart pays $14 an hour, but Japanese billionaire and space traveller Yusaku Maezawa offers just $10 to assistants who will clean his mansions, walk his dog and travel with him, and 2,511 excited aspirants still applied to join his $500 million superyacht - Luxurylaunches",
    "suggestedHook": "Walmart pays $14 an hour, but Japanese billionaire and space traveller Yusaku Maezawa offers just $10 to assistants who will clean his mansions, walk his dog and travel with him, and 2,511 excited aspirants still applied to join his $500 million Superiate",
    "summary": "Walmart pays $14 an hour, but Japanese billionaire and space traveller Yusaku Maezawa offers just $10 to assistants who will clean his mansions, walk his dog and travel with him, and 2,511 excited aspirants still applied to join his $500 million superyacht Luxurylaunches",
    "sourceUrl": "https://news.google.com/rss/articles/CBMihwFBVV95cUxORWJMeEo4SE9ablVxZzFmX2JlUWNlRWFpYXhyb1ZQRWJDTVVoNUJtYWM4RVg3UlV1M2dtYUhKanhXVlZKVEdfTS1WSVVDWXFJem9RNjc1Vi1nUEZtS19OSkZRM2tuSlJURUtJN1VXRHYtTDQ5ZEJRQ0NqOTNfNXk2VmJOSFM4cFk?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:18.271Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1621277224630-81d9af65e40c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx3lfflh-c40v",
    "source": "Robb Report Global",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Porsche’s One-of-a-Kind ‘Project Gold’ 911 Could Fetch $4 Million at Auction",
    "suggestedHook": "Hipercarros: Porsche’s One-of-a-Kind ‘Project Gold’ 911 Could Fetch $4 Million at Auction",
    "summary": "RM Sotheby’s is offering the last air-cooled example of the 911, which was built 20 years after production of the 993 generation ended.",
    "sourceUrl": "https://robbreport.com/motors/cars/porsche-project-gold-911-rm-sotheys-auction-1238867301/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:17.717Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/11/Porsche-Project-Gold-911-opener.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx3lfftc-xc9x",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Sleek Bugatti Four-Door Sedan Joins the Tourbillon Across Imagination Land, and It's Not Electric - autoevolution",
    "suggestedHook": "Bugatti Tourbillon: O V16 Híbrido de 1.800 cv com Instrumentação Suíça Analisado em Telemetria de Pista",
    "summary": "A lenda de Molsheim substitui o mítico bloco W16 por um V16 aspirado de 8.3L associado a três motores elétricos e instrumentação mecânica de titânio puro.",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi2wFBVV95cUxPTnlOUk9EOWFPUDVGeXNoUTVFc0NGZ0FPMklEcUxHTGpHUUk0TmgxUG5JbHBmbEtzbXRqc2g0Q3VWQ29mZV90ZFlCTVlINGRSRndZdnFNVnpvNmFqdk1ZanVhcnhZNC03aFdackVFT0IySDFTemNwSzFIaU9mVUk3LUZycmZNNmVFeEJjZjVPWXV4SWRyUjV3UGRoY3F6ZDRUVU9ILXJIYjI4YkxVbTdXWDVEekd0bUZtTmNSZUR5UGdYQ2x6S1ZuaVFEa0JIWFI3a1ZXSk9ieFRRNU0?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:18.000Z",
    "validityHours": 24,
    "specsPreview": {
      "propulsao": "V16 8.3L Nat. Aspirado + 3 Motores Elétricos",
      "potencia": "1.800 cv combinados (9.000 RPM)",
      "painel": "Instrumentação esqueletizada em titânio e safira",
      "aceleracao": "0-100 km/h em 2,0s (V-Max 445 km/h)"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1635488591151-c7a12939669b?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx3lfg3m-40zi",
    "source": "Google News Superyachts",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "SRI Global Wins Auction for The Italian Sea Group - Megayacht News",
    "suggestedHook": "Patrimônio & Leilões: SRI Global Wins Auction for The Italian Sea Group",
    "summary": "SRI Global Wins Auction for The Italian Sea Group Megayacht News",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiggFBVV95cUxNc1JLSDVLdFRta1VGMnAySmNCQnRKZVAtcl9faGNUZjBNN0F5NENHbjN5WUV5TllMMnlocHM4amp6cHIwWEFqdThCcmZwYThaQ1VRNlE4UlJsOEsxel9iVU1pengxbjlfUXBOYkVDdDViVHc3amVIcDNwbTlJZHVvWm9B?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:18.370Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1562281302-809108fd533c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx3lffqn-hnzk",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "New Alpine A110 is targeting Ferrari & Porsche-level driving dynamics - The Supercar Blog",
    "suggestedHook": "Hipercarros: New Alpine A110 is targeting Ferrari & Porsche-level driving dynamics",
    "summary": "New Alpine A110 is targeting Ferrari & Porsche-level driving dynamics The Supercar Blog",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiogFBVV95cUxPa3o5bHg5bzRxQW1rRk1fZXNkb21XUW5QTXBYakNIcUlzU2tWeHJ6WFRZcXpBZ1Y3bTFhTUVhSHdNYUxTSWo1REFuQ3lQWTFOVGJsVUZXbjlGZUpiRDVsMWhibm04TWYxeDdjWEh2bmdVYTJ5a2pJaHNzUkl6ay1fbjktMXdmaFJfUHZHOGFoY2xJVnJLaFdLRExRejlYWDBFVUE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:17.903Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx3lfgcz-zqm5",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Under-40 Collectors Drive Hong Kong Jewelry Auction Records - Wisevoter",
    "suggestedHook": "Patrimônio & Leilões: Under-40 Collectors Drive Hong Kong Jewelry Auction Records",
    "summary": "Under-40 Collectors Drive Hong Kong Jewelry Auction Records Wisevoter",
    "sourceUrl": "https://news.google.com/rss/articles/CBMijgFBVV95cUxQUkoxTURlXzIxZHFFZDdCS204b3NRSmswYnpBMGxLU0NYTExBNVNhbWZIM3REdUREMThCWEJmOUpHYUE2cFB1UjBMN2J4ZGJPdGhFX2lreE5mbjVPazMxaGFoN0V1UkxIYUN3QkVPbUthYlRlOC1MS3QwU3NFQkZ5OUQzNlRNb2V0cGxsVi1B?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:18.707Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx3lfflb-9dhy",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "This $100 Million Palm Beach Mansion Brings Regency Style to the Waterfront",
    "suggestedHook": "Patrimônio & Leilões: This $100 Million Palm Beach Mansão Brings Regency Style to the Waterfront",
    "summary": "The 10,000-square-foot mansion was originally designed in the 1950s by influential architect Marion Sims Wyeth.",
    "sourceUrl": "https://robbreport.com/shelter/homes-for-sale/waterfront-mansion-palm-beach-estate-section-for-sale-1238858516/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:17.711Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/11/200ViaPalma_FI.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-estilo-mx3lffow-ag2t",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta-Costura",
    "badgeColor": "border-rose-500/40 text-rose-400 bg-rose-500/10",
    "category": "Alta-Costura",
    "categorySlug": "estilo",
    "authorSlug": "clara-meirelles",
    "rankingScore": 82,
    "rankingTier": "B",
    "originalTitle": "Introducing – The Lyrical Slim d’Hermès Sous le Charme d’Orphée",
    "suggestedHook": "Apresentação: The Lyrical Slim d’Hermès Sous le Charme d’Orphée",
    "summary": "Characterised by impeccable artisanship and a refreshing dose of poetic licence, Hermès frequently borrows design cues from one product line to reimagine them on another. Watches are no exception, and like a host of earlier equestrian-themed models, the latest Slim d’Hermès Sous le Charme d’Orphée reference borrows",
    "sourceUrl": "https://monochrome-watches.com/slim-d-hermes-sous-le-charme-d-orphee-introducing-price/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:17.840Z",
    "validityHours": 24,
    "specsPreview": {
      "atelie": "Savoir-faire artesanal europeu",
      "materia_prima": "Couros e tecidos nobres de curtume tradicional",
      "curadoria": "Clara Meirelles"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/11/Hermes-Slim-Sous-le-Charme-dOrphee-enamel-miniature-painting-1-600x237.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx36fdwv-xlsg",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "33-year-old Canadian tech entrepreneur, who still flies economy, has turned his $3 million Bugatti Chiron into a Pokémon tribute, complete with Mega Charizard X - Luxurylaunches",
    "suggestedHook": "33-year-old Canadian tech entrepreneur, who still flies economy, has turned his $3 million Bugatti Chiron into a Pokémon tribute, complete with Mega Charizard X",
    "summary": "33-year-old Canadian tech entrepreneur, who still flies economy, has turned his $3 million Bugatti Chiron into a Pokémon tribute, complete with Mega Charizard X Luxurylaunches",
    "sourceUrl": "https://news.google.com/rss/articles/CBMif0FVX3lxTE1aQnRrZm5jSkphSndlQjRfR2dPR1UzZl9FS2Q3X0lRLXJxV0Z3ME44TkI4Z2VoUXJPQkItOUczVWVnaFNpVFVWWEJ5R3N2TVlJUHg4TmtuQXlJcGR5RnBTYms5eGV2M0Y5b251RW5DbGhlclExRzhNazV2T2xkcW8?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T11:20:21.295Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1552176625-e47ff529b595?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx36fej6-0kb0",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Royal Jewels at Le Bal des Débutantes - The Royal Watcher",
    "suggestedHook": "Patrimônio & Leilões: Royal Jewels at Le Bal des Débutantes",
    "summary": "Royal Jewels at Le Bal des Débutantes The Royal Watcher",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxQT2xnR19nQ1Nyc3dFVnhCQzM1SzFhVkpMV1dUTjcwdUQxN3o0N0dZRmFsQTNWR2NSTWxWb2VoRWhORHFEeWc1cTkwVFZLZ3g0ZzZfb3dUSTFVTm5BRWZnUWhWZFFRVWh4cUJ1d3dhbFZUSHdRVnZtMnZraFlPNDhBcHAzUHlsRFNxOUxN?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T11:20:22.098Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mx36fdd2-aucr",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 82,
    "rankingTier": "B",
    "originalTitle": "Introducing – The Jaeger-LeCoultre Reverso Classic Monoface Small Seconds in a New Mid-Size Gold Case",
    "suggestedHook": "Apresentação: The Jaeger-LeCoultre Reverso Classic Monoface Small Seconds in a New Mid",
    "summary": "Jaeger-LeCoultre’s famous swivelling Reverso watch was born in 1931 on the polo fields of British colonial India, following a request by army officers for a watch tough enough to survive a match without shattering its glass. Immediately recognisable by its sleek Art Deco silhouette and reversible case, the Reverso",
    "sourceUrl": "https://monochrome-watches.com/jaeger-lecoultre-reverso-classic-monoface-small-seconds-in-a-new-mid-size-gold-case-q3862520-introducing-price/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T11:20:20.582Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/11/Jaeger-LeCoultre-Reverso-Classic-Monoface-Small-Seconds-Pink-Gold-New-Size-2026-reference-Q3862520-1-600x237.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mx2kzyl0-vapz",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Millionaires moving to UAE boost demand for superyachts - Khaleej Times",
    "suggestedHook": "Náutica de Elite: Millionaires moving to UAE boost demand for superyachts",
    "summary": "Millionaires moving to UAE boost demand for superyachts Khaleej Times",
    "sourceUrl": "https://news.google.com/rss/articles/CBMimAFBVV95cUxQZVF2TXZvT3BSZl9nUE1vQmZkYjRZSGIyNlNrT1JNVTRCa2VpRmlLeVhkZENMem1QcUFsWUN0MlVMXzBDcDYzMlloc2tObE5yZjEyZWl0eUxlVkpoSndVd0hILUtYSEFNQzZURjB3VnZEVUtMSU85T2tIS3JRTm1zVHhxTk8zLXNmRk02aTM3NDFyTEp3RVhaRA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T01:20:29.652Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1614350391736-ed8619d63c06?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx2kzz1b-ublu",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Christie’s Acquires Dreweatts: What the Deal Means - The Art Insider",
    "suggestedHook": "Christie’s Acquires Dreweatts: What the Deal Means",
    "summary": "Christie’s Acquires Dreweatts: What the Deal Means The Art Insider",
    "sourceUrl": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQcmR2NFJCaUdpaHg3c1pqWHJGNTRWNnVoTFV3UTZhclZwWWFOT0oydzVhSGRUYzRTX1FUTlBnZ0JGbEZUbkpYYkhJX3hjSFQxLUdlWmYwVE5mb09qUUJOeGpTQk0xd0thQ1pJTWVtOE9wNUQ3bmR2OFlRbjNucEdVVQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T01:20:30.239Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mx25zsxs-jusu",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Phillips to Hold Record-Setting Watch Auction in December - Wisevoter",
    "suggestedHook": "Alta Relojoaria: Phillips to Hold Record-Setting Watch Auction in December",
    "summary": "Phillips to Hold Record-Setting Watch Auction in December Wisevoter",
    "sourceUrl": "https://news.google.com/rss/articles/CBMipwFBVV95cUxNaUFpUlhyaDAyZzgzWnJyYkh1TkllV3N3Sm9lMWJKODJZMXRhblVCSnVHTmhINkpueWs2T2R5X2YzM2JPSGxSbWJndXNzdE1tZDV3ajFVeFhQakdFWFRXaUY4cGtXekF1bGtqQks4WW1uc25iZ0R1N1VGUEZueGZVd3RjXzVXbXpDMkRCeTdETEptcEdnM3lmZVpiZjU4S19Bd0E3OGRwbw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-29T18:20:28.096Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx25zsv8-ofmy",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Online marketplace Gem Rock Auctions to offer the kind of sapphire seen at Christie’s and Sotheby’s - The National Law Review",
    "suggestedHook": "Online marketplace Gem Rock Auctions to offer the kind of sapphire seen at Christie’s and Sotheby’s",
    "summary": "Online marketplace Gem Rock Auctions to offer the kind of sapphire seen at Christie’s and Sotheby’s The National Law Review",
    "sourceUrl": "https://news.google.com/rss/articles/CBMitgFBVV95cUxQeml2elBxYzhtcy1kdmFZbTNlRWRCTnk2NVhKdDVMeGdadzRzZmdrcEpKc040WklVbFNqN0dpWnZRWFFkS1Rqd2ZoMVJjZXI5RExXb3NVQUFCN0pYUTVuOWVxZmJJc0xsTHg2SlZwUzRZNEZ3YWlBUDgyZTVKQ25sRnZmS3F3ZHQ5VnlkX09Pa1JxRU9RcUF5WHE3YXdXVmNZNUhOYkVGT1pSRU05UzB0cWpHRUlpUQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-29T18:20:28.004Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  }
];

const LOCAL_STORAGE_HOT_PAUTAS_KEY = 'radar_hot_pautas_feeds';

/**
 * Retorna as pautas quentes com cálculo dinâmico de validade 24h e ranking multidimensional
 */
export function getHotPautas() {
  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(LOCAL_STORAGE_HOT_PAUTAS_KEY) : null;
    const list = saved ? JSON.parse(saved) : INITIAL_HOT_PAUTAS;
    const now = Date.now();

    return list.map(item => {
      const created = new Date(item.createdAt).getTime();
      const diffMs = now - created;
      const hoursRemaining = Math.max(0, Math.floor((24 * 3600 * 1000 - diffMs) / (3600 * 1000)));
      const minutesRemaining = Math.max(0, Math.floor(((24 * 3600 * 1000 - diffMs) % (3600 * 1000)) / (60 * 1000)));
      const isExpired = hoursRemaining === 0 && minutesRemaining === 0;

      // Ranking Editorial Automático Multidimensional
      const rankingInfo = calculateEditorialScore(item);

      return {
        ...item,
        rankingScore: item.rankingScore || rankingInfo.totalScore,
        rankingTier: rankingInfo.tier,
        rankingTierLabel: rankingInfo.tierLabel,
        rankingBadge: rankingInfo.tierBadge,
        rankingBreakdown: rankingInfo.breakdown,
        hoursRemaining,
        minutesRemaining,
        isExpired,
        validityLabel: isExpired ? 'Janela Expirada (Renovar)' : `Válido por ${hoursRemaining}h ${minutesRemaining}m`
      };
    });
  } catch (e) {
    return INITIAL_HOT_PAUTAS;
  }
}

/**
 * Salva ou atualiza o status de uma pauta quente (ex: quando importada)
 */
export function updateHotPautaStatus(pautaId, status = 'imported') {
  try {
    const current = getHotPautas();
    const updated = current.map(p => p.id === pautaId ? { ...p, status } : p);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LOCAL_STORAGE_HOT_PAUTAS_KEY, JSON.stringify(updated));
    }
    return updated;
  } catch (e) {
    return null;
  }
}

/**
 * Reseta os feeds de pautas para a lista curada original
 */
export function resetHotPautasFeeds() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(LOCAL_STORAGE_HOT_PAUTAS_KEY);
    }
    return INITIAL_HOT_PAUTAS;
  } catch (e) {
    return INITIAL_HOT_PAUTAS;
  }
}
