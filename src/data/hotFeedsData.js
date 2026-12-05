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
    "id": "pauta-live-supercarros-mxaqmlx0-ygo0",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 90,
    "rankingTier": "A",
    "originalTitle": "Bugatti’s One-Off Hypercar Inspired by a Lost Legend Has a New Owner - Autoblog",
    "suggestedHook": "Hipercarros: Bugatti’s One-Off Hypercar Inspired by a Lost Legend Has a New Owner",
    "summary": "Bugatti’s One-Off Hypercar Inspired by a Lost Legend Has a New Owner Autoblog",
    "sourceUrl": "https://news.google.com/rss/articles/CBMingFBVV95cUxNbGlTTEZSVEUtbUpkbGJWalItZG5mN3BzdTZISTZRYjVxdGVTYXoycURPbkFtQzdDUDA4c3JTbGx6bjFkQ1AwTTE4WlJabWxFNXV5U1RjYmFMdTE3OERoUk5DQXc3MDl5bTRuOUhIamJVNzFleVJpV1RUd3QyRW13elZDdU52OF9Qdk5xMS0zSjZzMjhtQkxjYkVlMm9Xdw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-05T18:20:13.812Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1766353134008-bb3b8b99ddd2?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-destinos-mxaqmm3n-lklx",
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
    "createdAt": "2026-12-05T18:20:14.051Z",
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
    "id": "pauta-live-supercarros-mxaqmlxk-von4",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Ferrari F40 Records Set To Be Smashed? - duPont REGISTRY News",
    "suggestedHook": "Hipercarros: Ferrari F40 Records Set To Be Smashed?",
    "summary": "Ferrari F40 Records Set To Be Smashed? duPont REGISTRY News",
    "sourceUrl": "https://news.google.com/rss/articles/CBMisAFBVV95cUxOdklOOGhwQVBsS0ZYMzFmVjExS1RTZWxZWEJRb1pQX1FEVGFJdGQ1V0NHbWUzQ090M0ZMaG9sVUpBYXpESFVGYWNZUUFpNWVZZS1OTjlNMlVLSV9UTEYxMjFqWlpxTWFKTEN5WGRISHRRaEpnWEg5VWRNTG56S1BEamcxcDB1NjZXdnRXbWFvMWtzTkZFbndLOTd3UVRCLUFvWGY5bGJLZUU5VF9BQzJ5cg?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-05T18:20:13.832Z",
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
    "id": "pauta-live-relogios-mxaqmmg5-x1r6",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Patek Philippe 5374/300P With 228 Baguette Diamonds Headlines Sotheby's Original Owner Collection - stupidDOPE",
    "suggestedHook": "Patek Philippe 5374/300P With 228 Baguette Diamonds Headlines Sotheby's Original Owner Collection",
    "summary": "Patek Philippe 5374/300P With 228 Baguette Diamonds Headlines Sotheby's Original Owner Collection stupidDOPE",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiR0FVX3lxTE5MS2llajlSWnJiT2t5WDlTLXhPUFN1WWFkVjZYSXo4QW9qbThDTEYza1psZmxGNFJSdEl4RDZGdVhiNVZWNFFj?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-05T18:20:14.501Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-destinos-mxaqmm6v-s0h4",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Ferretti Group to invest more than 30 million euros to double superyacht capacity in Ancona - Forbes Australia",
    "suggestedHook": "Náutica de Elite: Ferretti Group to invest more than 30 million euros to double Superiate capacity in Ancona",
    "summary": "Ferretti Group to invest more than 30 million euros to double superyacht capacity in Ancona Forbes Australia",
    "sourceUrl": "https://news.google.com/rss/articles/CBMilwFBVV95cUxObmdLV2tkZU5IY3dBY0xoSUgxNlROOGNUSU1lSW5NVWN3RFVkYnhFMkJfemZkRjRIa2FjWG5Qd25QMVhQRUZCbzF4OTM3bC1RSk1GbVZrS1JLaHNYRmtzejIteC1OOWJnNlAzQXlmemp4T2JYUnh5XzVLUzNpWXRQX1hzaC1UTHRMWlE1anpvbGQxNExDMDBN?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-05T18:20:14.167Z",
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
    "id": "pauta-live-arquitetura-mxaqmm3z-ax2l",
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
    "createdAt": "2026-12-05T18:20:14.063Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1783408360163-3ad59ed27c25?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mxaqmmdf-n7ef",
    "source": "Google News Superyachts",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Graveyards of the superyachts: After a £38million Russian vessel was found languishing in a London dock, the Mail tracked down a whole fleet of oligarchs' gin palaces impounded all over Europe - and it's costing taxpayers a fortune to keep them afloat - Daily Mail",
    "suggestedHook": "Graveyards of the superyachts: After a £38million Russian vessel was found languishing in a London dock, the Mail tracked down a whole fleet of oligarchs' gin palaces impounded all over Europe - and it's costing taxpayers a fortune to keep them afloat",
    "summary": "Graveyards of the superyachts: After a £38million Russian vessel was found languishing in a London dock, the Mail tracked down a whole fleet of oligarchs' gin palaces impounded all over Europe - and it's costing taxpayers a fortune to keep them afloat Daily Mail",
    "sourceUrl": "https://news.google.com/rss/articles/CBMitAFBVV95cUxOaVJ2Qmd5RWR1QmJrSU82LTR1dFFNS2Qya1NjZW9sQ01uQmlXOHhVSmpzbnBDT2ktVEhoaHpxeEFlMm4yZXJ3MjBWX284cm14b2NPN05KSEtXdzFyLVd0Q3pOSE1lN3psaVVzRFJVdFI3Q2VManVOY1I0R3NFMm95dzFTWXM4am1yRFhfYjB1VTVzQkhYdDA2dGJ1a0pZTjhsRnUyczdEemxBMWZFdGVpTXg2WWTSAboBQVVfeXFMTmR6UjhUNG5FWEdSZExwRFlJNUdfRHFUUzJTRXViazNIZ3VGNjRxZnNSZDNXcnNtSFptbjYxLWlFMzV0SGxEM3V1a2JTd0tTLVJKXzBxRmFvc2FaVFJ4b3BFTEl0Y2Uza2pNNUNGN1A5VV92OFotUnpENWhYcFZDbVdZSk9OTktYMkU3MS14Z2NCYmt5ZFZGeVUxWWs4cGJ1ak9xa0lmSHpfSUU4REZoei1xUjVvbFpuOHd3?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-05T18:20:14.403Z",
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
    "id": "pauta-live-supercarros-mxaqmlv9-iblo",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "WEC News: Ferrari Names Its 2027 WEC Hypercar the 499 P2, Drawing on Historic Prototype Heritage - AutoRacing1.com",
    "suggestedHook": "WEC News: Ferrari Names Its 2027 WEC Hypercar the 499 P2, Drawing on Historic Prototype Heritage",
    "summary": "WEC News: Ferrari Names Its 2027 WEC Hypercar the 499 P2, Drawing on Historic Prototype Heritage AutoRacing1.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMizgFBVV95cUxPQlYwSmFsUHlKSmZnNFV0c2NoUDNaanctelZ2Rzl2WVJ1dXR5R3dkbDd2bkJrc3BUQmwtaVJhbUM5TjI0ZkJvRENiUzkzTi1uZ1VTdkswUVI0NGJ4RnFPRnl0UWkzY05nbUMwc1JNa3E5Y3NkM3hBcUFNcy0zWkxDNS12c1ZCMFNYWFZGRWp4QndDY1ZRQ19SNV9LUlI1emVmYXVFaDU3QUlUV3hUY3h3R05NUFMzdmNqSm5QQU1NNFBLblR0clJ0a0FaZDEydw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-05T18:20:13.749Z",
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
    "id": "pauta-live-relogios-mxaqmmf6-bs43",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Rare Cartier Watches Head to Sotheby’s Abu Dhabi Auction - JCK",
    "suggestedHook": "Alta Relojoaria: Rare Cartier Watches Head to Sotheby’s Abu Dhabi Auction",
    "summary": "Rare Cartier Watches Head to Sotheby’s Abu Dhabi Auction JCK",
    "sourceUrl": "https://news.google.com/rss/articles/CBMigwFBVV95cUxOeWhqVUdDc0FnNVJBVnFQaTRTVFJodUVsWUl0N2hlX2FfQUR0RFZCaGRrc1g0ZFM2RGZlRDREVXprMUhXeWtyYTRhU3RUUTBwa3p4QWlTZmd0eFNzamQzNDJNbzA3SGFDTjh2bVIzNmx2WG5ydUFxME9wTlpnek5rRG1TMA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-05T18:20:14.466Z",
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
    "id": "pauta-live-arquitetura-mxaqmmeo-i7jm",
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
    "sourceUrl": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE84Tl9ldWxBMFdJdnNONFFqaWx1VGFaVk12VjZ1OVcwTjhmMmU5aW1GNkFVMW5QeDVqUHE4OVYzaXBod3ViTlV3ek8yT3Y3djRwT2tNeG5scGV2QQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-05T18:20:14.448Z",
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
    "id": "pauta-live-destinos-mxaqmm7s-xdqd",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Southern sojourn for Below Deck super yacht owned by Texan billionaire - Stuff",
    "suggestedHook": "Náutica de Elite: Southern sojourn for Below Deck super yacht owned by Texan billionaire",
    "summary": "Southern sojourn for Below Deck super yacht owned by Texan billionaire Stuff",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxPdEtERjlNZWZIUURybm5IYWhHVTA1eUltVkg2c0c1XzVQVy11YXFMbWR6OXZ6Yk9Ga3VHNFYwcU8xQm42TjdVNml4ckdLYzVETzY1VTZrem9xVGl0X2xYcmcwSFhPdlh0MDVWc0NFQld2eU9ETVh6a2JKaEluenA5VU1MTUZXSGNBc0MyV1RHWHg2dFlXNVlOcEU1SlhXYTQ4dXpLaFhsRXg?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-05T18:20:14.200Z",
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
    "id": "pauta-live-relogios-mxaqmlsi-8cvj",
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
    "createdAt": "2026-12-05T18:20:13.650Z",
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
    "id": "pauta-live-supercarros-mxabmh49-ns2j",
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
    "createdAt": "2026-12-05T11:20:13.353Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1577735138919-91b6848511c8?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mxabmgzb-bwwy",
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
    "createdAt": "2026-12-05T11:20:13.175Z",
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
