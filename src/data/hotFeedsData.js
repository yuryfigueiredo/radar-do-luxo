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
    "id": "pauta-live-supercarros-mx36fdkj-kk8o",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 93,
    "rankingTier": "A",
    "originalTitle": "Las Vegas Car Show Features $1.3 Billion in Rare Cars, but One Bugatti Steals the Spotlight - Yahoo Autos",
    "suggestedHook": "Hipercarros: Las Vegas Car Show Features $1.3 Billion in Rare Cars, but One Bugatti Steals the Spotlight",
    "summary": "Las Vegas Car Show Features $1.3 Billion in Rare Cars, but One Bugatti Steals the Spotlight Yahoo Autos",
    "sourceUrl": "https://news.google.com/rss/articles/CBMijwFBVV95cUxQdnhLQWs1dU84blFHbExEdHBpYlNKR2pwUUhNdkZNVFJ2SFhLRGh5ZV9idzJ3SkR2UjZiSTA5SWhTam9wbkpjTG1YaG9kTUx1Y29PZDVmV29OczdDcTk2N3FhRHZzMThpT05RNWQ2RlQ0MTJleUp1SE5SMmNISkZfZkw4VHR3XzE1VUJiZmZzQQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T11:20:20.851Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1650444684180-3f72abb15263?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-destinos-mx36fe6n-lovw",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "An ultra-secretive UK billionaire has taken delivery of his brand-new $220 million superyacht, Love, four years in the making. Stretching 262 feet and pairing Sinot-designed interiors with sprawling outdoor decks, the vessel is now sailing at full speed to Gibralt - Luxurylaunches",
    "suggestedHook": "An ultra-secretive UK billionaire has taken delivery of his brand-new $220 million Superiate, Love, four years in the making. Stretching 262 feet and pairing Sinot-designed interiors with sprawling outdoor decks, the vessel is now sailing at full speed to Gibralt",
    "summary": "An ultra-secretive UK billionaire has taken delivery of his brand-new $220 million superyacht, Love, four years in the making. Stretching 262 feet and pairing Sinot-designed interiors with sprawling outdoor decks, the vessel is now sailing at full speed to Gibralt Luxurylaunches",
    "sourceUrl": "https://news.google.com/rss/articles/CBMifkFVX3lxTE9JOE0yNHNxOWlkYnY2NWF2U2NoRlNHTGxwM1lwZmFISEtyRk1ocWNzZnFvTjFMYjJjQTZXZlNTaEE5RDZjcFYzLVdCeW5lTGMwdzJCazdzUzhwNGo1TVJRUVRzQjlWQVNmRUdCN3RSU3NTVjdmVzNLSGlkMHdrQQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T11:20:21.647Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1562281302-809108fd533c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mx36fdk3-qlyz",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "$2.94 Million Ferrari 812 Competizione and Benchmark-Setting 296 Speci - duPont REGISTRY News",
    "suggestedHook": "Hipercarros: $2.94 Million Ferrari 812 Competizione and Benchmark-Setting 296 Speci",
    "summary": "$2.94 Million Ferrari 812 Competizione and Benchmark-Setting 296 Speci duPont REGISTRY News",
    "sourceUrl": "https://news.google.com/rss/articles/CBMigwFBVV95cUxQNUlYUkpOZGNoOTB6MTRwcTk2WkNsMDF5dFdtMWwzMEx1VDZkZjZ0MG5COXhtblVWTFNDazdTWjY1YjFpaDBxa01PRUF3aWhkNG1ySVVMeE1IcmJ5WG4xeVI2VHdsWGo1bnp2R3NqbXlSVnNOT2VTd2J5Z2REM2s3NXJBdw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T11:20:20.835Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1661311928884-7e36f478109f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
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
    "id": "pauta-live-destinos-mx36fe11-9d36",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "After going to space and sailing Jeff Bezos’s $500 million megayacht, Katy Perry just spent $4,400 an hour with Justin Trudeau inside a 334-square-foot Orient Express carriage hiding a secret tearoom, a brass bathtub, and 1,000 books. - Luxurylaunches",
    "suggestedHook": "After going to space and sailing Jeff Bezos’s $500 million Megaiate, Katy Perry just spent $4,400 an hour with Justin Trudeau inside a 334-square-foot Orient Express carriage hiding a secret tearoom, a brass bathtub, and 1,000 books.",
    "summary": "After going to space and sailing Jeff Bezos’s $500 million megayacht, Katy Perry just spent $4,400 an hour with Justin Trudeau inside a 334-square-foot Orient Express carriage hiding a secret tearoom, a brass bathtub, and 1,000 books. Luxurylaunches",
    "sourceUrl": "https://news.google.com/rss/articles/CBMinwFBVV95cUxPQVAwbTJNc290Q1FjWUlaN2dCSmN3MzZDMHVjUVZ4Z2Q5THFGRVRLZ3VGbXpNRWR3blc2TGVDU2h5SFRoN0FFelJ2RmdKQ1ZFY2F0cDVwa1pZSDhaM0t0MXVwdHdSUWRHS21PcFZ5Wm5aNjZFbjRnYmZUOGkyeHE0aFhIanF1cXZBYkx0eFh4dU95el9IaGJNdXJrZEloRlE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T11:20:21.445Z",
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
    "id": "pauta-live-destinos-mx36fe80-u22u",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "This is ‘Dream’, the luxury superyacht that rents for more than 2 million a week - Ibiza Daily News",
    "suggestedHook": "Náutica de Elite: This is ‘Dream’, the luxury Superiate that rents for more than 2 million a week",
    "summary": "This is ‘Dream’, the luxury superyacht that rents for more than 2 million a week Ibiza Daily News",
    "sourceUrl": "https://news.google.com/rss/articles/CBMie0FVX3lxTE9wWVJlVEVFdEpJa05iOVJ0UDllbVExX3BQNnRxdi1RSWk2VWxHM1BHTGQ5VjlTUjlFZDBQbWdzaF9TNlZtc3c3encwSElfbXlzeHdxdlBZR0lDZWxNY1Z3cDVPWDRvTklDX3BYMjg1ck1ESVc5dmNKS0VMONIBgAFBVV95cUxQU3ktV0dvMHZGYkRzOGtqT0VOal8tV0RSVko2SEZ2bVlzbldsVXNyNFN3LU52RkwxS1lmanZMcUg1SEkxYmhEOWNTTUwwQVlMSXI2YTh6eklXVnI0QnBtdmpsS3J5Y1NwV3BjUjNuMnFkZHZNQmZGaGlxdVMyVnc5LQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T11:20:21.696Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx36fe46-77uc",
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
    "createdAt": "2026-11-30T11:20:21.558Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1783344422200-a5493824bcb9?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx36fel0-x4dl",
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
    "createdAt": "2026-11-30T11:20:22.164Z",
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
    "id": "pauta-live-estilo-mx36fdcc-hkpn",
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
    "createdAt": "2026-11-30T11:20:20.556Z",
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
    "id": "pauta-live-supercarros-mx2kzxw8-aizf",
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
    "createdAt": "2026-11-30T01:20:28.760Z",
    "validityHours": 24,
    "specsPreview": {
      "propulsao": "V16 8.3L Nat. Aspirado + 3 Motores Elétricos",
      "potencia": "1.800 cv combinados (9.000 RPM)",
      "painel": "Instrumentação esqueletizada em titânio e safira",
      "aceleracao": "0-100 km/h em 2,0s (V-Max 445 km/h)"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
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
