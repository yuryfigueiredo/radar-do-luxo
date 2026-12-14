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
    "id": "pauta-live-supercarros-mxn6lk27-ttsu",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Ferrari CEO says million-dollar electric Luce was launched in the wrong colour - CarExpert",
    "suggestedHook": "Ferrari Luce: O Dilema de US$ 500k entre a Nova Era Híbrida e a Tradição dos Motores V12 Aspirados",
    "summary": "A Ferrari coloca em teste o apetite de seus clientes tradicionais em uma encruzilhada mecânica onde o rugido de 12 cilindros em 9.000 RPM permanece como o supremo refúgio tátil.",
    "sourceUrl": "https://news.google.com/rss/articles/CBMitwFBVV95cUxQQXRaNjM3WjdOeUctNmpFQXdZWmd0ZXlGU2dBcUxKVUJDRnpEU2JwYXBUOEdpX19zNFB2TWw5cDNPQ2RFSWY1RlJvVWhMeF84U09jVGVpT1pwUWc1ek1rbTBONkZ2eWJQeC1NNzZaSHU3VmphQndsWTdEQm1VblhmWnU0UWVwZ0hNRTFOWW5QclI4VkpQNzl3WkhDNUdFMkduU0Z0cTFkUktETUQ0X25Rd2VVSGdYT1U?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-14T11:20:32.719Z",
    "validityHours": 24,
    "specsPreview": {
      "avaliacao": "Faixa de US$ 450.000 a US$ 550.000",
      "arquitetura": "V12 aspirado clássico vs. Híbrido avançado",
      "peso": "Alívio extensivo com fibra de carbono",
      "telemetria": "Maranello Pure Dynamics"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1650444684180-3f72abb15263?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-mxn6ljxx-hmv2",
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
    "createdAt": "2026-12-14T11:20:32.565Z",
    "validityHours": 24,
    "specsPreview": {
      "propulsao": "V16 8.3L Nat. Aspirado + 3 Motores Elétricos",
      "potencia": "1.800 cv combinados (9.000 RPM)",
      "painel": "Instrumentação esqueletizada em titânio e safira",
      "aceleracao": "0-100 km/h em 2,0s (V-Max 445 km/h)"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1552176625-e47ff529b595?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-relogios-mxn6ljbg-yamo",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Introducing – A Limited Edition Singer Caballero Titanium for Ahmed Seddiqi",
    "suggestedHook": "Apresentação: A Limited Edition Singer Caballero Titanium for Ahmed Seddiqi",
    "summary": "Founded in 2017 by watch designer Marco Borraccino and Singer Vehicle Design’s Rob Dickinson, Geneva-based Singer Reimagined quickly made its mark with the motorsport-inspired Track1 chronograph. In 2025, the brand released its first time-only watch, the Caballero, powered by its proprietary calibre 4-Solotempo. Now,",
    "sourceUrl": "https://monochrome-watches.com/limited-edition-singer-caballero-titanium-for-ahmed-seddiqi-white-dial-introducing-price/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-14T11:20:31.756Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/12/Singre-Caballero-Sayyid-Titanium-UAE-Limited-Edition-for-Seddiqi-Featured-600x237.jpg",
    "imageIsFallback": false,
    "status": "published"
  },
  {
    "id": "pauta-live-arquitetura-mxn6llom-fdjc",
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
    "createdAt": "2026-12-14T11:20:34.822Z",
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
    "id": "pauta-live-relogios-mxn6liv9-19ip",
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
    "createdAt": "2026-12-14T11:20:31.173Z",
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
    "id": "pauta-live-relogios-mxn6ljn8-6jsy",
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
    "createdAt": "2026-12-14T11:20:32.180Z",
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
    "id": "pauta-live-destinos-mxn6lko4-tq7h",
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
    "createdAt": "2026-12-14T11:20:33.508Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1783408360163-3ad59ed27c25?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mxn6llad-d5im",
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
    "createdAt": "2026-12-14T11:20:34.309Z",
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
    "id": "pauta-live-arquitetura-mxn6llgw-n4e4",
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
    "createdAt": "2026-12-14T11:20:34.544Z",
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
    "id": "pauta-live-arquitetura-mxn6llzy-6p6e",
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
    "createdAt": "2026-12-14T11:20:35.230Z",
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
