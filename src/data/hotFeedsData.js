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
    "id": "pauta-live-supercarros-mxlr5b43-8s56",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Convertible Bugatti Tourbillon Could Arrive In 2027, Rumor Says - CarBuzz",
    "suggestedHook": "Bugatti Tourbillon: O V16 Híbrido de 1.800 cv com Instrumentação Suíça Analisado em Telemetria de Pista",
    "summary": "A lenda de Molsheim substitui o mítico bloco W16 por um V16 aspirado de 8.3L associado a três motores elétricos e instrumentação mecânica de titânio puro.",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE11YmY4Q2xCRkRpMkVxaTNvd2ljeVdtd0x6Wk1WUWpnQzB4LTV0Y2pTamZURURSbUotVjMtbTNmU0tzeUtfcmluLWZSc2V4LVRpZEVGMmFpZGVjYTFDd3pLM3FYSXRBUWRP?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-13T11:20:14.211Z",
    "validityHours": 24,
    "specsPreview": {
      "propulsao": "V16 8.3L Nat. Aspirado + 3 Motores Elétricos",
      "potencia": "1.800 cv combinados (9.000 RPM)",
      "painel": "Instrumentação esqueletizada em titânio e safira",
      "aceleracao": "0-100 km/h em 2,0s (V-Max 445 km/h)"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1660326040484-fc0cb33d0b23?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mxlr5b7l-0aoo",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "De Tomaso $2-Million Hypercar Is Finally Reaching Customers - Motor1.com",
    "suggestedHook": "Hipercarros: De Tomaso $2-Million Hypercar Is Finally Reaching Customers",
    "summary": "De Tomaso $2-Million Hypercar Is Finally Reaching Customers Motor1.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1fQlNSMWIwLURDRUhMM2VmX21SLTBqN3FoMHBmaVZYcnpXS01lazlBNnQyZTRUYVZZWTJyOGw1cHdUUFpYRnFtZXpkMHpPTmVuZHhEWjhIZkdNREJVbHFnSUdia1dMdExnWXlFZWtQM1VlQk0?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-13T11:20:14.337Z",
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
    "id": "pauta-live-supercarros-mxlr5bbf-b8e8",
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
    "createdAt": "2026-12-13T11:20:14.475Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1610880709844-b97111a986f7?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-destinos-mxlr5bgh-bscg",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Royal Group seeks 49% stake in German superyacht builder Lürssen - Yachting Pages",
    "suggestedHook": "Náutica de Elite: Royal Group seeks 49% stake in German Superiate builder Lürssen",
    "summary": "Royal Group seeks 49% stake in German superyacht builder Lürssen Yachting Pages",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOajhycVoyNExhZHRsWnZwUVFqLVRCZDRwT0hHUU8tazJ6eDhYMnlJckJ3NnFjY2ZjUFhsdnZTX0djQ1JSNkFxcjRwajJOamhzNjlLYWVQZi14R2NBNV9pVjFQMkJYMjZFYlZndk1EeU1VTS1GQzNBUUE4M2c4NXF4LTNWY3BPN1U2dmRLWUFkdEwzTG5JMFNKc05CSWtmZklKNG12RkgyUXBySkhrbGNuM3V0SQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-13T11:20:14.657Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1614350391736-ed8619d63c06?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-relogios-mxlr5bty-z9p3",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Inside The Record-Breaking Boom In Rare Watch Auctions - 10 Magazine",
    "suggestedHook": "Alta Relojoaria: Inside The Record-Breaking Boom In Rare Watch Auctions",
    "summary": "Inside The Record-Breaking Boom In Rare Watch Auctions 10 Magazine",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE5haHZ2b1pqWG9BQjdiWUFib3hoVWNoZlhuV01ZeERlbnpKbnVpS25XdEdpeldiaWZTUS1VcDVDaEJkWHlMQUEyYUhaM1V1ZlNpdmN5NQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-13T11:20:15.142Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mxlr5bqa-gxco",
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
    "createdAt": "2026-12-13T11:20:15.010Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-arquitetura-mxlr5bv1-0qjr",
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
    "createdAt": "2026-12-13T11:20:15.181Z",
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
    "id": "pauta-live-relogios-mxlr5b02-4vs8",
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
    "createdAt": "2026-12-13T11:20:14.066Z",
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
    "id": "pauta-live-relogios-mxlr5b32-3kx9",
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
    "createdAt": "2026-12-13T11:20:14.174Z",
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
    "id": "pauta-live-destinos-mxlr5b85-5fb0",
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
    "createdAt": "2026-12-13T11:20:14.357Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mxlr5bgr-5vei",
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
    "createdAt": "2026-12-13T11:20:14.667Z",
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
    "id": "pauta-live-arquitetura-mxlr5bpj-v09d",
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
    "createdAt": "2026-12-13T11:20:14.983Z",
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
  },
  {
    "id": "pauta-live-relogios-mxl5ppkh-rjn4",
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
    "createdAt": "2026-12-13T01:20:14.513Z",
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
    "id": "pauta-live-supercarros-mxkqplo8-0x4v",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Ferrari Hypersail takes Hypercar aero to the water - Live Sail Die",
    "suggestedHook": "Hipercarros: Ferrari Hypersail takes Hypercar aero to the water",
    "summary": "Ferrari Hypersail takes Hypercar aero to the water Live Sail Die",
    "sourceUrl": "https://news.google.com/rss/articles/CBMilgFBVV95cUxONUhTUE9fZUdQR1RkS0JsTjNLM3hTTy1GTVd0Q0syRHhKNmttbzJNbU5UUWl2ZEFWYnRrMy1YbEJ5MmIyTk1wdVRxRlI3WmZhbXM0V3JsanR3RDBxTk5VaVl4ejNvOVROd2c0aUZVc094OVdkclJlOXRIaGtkZlh6NUNGUWN0MDBlb0lhQlNTQkRIYmlzN1E?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-12T18:20:15.224Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1635488591151-c7a12939669b?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mxkqplcd-41hb",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Mark Wahlberg Linked to the Record-Breaking $59.5 Million Sale of a James Bond–Inspired Florida Estate",
    "suggestedHook": "Mark Wahlberg Linked to the Record-Breaking $59.5 Million Sale of a James Bond–Inspired Florida Estate",
    "summary": "The rapper-turned-actor is allegedly behind the record-setting deal for Villa Skyfall, an over-the-top spread designed by the developer Aldo Stark.",
    "sourceUrl": "https://robbreport.com/shelter/celebrity-homes/mark-wahlberg-villa-skyfall-james-bond-1238904773/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-12T18:20:14.797Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/Villa-Skyfall_Lead.jpg",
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
