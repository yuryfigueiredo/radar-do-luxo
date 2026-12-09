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
    "id": "pauta-live-destinos-mxgge6gw-ggyh",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Superyacht Asking Prices Fall Across the Market in 2026, Brokers Record $1.28 Billion in Cuts - Wisevoter",
    "suggestedHook": "Superiate Asking Prices Fall Across the Market in 2026, Brokers Record $1.28 Billion in Cuts",
    "summary": "Superyacht Asking Prices Fall Across the Market in 2026, Brokers Record $1.28 Billion in Cuts Wisevoter",
    "sourceUrl": "https://news.google.com/rss/articles/CBMifkFVX3lxTE9qc2pydkR3YTRacUVQcDB2bHBINmhDeG9la09aSGdNYmY2ZV9CbFBxWHlCcEZiRFc5NWRRak5abVRrX0pmOTVNZ2w2ZW1rcWk0ZW53TFJBd3BDSTNaTDd3d0FIS3RMenVsZ0VDQnVMZGtvTEdVT3lVXzAyZ3dGZw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T18:20:21.440Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1604737637145-48cc31d160eb?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-destinos-mxgge6h5-0idz",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Billionaires Bring Superyacht Fleet to St. Barts for New Year's, With Rentals Reaching $3 Million a Week - Wisevoter",
    "suggestedHook": "Billionaires Bring Superiate Fleet to St. Barts for New Year's, With Rentals Reaching $3 Million a Week",
    "summary": "Billionaires Bring Superyacht Fleet to St. Barts for New Year's, With Rentals Reaching $3 Million a Week Wisevoter",
    "sourceUrl": "https://news.google.com/rss/articles/CBMikAFBVV95cUxNRnh0MnRiSmZCRkZTZjhXemhaTDlHSGFzWTlPV3ZlUGplY29ndFJhR0ZrTzNyTGl5R01kWW8tMndvNlA1dDhSeWYxTUNqbUQyclJKb1Bub2JiQWpVR21tdU9jblpfYmhYbjN4NXZ1YnlNMm5UWUg3Zzl3NUx5R3J3Y25WWFl1bkp5bGRoY2lVN0o?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T18:20:21.449Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1562281302-809108fd533c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-arquitetura-mxgge6kd-hqv9",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Prized Baubles: The Rare Jewels Captivating Global Auction Collectors - Outlook Luxe",
    "suggestedHook": "Prized Baubles: The Rare Jewels Captivating Global Auction Collectors",
    "summary": "Prized Baubles: The Rare Jewels Captivating Global Auction Collectors Outlook Luxe",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxPeFktS3VzMXE5Z3d2NEtjX2ZRS3ZOSlcySEN2UU1rX25MN0pRb1NocUdUNmVVMUlYMzQ3d0JMU2wzeWwzcWVReWJteldLVnZuUi1HNmtZZk8tcDE5NmRVcW5BaUFkR1FDZWxONkFHakxXeTRJMklTbzRVNzlfYUU0SFRGd09GdFNZZ1E2RzlkLTRLY2xWRUZWRnRDTm5iWUNVQlVVeWtlU2dyTzJDeVBpMnNfTE1IWXludVh6UXB5M0h2MDJSTkhpX1JMbkExbWwxREHSAdIBQVVfeXFMT3hZLUt1czFxOWd3djRLY19mUUt2TkpXMkhDdlFNa19uTDdKUW9TaHFHVDZlVTFJWDM0N3dCTFNsM3lsM3FlUXlibXpXS1Z2blItRzZrWWZPLXAxOTZkVXFuQWlBZEdRQ2VsTjZBR2pMV3k0STJJU280VTc5X2FFNEhURndPRnRTWWdRNkc5ZC00S2NsVkVGVkZ0Q05uYllDVUJVVXlrZVNnck8yQ3lQaTJzX0xNSFl5bnVYelFweTNIdjAyUk5IaV9STG5BMW1sMURB?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T18:20:21.565Z",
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
    "id": "pauta-live-relogios-mxgge5cz-6mot",
    "source": "Robb Report Global",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Takashi Murakami Unveils His Watch Brand Time Objects With the ‘Skull Flowers’ Tourbillon",
    "suggestedHook": "Alta Relojoaria: Takashi Murakami Unveils His Watch Brand Time Objects With the ‘Skull Flowers’ Tourbillon",
    "summary": "Prices for the eye-catching pieces start around $101,000.",
    "sourceUrl": "https://robbreport.com/shelter/art-collectibles/takaski-murakami-time-objects-debut-1238900674/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T18:20:20.003Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/TMurakami_TimeObjects_Tourbillion.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mxgge5gg-w5tj",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Inside The Manufacture: La Pierrette – Where The Jewels In Watch Movements Are Made",
    "suggestedHook": "Inside The Manufacture: La Pierrette – Where The Jewels In Watch Movements Are Made",
    "summary": "Inside the Le Brassus manufacture, where 60 million jewels are made each year for Rolex, Patek Philippe, and more.",
    "sourceUrl": "https://www.hodinkee.com/articles/la-pierrette-makes-the-jewels-in-the-crown-and-just-about-every-other-swiss-brand",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T18:20:20.128Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/ace7e878-63cf-4d8a-a2af-0e54aeee59b6/LPHero2.jpg?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mxgge5nq-qacs",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Bugatti’s Latest Tourbillon Is One Even Its Wealthiest Buyers Can’t Have - Yahoo Autos",
    "suggestedHook": "Bugatti Tourbillon: O V16 Híbrido de 1.800 cv com Instrumentação Suíça Analisado em Telemetria de Pista",
    "summary": "A lenda de Molsheim substitui o mítico bloco W16 por um V16 aspirado de 8.3L associado a três motores elétricos e instrumentação mecânica de titânio puro.",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPRHYxTk1pS21ndnpiTGo1ajhIOVNiWEtWNFc4TVdoMjlRMzM1VlVQYWxWOGRKZzI2dV80VWtQd3RfMkd3d1MxVU9tZ2Mtb2xXUjlZU2RlN2gzRDRPU1lINmQzQkNsZUJWVlk1ckVuMzNTbnJYVjRlUjZlcTdqbktQZ0Y2VmNfdXFvbGVHLWNuUURJc2xqY0I5WUF3S1M2SGxQZ2xFTXByM2xtREE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T18:20:20.390Z",
    "validityHours": 24,
    "specsPreview": {
      "propulsao": "V16 8.3L Nat. Aspirado + 3 Motores Elétricos",
      "potencia": "1.800 cv combinados (9.000 RPM)",
      "painel": "Instrumentação esqueletizada em titânio e safira",
      "aceleracao": "0-100 km/h em 2,0s (V-Max 445 km/h)"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1660326040484-fc0cb33d0b23?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mxgge5e2-5dwo",
    "source": "Robb Report Global",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "The Famed 377-Foot ‘Pelorus’ Superyacht Just Sold to a New Owner",
    "suggestedHook": "Náutica de Elite: The Famed 377-Foot ‘Pelorus’ Superiate Just Sold to a New Owner",
    "summary": "The legendary Lürssen, which has ties to Roman Abramovich, David Geffen, and Samuel Tak, was last listed for around $174 million.",
    "sourceUrl": "https://robbreport.com/motors/marine/lurssen-superyacht-pelorus-sold-1238900620/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T18:20:20.042Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/Pelorus-Superyacht.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mxgge63e-eyp8",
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
    "createdAt": "2026-12-09T18:20:20.954Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mxgge5o1-z1d6",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Cauley Ferrari of Detroit Delivers Its 2nd Ferrari F80 Hypercar - duPont REGISTRY News",
    "suggestedHook": "Hipercarros: Cauley Ferrari of Detroit Delivers Its 2nd Ferrari F80 Hypercar",
    "summary": "Cauley Ferrari of Detroit Delivers Its 2nd Ferrari F80 Hypercar duPont REGISTRY News",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiswFBVV95cUxNMGowa0FKbFhfZkRmb25RSXBsMGExYXFld2dNMWFpNXhtSElrdVF0UzMxcF9mbmlZVHJKRHdjR1kxWGVfek9jTm0tcEpWV3BaWllkZEdmcnVfUWNrNVVkLWNVckpYWkJCNmphdHg1TWJmX0dqVEtfMHVjS0YySmhhOXBocC12OElZM0t0b1dCQWI5UTU5bF85azdreUdtVFBiN3hFZ19UV1JiYS1mbGMzWG81Yw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T18:20:20.401Z",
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
    "id": "pauta-live-arquitetura-mxgge6nd-zr2a",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Auction house unveils 1,098-carat diamond ahead of historic sale - Jeweller Magazine",
    "suggestedHook": "Patrimônio & Leilões: Auction house unveils 1,098-carat diamond ahead of historic sale",
    "summary": "Auction house unveils 1,098-carat diamond ahead of historic sale Jeweller Magazine",
    "sourceUrl": "https://news.google.com/rss/articles/CBMisAFBVV95cUxQaHFNTC1sTzJtcUc2OURtWmZrb3hFVGNSbnE4S1oyamhldW00djJyYzM0NjRWbzM2cjhJbzBBdVl3NktfdC1qYzRQM1Z3bGJITWdIZHl1U1NYdk9uY25jOFFHZHIwVjFJX2tQNjBiWnhqZ2l4RHJHdFBicE5PQkoySnlwbzA4MjFlb3FDMGtycHFBY2lkN2F4NzVhSlhMTms1NjVmRGFlTkxodlBpbWlsUQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T18:20:21.673Z",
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
    "id": "pauta-live-supercarros-mxgge5ls-t41c",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Ferrari N.V. (RACE) Has Repurchased 2.3M Shares for €736.5M Since January - TradingView",
    "suggestedHook": "Hipercarros: Ferrari N.V. (RACE) Has Repurchased 2.3M Shares for €736.5M Since January",
    "summary": "Ferrari N.V. (RACE) Has Repurchased 2.3M Shares for €736.5M Since January TradingView",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiywFBVV95cUxQOEczRFFHWjlaNHlZOGZZQmhBWkN0YzY2UUpwUGlNOVJZX1d6S3V3ajQ1VnpBUldaUzRPV2RHOWV2OVdiaHN4UlBobG0xamxCVlp4S2dZbFF2aV9oSWlPZmp6aFdPUlZjSDJ3OWNMalo4Q2JjRUlhVkc2bHdydXZIT1FYQy1JWllZQ2tLaThtcERUMDNaZEtRNnZUX0lUTFdhOFh2d2dWR2J1TWxnelYzME9LUmJ6NEtPZnhpTkpkN1pYZGo0R1k3WDBMQQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T18:20:20.320Z",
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
    "id": "pauta-live-relogios-mxgge5jl-lvxw",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "First Look – The Krayon Anyday, A Mechanical Calendar That Puts the Month in View, Now in Rose Gold",
    "suggestedHook": "First Look – The Krayon Anyday, A Mechanical Calendar That Puts the Month in View, Now in Rose Gold",
    "summary": "Most calendar watches answer one question: what is today’s date? The Anyday answers another: what does the rest of the month look like? It comes from Krayon, the Neuchâtel indie founded by watchmaking engineer and designer Rémi Maillat. The brand builds its watches around natural cycles. The Everywhere and Anywhere",
    "sourceUrl": "https://monochrome-watches.com/first-look-krayon-anyday-rose-gold-independent-watchmaking-calendar-in-house-specs-price-review/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T18:20:20.241Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/12/Krayon-Anyday-Rose-Gold-Featured-600x237.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mxg1e0s1-3rsi",
    "source": "Robb Report Global",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Rolls-Royce’s Latest Ultra-Limited Spectre Is a Blue Beauty",
    "suggestedHook": "Hipercarros: Rolls-Royce’s Latest Ultra",
    "summary": "The Boscombe Blue EV is a tribute to a 70-year-old airspeed record.",
    "sourceUrl": "https://robbreport.com/motors/cars/rolls-royce-spectre-spectre-airspeed-variant-1238898037/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T11:20:19.825Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/rolls-royce-black-badge-spectre-airspeed-priviate-collection-01.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mxg1e0xu-glyf",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Ferrari CEO Blames the Luce’s Blue Paint—Yet the First One Sold for $40 Million - MotorBiscuit",
    "suggestedHook": "Ferrari Luce: O Dilema de US$ 500k entre a Nova Era Híbrida e a Tradição dos Motores V12 Aspirados",
    "summary": "A Ferrari coloca em teste o apetite de seus clientes tradicionais em uma encruzilhada mecânica onde o rugido de 12 cilindros em 9.000 RPM permanece como o supremo refúgio tátil.",
    "sourceUrl": "https://news.google.com/rss/articles/CBMivgFBVV95cUxON2JBa1F1a256NlZoV082X3hyU2VKTUhtZ0JOUlNCWnR4VV9IZTZhelFUTnRBSmVuSGVJTlF6eXJvQWVGOXB1NnNsc2hBRENKR1phN3JYRVJkbW1rSXRTazhMT1FCVnlqVnRXdHNJUVNxRW8yT0NWX2poZkVWRTZOZjZQY1d5aXpWTm1DR0FvSHZiMHcyanlIVFhJSi1RZVVZUFdsX0Z1dGY3ODJYSXI4a2pwRk5tZ0RlN1NXV0dn?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T11:20:20.034Z",
    "validityHours": 24,
    "specsPreview": {
      "avaliacao": "Faixa de US$ 450.000 a US$ 550.000",
      "arquitetura": "V12 aspirado clássico vs. Híbrido avançado",
      "peso": "Alívio extensivo com fibra de carbono",
      "telemetria": "Maranello Pure Dynamics"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1661311928884-7e36f478109f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mxg1e0uf-ibw6",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Introducing: \"The Pursuit Of Time,\" A New Book From Roger W. Smith OBE, Published By Hodinkee",
    "suggestedHook": "Apresentação: \"The Pursuit Of Time,\" A New Book From Roger W. Smith OBE, Published By Hodinkee",
    "summary": "To celebrate 25 years as a brand and far more as a watchmaker, Smith turned to Hodinkee with an idea for a book that could chronicle his journey. It's now available to order and includes untold stories, technical notes, and even full production records of the watch Roger has made.",
    "sourceUrl": "https://www.hodinkee.com/articles/a-new-book-from-roger-w-smith-published-by-us-at-hodinkee",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T11:20:19.911Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/6f71d42d-f134-4ad2-91cb-a2fec99cefcf/EY6A6379-Edit.jpg?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mxg1e1l3-3czx",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Sotheby’s takes New York watch auction bonanza to $173 million - WatchPro",
    "suggestedHook": "Alta Relojoaria: Sotheby’s takes New York watch auction bonanza to $173 million",
    "summary": "Sotheby’s takes New York watch auction bonanza to $173 million WatchPro",
    "sourceUrl": "https://news.google.com/rss/articles/CBMifEFVX3lxTE5xbWJLS2o0ZWhCQVBEcWdfSVRRYTVtUlFScmZzYUNlSzc3bndfMWpVS3N1SG1FbjZwY2IyWGNQYnVDNHJ1bkg3Y2swTUMwUWRBMHpwUlJ5a3RYSnJmQWFCYk8xSmFacGwyTjNtRl9xd3VGLXo5Vm9JVG9ubW0?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T11:20:20.871Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mxg1e0r5-03k4",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "This $5 Million Sicilian Villa Stars in the Netflix Limited Series ‘A Couple of Lies’",
    "suggestedHook": "Patrimônio & Leilões: This $5 Million Sicilian Villa Stars in the Netflix Limited Series ‘A Couple of Lies’",
    "summary": "The 19th-century residence in Noto was originally built for a marquis and a prince.",
    "sourceUrl": "https://robbreport.com/shelter/homes-for-sale/villa-cozzo-tondo-sicily-netflix-1238896810/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T11:20:19.793Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/Villa-Cozzo-Tondo_Study.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mxffyfmk-nf2e",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Michael Jordan's Hypercar Club Is Complete: Hennessey Finishes The Last $3 Million Venom F5 Carbon Series - AutoSpies",
    "suggestedHook": "Michael Jordan's Hypercar Club Is Complete: Hennessey Finishes The Last $3 Million Venom F5 Carbon Series",
    "summary": "Michael Jordan's Hypercar Club Is Complete: Hennessey Finishes The Last $3 Million Venom F5 Carbon Series AutoSpies",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi_AFBVV95cUxQZFBfX1BzV1RTeEFKam9pVkxlLUdFa0JuU1owSkgzQU1LajFJWU92X18yZklOWC1vSDVHMWtSRjk4X3h5cWI0SFM2SHkxZzBwLWF3WklscGJlUlF0TWE2R29nTFdQdlNvX3QxNjMtVzlicm1qSHczSjN3WEVSampRX2NLOUxaZHp2b0ZOM2RqWDNxODFjS1BFeG9taWdTVVAySUFadHpwMXFScFVINlB3UnJrZEVrYVgtMWpWUEdZZ09SdDVoOEFMMXFTOEw4c1JlMTVxVjloZmEzMnRESTlhTGdGcVZSaUZvaHQwYXk4b09GMzZNTEFULXh0bTc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T01:20:20.636Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1661311928884-7e36f478109f?auto=format&fit=crop&q=80&w=1400",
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
