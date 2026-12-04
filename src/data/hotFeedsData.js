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
    "id": "pauta-live-destinos-mx9b6qil-3rrc",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "A mystery billionaire just took delivery of a $220 million superyacht after a four-year build and immediately put it up for charter: over $2 million a week buys 12 suites, a glass-bottomed pool and 25 crew - Luxurylaunches",
    "suggestedHook": "A mystery billionaire just took delivery of a $220 million Superiate after a four-year build and immediately put it up for charter: over $2 million a week buys 12 suites, a glass-bottomed pool and 25 crew",
    "summary": "A mystery billionaire just took delivery of a $220 million superyacht after a four-year build and immediately put it up for charter: over $2 million a week buys 12 suites, a glass-bottomed pool and 25 crew Luxurylaunches",
    "sourceUrl": "https://news.google.com/rss/articles/CBMif0FVX3lxTFA5djFVTU5lSVBWVGRPbXpxNkFGMWJvZGFGZkFMY3Axd1B0S3F0bzBoSm14anJaX0ZIWHg4N3JWdjFvRDFwelhWclRBNGNZUXU4YjJGeGxZTXBoVFoxSTd4RzFGUXBFYzZ1Tm5waTZTYVRsSXkwQ1AtX0xCSEQtUnM?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T18:20:12.861Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mx9b6qe5-v38c",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Award-Winning 1958 Ferrari 250 GT Cabriolet Series I Goes to Auction - Sports Car Digest",
    "suggestedHook": "Hipercarros: Award-Winning 1958 Ferrari 250 GT Cabriolet Series I Goes to Auction",
    "summary": "Award-Winning 1958 Ferrari 250 GT Cabriolet Series I Goes to Auction Sports Car Digest",
    "sourceUrl": "https://news.google.com/rss/articles/CBMingFBVV95cUxPbXZvS3U2ZWJKOTNIN0JwWFhuaE9DdzROWW1DTS1IR3lyamFuYXVKRm8xM0trMFlhS25yOV95SU91Y1ltM1V4NUlDV3MxZ3hjczVsWk5IMVhHUmRCb3dVLW1JbGN4RWdiWk91S0tmNzY5dklOLTlzbzNQa2luWFZxMUtSOC1vWkVMN0lXanY1aVBlRkNyTWQtaFUyLTIzUQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T18:20:12.701Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1650444684180-3f72abb15263?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-mx9b6qge-mwyf",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Ferrari Scuderia Spider 16M Is 1 of 499 and Still Under $1 Million at Abu Dhabi - stupidDOPE",
    "suggestedHook": "Hipercarros: Ferrari Scuderia Spider 16M Is 1 of 499 and Still Under $1 Million at Abu Dhabi",
    "summary": "Ferrari Scuderia Spider 16M Is 1 of 499 and Still Under $1 Million at Abu Dhabi stupidDOPE",
    "sourceUrl": "https://news.google.com/rss/articles/CBMirwFBVV95cUxOazZXZWpsbEFkWjJCSGtMT3Y5NzZ4MXpqdURHR0N3X19UenhscXRWbTlGMWdkclpwckRLR3lJc1JHcjY1SDgzTXlBbWxmeEJVdVdUQ1lUbHdhdFQwWmp3QldCYU52cHRmSXFQemJMQnFCZWtyZG9SOTNtQkwtVEdZYV9STnlmS2pzT282T2RIdHE3NW1MbWV5MWpJM0t3akloZ2pyb2xkeHlXc0ZiR0Vn?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T18:20:12.782Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1660326040484-fc0cb33d0b23?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx9b6qgi-8410",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Car Parts Art Auction: Retired Porsche And Ferrari Parts - freeyork",
    "suggestedHook": "Car Parts Art Auction: Retired Porsche And Ferrari Parts",
    "summary": "Car Parts Art Auction: Retired Porsche And Ferrari Parts freeyork",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFA2T3BiU3dVTEx4OFhHSmpnU2ktZmZ5Zy1SeC0wbllROUh2emlxRzBsd3c0UHlZbmxWMVV4cUlONUhFa29YZVJsU1J2NEMxbU1ReTF2b05wcDJ0dEk?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T18:20:12.786Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1661311928884-7e36f478109f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx9b6qlf-9fc1",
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
    "createdAt": "2026-12-04T18:20:12.963Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-destinos-mx9b6qoq-w8yt",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "How Refits Now Drive The Superyacht Economy - Forbes España",
    "suggestedHook": "Náutica de Elite: How Refits Now Drive The Superiate Economy - Forbes España",
    "summary": "How Refits Now Drive The Superyacht Economy Forbes España",
    "sourceUrl": "https://news.google.com/rss/articles/CBMikwFBVV95cUxPRlpCaGZsLTZSTnkzMURlakMzQWFGN0VGa2ZQME1VMmNhamlUV0x3OWVpTHI4a0h2UjVUNkZMT0E4aktYejlRUUZ4eTR0bHM3UjZEdHpTVmtoQmpLQzlZYU9ya2tRR1ZCZjlUWjhFVUlvODBHQnQwMDB3RzlhMjJYWGlBXzd3RVZHVmNlM3c3M0tMVEk?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T18:20:13.082Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx9b6qur-f8sd",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Christie’s Unveils a Star in the Making – The Botswana Star - Christie's Press",
    "suggestedHook": "Patrimônio & Leilões: Christie’s Unveils a Star in the Making – The Botswana Star - Christie's Press",
    "summary": "Christie’s Unveils a Star in the Making – The Botswana Star Christie's Press",
    "sourceUrl": "https://news.google.com/rss/articles/CBMijgFBVV95cUxNZ1VudWV5SWtLa0hWT09FaElLZE1LODk4UHFTODhuQnUxc3VmbGFyV1hZa3FvLW9vZFZaTjExdTJhTk1jU1BBQkpVQmp2eWYxSFBTcW4zTjhDVzBjZHc1b0ZEY1JjUjRidkNDVlU4NHk3bndjY19FdVBsNXhZVExIWF91RzFzNk9ObVpwd0xn?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T18:20:13.299Z",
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
    "id": "pauta-live-arquitetura-mx9b6q83-ukbs",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "A Rodin ‘Thinker’ Found in a Swiss Apartment Could Fetch $8 Million at Auction",
    "suggestedHook": "Patrimônio & Leilões: A Rodin ‘Thinker’ Found in a Swiss Apartment Could Fetch $8 Million at Auction",
    "summary": "The Piguet cast was made in 1919, two years after Rodin's death.",
    "sourceUrl": "https://robbreport.com/shelter/art-collectibles/rodin-thinker-piguet-geneva-auction-1238890953/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T18:20:12.483Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/ARodin_Thinker_Barberini_Museum.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mx9b6qal-3tpj",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 82,
    "rankingTier": "B",
    "originalTitle": "Just Because: How My Vintage Rolex Daytona Ended Up On 'The Bear'",
    "suggestedHook": "Just Because: How My Vintage Rolex Daytona Ended Up On 'The Bear'",
    "summary": "Movimento de manufatura independente e detalhes de acabamento artesanal examinados sob a ótica de Clara Meirelles.",
    "sourceUrl": "https://www.hodinkee.com/articles/hey-wait-theres-my-watch",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T18:20:12.573Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/c652cceb-724a-4372-8bdd-b9b02283f0b9/Hey-Wait-There-s-My-Watch.jpg?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mx9b6qbb-dmur",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 82,
    "rankingTier": "B",
    "originalTitle": "Hands-on – A. Lange & Söhne Saxonia Annual Calendar with Its New Reduced Diameter",
    "suggestedHook": "Alta Relojoaria: Hands-on – A. Lange & Söhne Saxonia Annual Calendar with Its New Reduced Diameter",
    "summary": "Earlier this year, A. Lange & Söhne introduced a new annual calendar. In itself, that’s interesting, but it’s not the sort of news that we, here at MONOCHROME, would call “breaking news”. However… The new annual calendar, introduced in the Saxonia line, comes in a 36mm case. A smaller diameter! Now that is getting",
    "sourceUrl": "https://monochrome-watches.com/a-lange-sohne-saxonia-annual-calendar-36mm-review-price/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T18:20:12.599Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/12/A-Lange-Sohne-Saxonia-Annual-Calendar-36mm-2026-review-15-600x237.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx8w6pnq-r06i",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Peter Klasen’s One-Off 1995 Ferrari F512 M Art Car Sells Today With No Reserve - Motorious",
    "suggestedHook": "Hipercarros: Peter Klasen’s One-Off 1995 Ferrari F512 M Art Car Sells Today With No Reserve",
    "summary": "Peter Klasen’s One-Off 1995 Ferrari F512 M Art Car Sells Today With No Reserve Motorious",
    "sourceUrl": "https://news.google.com/rss/articles/CBMivgFBVV95cUxNaEpZTXRidFhjUV9sdWhXbGItUjkzOEc4bHJZcjRmRVZQcFBkUmVsS0VwNGlrdHEyNVcyZVZFRGc5ZXdVRnAtOWtpeVBzTHhVSjY5a05lclBBZzlaZ2V4SDh3eXcxNjE2ZEZpYmhhUnduOXozZ2pmV0hFbDE5V0stbTlIZWp2N2RHMHZEbkxmMFJlc280NW9VQ2R1enliSXZOY0R5SmZLakY2V3ZGSjdNRkthbWljeV9BRTNjbXFB?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T11:20:17.510Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1731770758454-9d283a702306?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx8w6pgd-j6y4",
    "source": "Robb Report Global",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Bentley’s New Bespoke Continental GTs Were Inspired by the Coastline of Barcelona",
    "suggestedHook": "Hipercarros: Bentley’s New Bespoke Continental GTs Were Inspired by the Coastline of Barcelona",
    "summary": "The cars feature several nods to the region's most famous architect, Antoni Gaudí.",
    "sourceUrl": "https://robbreport.com/motors/cars/bentley-continental-azure-barcelona-collection-1238880208/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T11:20:17.245Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/bentley-continental-gt-gtc-azure-barcelona.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx8w6pgi-pqtt",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Wine Pioneer Jim Fetzer’s 165-Acre NorCal Estate Lists for $12.8 Million",
    "suggestedHook": "Patrimônio & Leilões: Wine Pioneer Jim Fetzer’s 165-Acre NorCal Estate Vai a Mercado por $12.8 Million",
    "summary": "Set along Clear Lake, Hacienda at Ceàgo features vineyards, olive groves, a private beach club, and mooring for boats and seaplanes.",
    "sourceUrl": "https://robbreport.com/shelter/celebrity-homes/jim-fetzer-estate-northern-california-1238878534/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T11:20:17.250Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/JimFetzerCeagoEstate_CA_FI3.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx8ar1g8-gcor",
    "source": "Google News Superyachts",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "While Laika was the first dog to orbit Earth, this billionaire's pooch went the other way, diving beneath the ocean in a $12.5 million submarine designed by Apple designer Marc Newson, and unlike his Soviet predecessor, Rikyu was back aboard a $500 million - Luxurylaunches",
    "suggestedHook": "While Laika was the first dog to orbit Earth, this billionaire's pooch went the other way, diving beneath the ocean in a $12.5 million submarine designed by Apple designer Marc Newson, and unlike his Soviet predecessor, Rikyu was back aboard a $500 million",
    "summary": "While Laika was the first dog to orbit Earth, this billionaire's pooch went the other way, diving beneath the ocean in a $12.5 million submarine designed by Apple designer Marc Newson, and unlike his Soviet predecessor, Rikyu was back aboard a $500 million Luxurylaunches",
    "sourceUrl": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9fekVOZnp1d1k0ejJJckNraDc4eEVXcFpuczZQc1pzZHR5WWhfM2JOREZ3ZjZDXzVJczJkSnpOWG8zMnhDSVNmVlJpcGNVcmJHbXdNZ0JocDBFSktkVHV2U0ticUgzOUtzQTVGNUgwMHBPcDVF?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-04T01:20:14.360Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx7vstrx-5tm2",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Audemars Piguet, Ferrari Style and Dunhill Build Watchmaking Classes and Bespoke Appointments Into Their Stores - RETAILBOSS | Substack",
    "suggestedHook": "Audemars Piguet, Ferrari Style and Dunhill Build Watchmaking Classes and Bespoke Appointments Into Their Stores - RETAILBOSS | Substack",
    "summary": "Audemars Piguet, Ferrari Style and Dunhill Build Watchmaking Classes and Bespoke Appointments Into Their Stores RETAILBOSS | Substack",
    "sourceUrl": "https://news.google.com/rss/articles/CBMidkFVX3lxTE1jbnZndUpXSWNwdlpfa2NMM005bHZWN2tQMnhVNGJacnN5bEFHYVhsUmduVHZEVG5aVV9vYXp1LUJ4aWxTQTZsOXFldXpXZ09hZW9QWWxmTWJIY1B4TGx2RG9TblRhWk1ub1NFSExzMUY2UkF2Mnc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-03T18:21:43.485Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1610880709844-b97111a986f7?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx7vsuq2-pjna",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Christie's Leads Asia's Luxury Auction Market, Achieving a Record-Breaking Total of HK$1.30 Billion / US$166.1 Million in One Week - Christie's Press",
    "suggestedHook": "Christie's Leads Asia's Luxury Auction Market, Achieving a Record-Breaking Total of HK$1.30 Billion / US$166.1 Million in One Week - Christie's Press",
    "summary": "Christie's Leads Asia's Luxury Auction Market, Achieving a Record-Breaking Total of HK$1.30 Billion / US$166.1 Million in One Week Christie's Press",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiTkFVX3lxTE1SeVVtNlVVOGdMdV80NldXRWllMDZlUVBaMFVLS0JmWlcycE5UOERSa0ZLRG1PdnlqYi1XbU9vdnNNUERBMEltZ1JKSldzZw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-03T18:21:44.714Z",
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
