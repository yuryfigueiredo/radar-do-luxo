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
    "id": "pauta-live-supercarros-mxm65fza-gchc",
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
    "createdAt": "2026-12-13T18:20:14.758Z",
    "validityHours": 24,
    "specsPreview": {
      "propulsao": "V16 8.3L Nat. Aspirado + 3 Motores Elétricos",
      "potencia": "1.800 cv combinados (9.000 RPM)",
      "painel": "Instrumentação esqueletizada em titânio e safira",
      "aceleracao": "0-100 km/h em 2,0s (V-Max 445 km/h)"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-mxm65fyf-6gmu",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Exclusive! Pagani’s next Hypercar could be a Zonda-inspired Utopia F - The Supercar Blog",
    "suggestedHook": "Hipercarros: Exclusive! Pagani’s next Hypercar could be a Zonda-inspired Utopia F",
    "summary": "Exclusive! Pagani’s next Hypercar could be a Zonda-inspired Utopia F The Supercar Blog",
    "sourceUrl": "https://news.google.com/rss/articles/CBMioAFBVV95cUxQUmJ3bkhjb0dRTXptbjVUYTBwZ1E2MndYNUZCUWhiVGp2WVNKSEg0WUkxM3dWX2kwTlNqSWVPdjRkTXBvYzR4eFR5NW90emlEdmpzTmZzN0pkM2c5bURTaGdqTDZ6ZWhUdWdZRHdQTEFCanBVYjRZTTN5aUMzQVBNV1A4QU40d00wMy11dkpKaV9RNVkxYkpWZ213SEJLZzZU?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-13T18:20:14.728Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1552176625-e47ff529b595?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mxm65g18-3zld",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "BMW M350 xDrive meets the V12 Ferrari Purosangue - Yahoo",
    "suggestedHook": "Hipercarros: BMW M350 xDrive meets the V12 Ferrari Purosangue",
    "summary": "BMW M350 xDrive meets the V12 Ferrari Purosangue Yahoo",
    "sourceUrl": "https://news.google.com/rss/articles/CBMihAFBVV95cUxQMnRHNTZrcDJpdGpHclJWLUd6b2x0TFFMVkdRYS0zM0dUSFpqLWp4R1ZuUHA3cS1MQVBQVzAteVViUlI3TDNVYnNrLWpiaEtjUUtRdGhwWGxNM1JEM2hIVDFHTE80NG9Pc3dhZVdRbzNHZDdGLWtfYjJ1dUE3dktDVHQxd2c?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-13T18:20:14.828Z",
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
    "id": "pauta-live-arquitetura-mxm65gi1-zhv1",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Abu Dhabi hosts its first international fine art auction as Collectors' Week realises $58m - The Art Newspaper",
    "suggestedHook": "Patrimônio & Leilões: Abu Dhabi hosts its first international fine art auction as Collectors' Week realises $58m",
    "summary": "Abu Dhabi hosts its first international fine art auction as Collectors' Week realises $58m The Art Newspaper",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiywFBVV95cUxNLXl5Y3Y5Mi1fS0ttcDdQWUJjMTNaSTQyY3pPX0F4bzIwdHdmQUJlRmxQYmdQcnhnS1NfX2hONVhTdURxZ0R0U19yZDI0Wkh4aUFfTVIzbWhScWVWNnZBM25ha1cwZUVVVlQzcmpPLXB1RTBrSEkyUThJUEN5bjF4eTRRXzllM0JuSWxMNkpCVzQ4OTlySmc3Q0VGUThJNnFlZzZET3pUQzU5NGgwaExqZ1RjX09yRFFNZEV3bHoyei1SdUVLWmNZWFlZVQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-13T18:20:15.433Z",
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
    "id": "pauta-live-arquitetura-mxm65gl9-qlil",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Rare Burmese ruby ring fetches $1.86 million at Christie's New York auction - inkl",
    "suggestedHook": "Patrimônio & Leilões: Rare Burmese ruby ring fetches $1.86 million at Christie's New York auction",
    "summary": "Rare Burmese ruby ring fetches $1.86 million at Christie's New York auction inkl",
    "sourceUrl": "https://news.google.com/rss/articles/CBMioAFBVV95cUxQVjVCWkMyVG5uT2ZsUWlkcXZfd2FFckZzTm5BVGtrb3IwZzBQaWM2clJxRkgxX2E1cm5WSTYzNXNZbVVqeXhmWEhkb3p2QXVZV1o0U2NLZ01KbmFVQjk0eGU2eGZHU2cwUi1sU2VZVmxyNTBxNkIyZnJjR3piLUZJSWRLNGpIM3hJamhPb18wQ2ZMaklBM2pGaDRTTUhlSlJB?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-13T18:20:15.549Z",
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
    "id": "pauta-live-relogios-mxm65ftk-81ez",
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
    "createdAt": "2026-12-13T18:20:14.552Z",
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
    "id": "pauta-live-relogios-mxm65fwx-nyx9",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "First Look – Czapek Bids Farewell to Lamé Dials with the Solid Gold Antarctique Mount Erebus “Aurum”",
    "suggestedHook": "First Look – Czapek Bids Farewell to Lamé Dials with the Solid Gold Antarctique Mount Erebus “Aurum”",
    "summary": "Unveiled in May 2020, Czapek’s integrated luxury sports watch, the Antarctique, was the answer to requests from shareholders and brand friends for an elegant sports watch with a distinct Czapek personality. Four years later, and again prompted by friends, Czapek expanded the collection with the Mount Erebus sub-line,",
    "sourceUrl": "https://monochrome-watches.com/first-look-review-czapek-geneve-antarctique-mount-erebus-aurum-lame-dial-specs-price-pics/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-13T18:20:14.673Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/12/Czapek-Antarctique-Mount-Erebus-Aurum-Featured-600x237.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mxm65g51-eb57",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Ferrari, Yacht, $784M Medicare Fraud: NJ Jury Convicts Telemedicine Company Owner - AOL.com",
    "suggestedHook": "Ferrari, Yacht, $784M Medicare Fraud: NJ Jury Convicts Telemedicine Company Owner",
    "summary": "Ferrari, Yacht, $784M Medicare Fraud: NJ Jury Convicts Telemedicine Company Owner AOL.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMigwFBVV95cUxNSlJJMlhzSTdJa2llbmRpdUF1dURONWhXMlB6NlFqMTNfdTk3S2FJM3dDd0VRY0FNY2luX19CNW4xRU5oT2JXNmYxQnRvdUJIbEZkUUlUMTBJeWIzT05yS3E1RnQxa0t0cEE3R010aTVWUVBDaVlqcmxfNUxxQWM4NzRxMA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-13T18:20:14.965Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1577735138919-91b6848511c8?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mxm65g9l-0mwk",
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
    "createdAt": "2026-12-13T18:20:15.129Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1562281302-809108fd533c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mxm65ggi-6m0e",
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
    "createdAt": "2026-12-13T18:20:15.378Z",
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
    "id": "pauta-live-arquitetura-mxm65ghk-8ju3",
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
    "createdAt": "2026-12-13T18:20:15.416Z",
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
    "id": "pauta-live-relogios-mxm65fxa-gzgg",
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
    "createdAt": "2026-12-13T18:20:14.686Z",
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
  },
  {
    "id": "pauta-live-arquitetura-mxl5pq6i-gs98",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Christie’s $8.5 Billion Total Is the Highest in Its 260-Year History - Observer",
    "suggestedHook": "Patrimônio & Leilões: Christie’s $8.5 Billion Total Is the Highest in Its 260-Year History",
    "summary": "Christie’s $8.5 Billion Total Is the Highest in Its 260-Year History Observer",
    "sourceUrl": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPS1V3T0JCMkQ4bFZxTk1uanhiRXpSOXRhYTB0NHlsMHJiMHZYREVFclp4VFZFWkhoR0k1NUVKYnhCbmlpeXRqclZlOEFQRm5DdTA1NkxNUk4yc2JyTnVwQjVZZFRWRG9KbFYtSjlFNDJKbDJ1aFZVZHFjUzcxMFQwbzFnOE1jbVFudllPVVV0eTFUb3NndXpsajFvcDU?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-13T01:20:15.306Z",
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
