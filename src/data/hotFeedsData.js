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
    "id": "pauta-live-arquitetura-mxo0ldjy-nzdi",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Sweden’s king buys back royal jewels sold at auction for $1.5 million - Nine.com.au",
    "suggestedHook": "Patrimônio & Leilões: Sweden’s king buys back royal jewels sold at auction for $1.5 million",
    "summary": "Sweden’s king buys back royal jewels sold at auction for $1.5 million Nine.com.au",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOZ3BVWGd4d2Vkd3dBeDZFbHJLRlZyR3lJLV95M2xUZlAwbEZDQmhmMmJtVGwxYWN1WkFhNlliaExvWVhMMVQyNlZRcU13VEZ5RVhIRHgxSW1hUHg2N0NGZU5iOHJTeTh5bERKQm1KeTdsdHVpRWg0XzRReGxVVVB4OEVZeEtSN3pyYlJzVFp2T1FYc1FOVk1hcDZMZER6S2hhVnVZMzVPdFZ6TjF2Qkx4VERwaw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.766Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mxo0ldig-wdfr",
    "source": "Google News Superyachts",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Only 25 examples of this half-million-dollar, 900-horsepower Brabus Porsche 911 Turbo S will ever be built, making it the kind of machine even billionaires might struggle to get their hands on - Luxurylaunches",
    "suggestedHook": "Only 25 examples of this half-million-dollar, 900-horsepower Brabus Porsche 911 Turbo S will ever be built, making it the kind of machine even billionaires might struggle to get their hands on",
    "summary": "Only 25 examples of this half-million-dollar, 900-horsepower Brabus Porsche 911 Turbo S will ever be built, making it the kind of machine even billionaires might struggle to get their hands on Luxurylaunches",
    "sourceUrl": "https://news.google.com/rss/articles/CBMihAFBVV95cUxQTzRudHlybTJuNkRvMm00cTRCOWRDNGNYZkMwOW0tdmgycGlzWUlpbzZORkZWdEJNd2dsNUMxcXlZMkZUSmJxMWdDZUZxTDhqVjhZTDRVaGEwNnRLTExNNkptS1BjWkVGaHFiTlhNMU5XejVHWDNmdW1FeTZ6S3pkNkpBTXQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.712Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1783344422200-a5493824bcb9?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mxo0ldaj-54wt",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Bugatti Might Have A Special Tourbillon Planned For 2027: Report - Motor1.com",
    "suggestedHook": "Bugatti Tourbillon: O V16 Híbrido de 1.800 cv com Instrumentação Suíça Analisado em Telemetria de Pista",
    "summary": "A lenda de Molsheim substitui o mítico bloco W16 por um V16 aspirado de 8.3L associado a três motores elétricos e instrumentação mecânica de titânio puro.",
    "sourceUrl": "https://news.google.com/rss/articles/CBMilgFBVV95cUxNV2tEbGxpU2kzQi16bUQxTWVUUWphaEhyWm04NVF5VWlYMHQzN2Fhdk10cmZrSENjMnpzNFhubW9jT1A5c21nM2FqUnFSbGRKaVhiUlUxTU5oQWhnTmFldnZQMjkxcVhjYktvaGxCMm5TZ2VTeVgyUWl0dXcwWUhETmJVc1NvbV9rRks1MXpNemc2Sk9jbWc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.427Z",
    "validityHours": 24,
    "specsPreview": {
      "propulsao": "V16 8.3L Nat. Aspirado + 3 Motores Elétricos",
      "potencia": "1.800 cv combinados (9.000 RPM)",
      "painel": "Instrumentação esqueletizada em titânio e safira",
      "aceleracao": "0-100 km/h em 2,0s (V-Max 445 km/h)"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1661311928884-7e36f478109f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mxo0ldcz-krem",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "This Hypercar Holds A World Record For Hitting 171 MPH In Reverse - Motor1.com",
    "suggestedHook": "Hipercarros: This Hypercar Holds A World Record For Hitting 171 MPH In Reverse",
    "summary": "This Hypercar Holds A World Record For Hitting 171 MPH In Reverse Motor1.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMikAFBVV95cUxPY2FWYnVsMkRYaURkczlhTU5OaGNtN3daQVdHSWhYbDh3dnFxd2wtUmx3NUxsSUVmSEJPVkZtRlByZk8zR2JUSE1Eai1JY3ZQdWdlajRmS2ZvY1U4ZmhXcTNIZnZ1ZDFhQmZlNG1MWVVWYUFaY2dZbkc2bldhLU5zaFA3Q2xOZ2NoOXNmYTJXUGk?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.515Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1766353134008-bb3b8b99ddd2?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mxo0ld5i-mts1",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "No Mercedes-Benz C 111 Has Ever Been Sold. Now This One Could Fetch $27 Million at Auction.",
    "suggestedHook": "Patrimônio & Leilões: No Mercedes-Benz C 111 Has Ever Been Sold. Now This One Could Fetch $27 Million at Auction.",
    "summary": "The example of the 1970 Mercedes-Benz C 111-II, one of only eight built, will be offered through RM Sotheby’s on February 3.",
    "sourceUrl": "https://robbreport.com/motors/cars/1970-mercedes-benz-c-111-rm-sothebys-auction-1238910769/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.246Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/1970-Mercedes-Benz-C-111-opner.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mxo0ld55-d79k",
    "source": "Robb Report Global",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "The Best Watch Gifts for the Collector Who Has Everything",
    "suggestedHook": "Alta Relojoaria: The Best Watch Gifts for the Collector Who Has Everything",
    "summary": "From a rare Patek Philippe pocket watch to a 1930 Dunhill silver smoking desk compendium.",
    "sourceUrl": "https://robbreport.com/style/watch-collector/watch-gifts-ultimate-gift-guide-1238899174/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.233Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/dunhill-silver-smoking-desk-compendium.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mxo0ld64-hnjh",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "In Partnership - All Roads Lead to Lange",
    "suggestedHook": "Alta Relojoaria: In Partnership",
    "summary": "A. Lange & Söhne chronographs balance the extremes of what is possible and what is perfect. The result is mechanical harmony.",
    "sourceUrl": "https://www.hodinkee.com/articles/all-roads-lead-to-lange",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.268Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/a6185d77-4002-4e82-8d37-ec56b5e57159/Site-article-hero-image_template-Hodinkee-1.png?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mxo0ldfi-9hha",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "The Russian billionaire who paid WNBA star Diana Taurasi $1.5 million to skip a season just slashed $20 million off his 240-foot Feadship yacht with seatbelt bow thrill seats and a 25-knot top speed - Luxurylaunches",
    "suggestedHook": "The Russian billionaire who paid WNBA star Diana Taurasi $1.5 million to skip a season just slashed $20 million off his 240-foot Feadship yacht with seatbelt bow thrill seats and a 25-knot top speed",
    "summary": "The Russian billionaire who paid WNBA star Diana Taurasi $1.5 million to skip a season just slashed $20 million off his 240-foot Feadship yacht with seatbelt bow thrill seats and a 25-knot top speed Luxurylaunches",
    "sourceUrl": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQRl9RQmdnVDVlRGNZNW5UQndGcUVZd0lGYUQ0NE5IWXRpVzRSenhpRW1DX1BkMmpmOGttS0NEOVRNOG5rVDd4Rkpqel9Vc1VjUlhjYTRZWkFzSVJuMjZjOEpOY1AwX0VxZUxhT1hXTk1DUENkYnRISllsQWxyVWwyRQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.606Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1781872324499-e51350ed640e?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mxo0ldis-2nkr",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Silvana Armani Net Worth: $1.1 billion (December 2026) - CEOWORLD magazine",
    "suggestedHook": "Silvana Armani Net Worth: $1.1 billion (December 2026)",
    "summary": "Silvana Armani Net Worth: $1.1 billion (December 2026) CEOWORLD magazine",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiYkFVX3lxTE02bElJTFV1ZkN4V2hIdzFCVUNyUTZiTkdqTDhpTWZCUTFaZk5RdlE3eGl2Nk5RdjI4VmdPbzhFSnpJdF9zNVpweWJEeVBodDR3Q1EteWlseTl0QTNFRFNWX3ZR?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.724Z",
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
    "id": "pauta-live-arquitetura-mxo0ldjs-vcn9",
    "source": "Google News Architecture & Mansions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Billionaire brother of Chemist Warehouse co-founder pays $26m for unit - SMH.com.au",
    "suggestedHook": "Patrimônio & Leilões: Billionaire brother of Chemist Warehouse co-founder pays $26m for unit",
    "summary": "Billionaire brother of Chemist Warehouse co-founder pays $26m for unit SMH.com.au",
    "sourceUrl": "https://news.google.com/rss/articles/CBMixgFBVV95cUxPN3ZCaHNYTFZnTUZDN0FGRnMyaTFfRm5ONnFjSV9HSzBJaWNjOHdacXFlMUVSRngyVk9WU20wRXlac3pJWE5MRWdkVlAzelZjVlZHNTJWWlJ0Qi1fbzlvSjVPTGxqSXhLUXdQejFVTVNFQmY0SE1xYzR0SGREcXBWQkhMQXhwMW9rNU9kWkZrelNacGdaRy1zZENfX3lhVmE5UFJnMGlYU0daUGEzS19mY2RKaHJsTlFzUThqNURyQVoydmdKaXc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.760Z",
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
    "id": "pauta-live-destinos-mxo0ldfz-s0m0",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 84,
    "rankingTier": "B",
    "originalTitle": "Azimut|Benetti to invest €170m into expanding its shipyards - SuperYacht Times",
    "suggestedHook": "Náutica de Elite: Azimut|Benetti to invest €170m into expanding its shipyards",
    "summary": "Azimut|Benetti to invest €170m into expanding its shipyards SuperYacht Times",
    "sourceUrl": "https://news.google.com/rss/articles/CBMifkFVX3lxTE1jOGNidFRGM1l0NENVeVlnaUdDa2JIZUdjZ3hKOWJPak1SNWVnaGxkdmtXTFFkVDBzNjZXTWhlUWdqalV0UVN4ZkpFS0w4ZlNNcFcyT0x1SndWWHlyNVhJS3BTbmUzNDl4eVE1UUZsUktFSDlkeVFUY3JzUlVIQQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.623Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1604737637145-48cc31d160eb?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mxo0ld6q-6ky2",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Hands-On: Chopard's Worldwide Look At Racing, With The Mille Miglia Chronograph LE Series",
    "suggestedHook": "Hands-On: Chopard's Worldwide Look At Racing, With The Mille Miglia Chronograph LE Series",
    "summary": "In the U.S., we got our own limited edition, but we take a look at all six from around the world.",
    "sourceUrl": "https://www.hodinkee.com/articles/chopards-worldwide-look-at-racing-with-the-mille-miglia-chronograph-le-series",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.290Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/42777464-38b3-4278-829f-1cc29d4aed0b/20261029_ChopardUSLimitedEdition_002.jpg?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-estilo-mxo0ldkq-cod8",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta-Costura",
    "badgeColor": "border-rose-500/40 text-rose-400 bg-rose-500/10",
    "category": "Alta-Costura",
    "categorySlug": "estilo",
    "authorSlug": "clara-meirelles",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Christie's New York Handbags & Fashion Auction Achieves $3.4 Million, Led by Alexander McQueen's Iconic Plato's Atlantis Dress - Christie's Press",
    "suggestedHook": "Christie's New York Handbags & Fashion Auction Achieves $3.4 Million, Led by Alexander McQueen's Iconic Plato's Atlantis Dress - Christie's Press",
    "summary": "Christie's New York Handbags & Fashion Auction Achieves $3.4 Million, Led by Alexander McQueen's Iconic Plato's Atlantis Dress Christie's Press",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiTkFVX3lxTFBYLVNyREpYM1FUWHlaU0twMThMcnVIeTBCN0U0ZkVUNUprZlpGd3RmVU5fQkVOSGFIWXZERHdfR3hJYzNoY050WHhsNXJlQQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-15T01:20:12.794Z",
    "validityHours": 24,
    "specsPreview": {
      "atelie": "Savoir-faire artesanal europeu",
      "materia_prima": "Couros e tecidos nobres de curtume tradicional",
      "curadoria": "Clara Meirelles"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mxnllaad-wb3s",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Auction house's £6.4billion record year thanks to Gen Z - Daily Mail",
    "suggestedHook": "Patrimônio & Leilões: Auction house's £6.4billion record year thanks to Gen Z",
    "summary": "Auction house's £6.4billion record year thanks to Gen Z Daily Mail",
    "sourceUrl": "https://news.google.com/rss/articles/CBMijAFBVV95cUxQZEtfZnlwQUpCTnZoYlVFQ2Q3eUpaM19XeVJLRVVrOFYyQXZTNDVlSGZTanNqZTFNZHh5c0o0MlNYRm5RRnVSV1lWLU9xWjNzMDAzOUFpQWk4VGZNU3lKdG1teVZDNFBvU3RLWnp3bEd1YV9OYkV2MG5XeEFiYUFXQjNmMkUxUG8zR2dZNw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-14T18:20:14.293Z",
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
    "id": "pauta-live-arquitetura-mxnlla8k-0isw",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "2026’s Biggest Auction Sales: The Most Expensive Objects Sold This Year - Outlook Luxe",
    "suggestedHook": "2026’s Biggest Auction Sales: The Most Expensive Objects Sold This Year",
    "summary": "2026’s Biggest Auction Sales: The Most Expensive Objects Sold This Year Outlook Luxe",
    "sourceUrl": "https://news.google.com/rss/articles/CBMitwFBVV95cUxNeGM1VEhBRWZHWHltZ2JRWGJ0VjB0LUdXTm5mbGZfMGpNSzBDVnI5OEdTMUdFRUswSGVsT0hyMmlYV2ZUb2lSakx3N2pIVEpzS1JhRWlVcUYtMGVYY1pCT214SHdJX0owRTVoSWdnVFZZSnNtNU9LM0F0WG9laFhnOHY1VnpkdEJSTFIxYmxPenF6Y0lOVldFRWd4MXYwTGMtNXFYLWs0SjFueXZ0NHcwSDlVcVNqeG_SAbcBQVVfeXFMTXhjNVRIQUVmR1h5bWdiUVhidFYwdC1HV05uZmxmXzBqTUswQ1ZyOThHUzFHRUVLMEhlbE9IcjJpWFdmVG9pUmpMdzdqSFRKc0tSYUVpVXFGLTBlWGNaQk9teEh3SV9KMEU1aElnZ1RWWUpzbTVPSzNBdFhvZWhYZzh2NVZ6ZHRCUkxSMWJsT3pxemNJTlZXRUVneDF2MExjLTVxWC1rNEoxbnl2dDR3MEg5VXFTanhv?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-14T18:20:14.228Z",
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
    "id": "pauta-live-destinos-mxn6llfy-7aco",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 84,
    "rankingTier": "B",
    "originalTitle": "£122.7m superyacht Vanish goes to buyer who already has one - What's The Jam",
    "suggestedHook": "Náutica de Elite: £122.7m Superiate Vanish goes to buyer who already has one - What's The Jam",
    "summary": "£122.7m superyacht Vanish goes to buyer who already has one What's The Jam",
    "sourceUrl": "https://news.google.com/rss/articles/CBMifkFVX3lxTE9QMTA0WkRXcUxmRTk0VktlQ1o5MzF4WTlKU1RuV1p1blBuQVZqaG1EQmwtdlExSTFjYWRfOGdTZzlUWHJGbUJMdzN1VnpwNWhLeUNwSmFYUXFBQVFMUEF6aDI5ckNhQnBLZEJIMk02NGVJSTFGWGFnZVV5ck9SQdIBfkFVX3lxTE9QMTA0WkRXcUxmRTk0VktlQ1o5MzF4WTlKU1RuV1p1blBuQVZqaG1EQmwtdlExSTFjYWRfOGdTZzlUWHJGbUJMdzN1VnpwNWhLeUNwSmFYUXFBQVFMUEF6aDI5ckNhQnBLZEJIMk02NGVJSTFGWGFnZVV5ck9SQQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-14T11:20:34.510Z",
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
    "id": "pauta-live-supercarros-mxn6ljp8-ul4t",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 82,
    "rankingTier": "B",
    "originalTitle": "Ferrari announces the resignation of Frédéric Vasseur - Ferrari",
    "suggestedHook": "Hipercarros: Ferrari announces the resignation of Frédéric Vasseur",
    "summary": "Ferrari announces the resignation of Frédéric Vasseur Ferrari",
    "sourceUrl": "https://news.google.com/rss/articles/CBMif0FVX3lxTE5wNDVvY3IwYXRVWkZjNUgzcjVwcmR6TDJLNlU5YW5MNS11OENkMUg1aHFDcElXM1NPVW1FN2RseURHNHNBdjB5OTRKS1pSQjNzZ05obHhrelpEMDlueHRtSUhya2ZTTGxBN2thUHQyWmNYMnd5X012TmR3WFhYZkk?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-14T11:20:32.253Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mxml5x43-bw4g",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Ferrari, Yacht, $784M Medicare Fraud: NJ Jury Convicts Telemedicine Company Owner - DailyVoice.com",
    "suggestedHook": "Ferrari, Yacht, $784M Medicare Fraud: NJ Jury Convicts Telemedicine Company Owner",
    "summary": "Ferrari, Yacht, $784M Medicare Fraud: NJ Jury Convicts Telemedicine Company Owner DailyVoice.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMirgFBVV95cUxPSEJETERpVUdiaFljcm9TVHNOR3hKRHFsOHlPV3llWXdzOUIycDVVbTVhVUw3YS0ycTRyeERUZUxZMlJ6dlhnblVrbG1vNTBaR0ZsR19PWHEtaGpESUFucUJOaWd2eEZCSXVEeWdFcjBidGV6R3RZYXpOTXVYSzFVOVI1dFdseV8wZFQ2RjEwZ0lLaXZVNWNkVXlOaVRIdzdhTlBSZU1WZm81TlFBNHc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-14T01:20:31.203Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1766353134008-bb3b8b99ddd2?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mxml5wbh-glr5",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 84,
    "rankingTier": "B",
    "originalTitle": "First Look – The Tissot PRX Powermatic 80 Gets a Blue Gradient Dial, but Only in the US",
    "suggestedHook": "Alta Relojoaria: First Look – The Tissot PRX Powermatic 80 Gets a Blue Gradient Dial, but Only in the US",
    "summary": "Keeping track of the Tissot PRX could be a hobby of its own. There are three-hand automatics in 40mm, 38mm, 35mm, titanium and forged-carbon editions, special editions with sports and pop-culture tie-ins, and a chronograph family that keeps growing, because they are all so good. Recent additions include a",
    "sourceUrl": "https://monochrome-watches.com/first-look-tissot-prx-powermatic-80-blue-gradient-us-only-dial-value-proposition-specs-price-review/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-14T01:20:30.173Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/12/Tissot-PRX-Powermatic-80-Gradient-Blue-Dial-US-Only-Featured-600x237.jpg",
    "imageIsFallback": false,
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
