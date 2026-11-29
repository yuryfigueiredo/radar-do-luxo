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
    "id": "pauta-live-supercarros-mx1qzfu6-wqfy",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 91,
    "rankingTier": "A",
    "originalTitle": "Hagerty (HGTY) Backs First Paris Auction For Rare Ferrari Collector Cars - Yahoo Finance",
    "suggestedHook": "Hipercarros: Hagerty (HGTY) Backs First Paris Auction For Rare Ferrari Collector Cars",
    "summary": "Hagerty (HGTY) Backs First Paris Auction For Rare Ferrari Collector Cars Yahoo Finance",
    "sourceUrl": "https://news.google.com/rss/articles/CBMimwFBVV95cUxNM1Q5WEROM3hqTG9DVVhTUnhlMEtiUXB3Y3dFUWRsYUZzQ3JXZ0Q0VUY4QnlrN2JZSWlQUWRSelY5WkxxcEdINjVBbW1NLXIwc3pnRlh2QVJJdzNwVXQxUTdZSkVKRk1RWHJPZDJCS3E5UlhpZWxPV3RveWtDcUsxRlZsNFJaUTVHejdET2dDUUlCbENWMUMyNU5nbw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-29T11:20:16.878Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mx1qzfv9-ugju",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Dealer Selling Rare Ferrari SF90 XX, Can You Afford This Hardcore Supercar? - autoevolution",
    "suggestedHook": "Hipercarros: Dealer Selling Rare Ferrari SF90 XX, Can You Afford This Hardcore Supercar?",
    "summary": "Dealer Selling Rare Ferrari SF90 XX, Can You Afford This Hardcore Supercar? autoevolution",
    "sourceUrl": "https://news.google.com/rss/articles/CBMivAFBVV95cUxPUENxOFZ5ZDYyaFNFUGhYZHptUmJWV0pzMXlKVTlLTE5PMkVUUW9hWUlSajh6Q0EwajhvR1VVUTFWNU96MTd1bnk5UXp4cVY5bDBsZGNKVVJGc29rU2U4WDVOSWVROUYtMm5BRUVuRk1qZ2JYNkZkSUs1OTZiUlA4T3Y1bGsteW9QTDdCWVRXODZ5enVCUjNhNWhiN1Q5a0xZOFhWT05QWEhJdF9pbGFfYzFSQVZKMU9jOUwzVA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-29T11:20:16.917Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1577735138919-91b6848511c8?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-destinos-mx1qzfy6-vyky",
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
    "createdAt": "2026-11-29T11:20:17.022Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1621277224630-81d9af65e40c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mx1qzfqf-rfl5",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "At 75 years old, a Japanese man is selling his Ferrari, which he bought for less than $400,000: in 30 years he has turned down three offers and received one for $17 million - MARCA",
    "suggestedHook": "At 75 years old, a Japanese man is selling his Ferrari, which he bought for less than $400,000: in 30 years he has turned down three offers and received one for $17 million",
    "summary": "At 75 years old, a Japanese man is selling his Ferrari, which he bought for less than $400,000: in 30 years he has turned down three offers and received one for $17 million MARCA",
    "sourceUrl": "https://news.google.com/rss/articles/CBMizgJBVV95cUxOVU1ENFN2TVQ3ZWpBRGFfTENRRXJXT0RJbVFTdzltT1JDLUlHS0JnN1M0YjBMSldmbUJkSUl1RlNlUHI3S0ZoVVNJZmJXQ1hsQ2duMkx6TGtWRG9SUUJxY01JT25NT3VHQVM0RFgya0twUlJnTzNJWUw3eWo5U0FUM0c3UlRxTkxGVFh3NFBoXzBNZEs4SVBlanFQUnFZWF9XSk9mckp4VllZZzVtcmtXbE9CdmU3RXRxS0dISVdnV2dKVmg1dXdwMjU5bHF4ak1oNkVlY3BNSUlwTFlzVW9WVHdmTFFwRTZWV05yWWVQTUlyVC1zbVFDby1zUmlVbU5mX25TdUZWZTFwc0FiU0VtR1BRRHEzUC0yYVRnOFhoLUNHSVBlUGtWWWx0LUNPMzRBRVl1VndOS2ZMOXVqTTE5YmpRMTJoc0xOQ0Q5c2h30gHOAkFVX3lxTFBDbUx0LU1RanA4OU9fb3NGMkZrelIwVnJjdm1ILWR1RFU4ZFJENHlPSndOa0MyMGdlX29LUE13S2NUNzVFZENnMDhCQi0tbkdFNTlaNDFSdTlUQ2tFWlFkTHVONVB5bzNNcFVWTk5LbnFPWXJEeDZnV3F6UHhwYl9VRmQ0MWNncHRNN2NmbEQtUklEbElJU1Y0LUZ2bmRBZUExRnYyM0paTGFWQk9MbzlHRGt3RVZPQUFVeWtSV09wUWtyNnRZRXJnUU95RUd1Y3BXZTJNaEp1NnZHTWIyVFd0R0I4aGZvRWhmcl9OVFJRSFA3YnBzVmhXelQxcDFuU2xVbnJ1c1hVNkhWUmgtUEhQN2lCZFFLV3IxcmR0ODVEUTk1VFdGNDB0UG5hNTRiZG1nbVlXLVdCYTU3RzYwQWc3Y2ZqS2tlMUJaY3huc0E?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-29T11:20:16.743Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1731770758454-9d283a702306?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-destinos-mx1qzfwa-dz2e",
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
    "createdAt": "2026-11-29T11:20:16.954Z",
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
    "id": "pauta-live-destinos-mx1qzg25-2y9w",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Millionaires Moving To UAE Boost Demand For Superyachts - MENAFN.com",
    "suggestedHook": "Náutica de Elite: Millionaires Moving To UAE Boost Demand For Superyachts",
    "summary": "Millionaires Moving To UAE Boost Demand For Superyachts MENAFN.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMijgFBVV95cUxQaTA5R09iYmRaNjlFTi1Pano5dFRQN19uUi1xbjFIVXBPNXY1dm5NNjhQblYwV2NGYTdEMEFFNlU3U19tMzduX1RlMWxNWEFYRXhJSVlrYlpEMVRkdmNLazkxak8wMGwwNVNrWHJrb1F3WXFQR0I0bnVPYVFEbjVQcDRQUWJpUlNSYmRpM1NB?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-29T11:20:17.165Z",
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
    "id": "pauta-live-arquitetura-mx1qzfyg-2acy",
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
    "createdAt": "2026-11-29T11:20:17.032Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1604737637145-48cc31d160eb?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-arquitetura-mx1qzg2q-chw3",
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
    "createdAt": "2026-11-29T11:20:17.186Z",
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
    "id": "pauta-live-arquitetura-mx1qzg2l-lsc8",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Online marketplace Gem Rock Auctions to offer the kind of sapphire seen at Christie’s and Sotheby’s - The Detroit News",
    "suggestedHook": "Online marketplace Gem Rock Auctions to offer the kind of sapphire seen at Christie’s and Sotheby’s",
    "summary": "Online marketplace Gem Rock Auctions to offer the kind of sapphire seen at Christie’s and Sotheby’s The Detroit News",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi6AFBVV95cUxNLWtjWnpNRUhkX0NRYWFQWlNuR3JOMVVzUTBrRk05dnVkbDZ5MHNKUXoycjlXbzJrZ1BJRmF5UUxmR1BuQVRkanBGcXUtYkZTT1Nyc1NJUGZOcDF2QUxrU2x4NDlZUi1HbVFWT1NWS2VfYW10a3Fra0xFaFdhY0s2d2pqYTRsWGFJT3ZuVFlGU3dBOU5YdEtaSU50LVFTOGhLZmxiSW9LZW5NcWRJS2lLdTg2ZlAwc3RUMDZrc1VnZF96c18xSnVuOFJWcVl1b1RyanR0MWhXa1hSS0RIUkdxVmp3a292TXBX?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-29T11:20:17.181Z",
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
    "id": "pauta-live-relogios-mx1qzfpd-b1bv",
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
    "createdAt": "2026-11-29T11:20:16.705Z",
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
    "id": "pauta-live-estilo-mx1qzfp4-boj1",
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
    "createdAt": "2026-11-29T11:20:16.697Z",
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
    "id": "pauta-live-supercarros-mx15jsop-roxe",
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
    "createdAt": "2026-11-29T01:20:15.097Z",
    "validityHours": 24,
    "specsPreview": {
      "propulsao": "V16 8.3L Nat. Aspirado + 3 Motores Elétricos",
      "potencia": "1.800 cv combinados (9.000 RPM)",
      "painel": "Instrumentação esqueletizada em titânio e safira",
      "aceleracao": "0-100 km/h em 2,0s (V-Max 445 km/h)"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1650444684180-3f72abb15263?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mx15jswo-cvk7",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Superyacht worth £75 million spotted in Elizabeth Harbour - Jersey Evening Post",
    "suggestedHook": "Náutica de Elite: Superiate worth £75 million spotted in Elizabeth Harbour",
    "summary": "Superyacht worth £75 million spotted in Elizabeth Harbour Jersey Evening Post",
    "sourceUrl": "https://news.google.com/rss/articles/CBMipgFBVV95cUxNVS1OMXZvTFFKdzVIb2p2Mmo5b0pkSGdSdm51TlZvTmVEbzVpcHdnQnhHNm1QTXROdlhWVS04c1hqVnptVS1jTElKT0ZZSjMxWU5MZlNZVFdaTERJaTVkYklHb3lyVXcyY0hjSk9sU01VOXVFTC1SZllmMkRzclJZbFpmR2hKUjRXVjRjN0VZQkdFMFVBX0I1QXREaS1NMDJPUkk4dDFn?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-29T01:20:15.384Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-relogios-mx15jt52-3p78",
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
    "createdAt": "2026-11-29T01:20:15.686Z",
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
    "id": "pauta-live-supercarros-mx0qjomx-kj1c",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Widebody Ferrari 458 in Japan is a head-turner but not for sale - The Supercar Blog",
    "suggestedHook": "Hipercarros: Widebody Ferrari 458 in Japan is a head-turner but not for sale",
    "summary": "Widebody Ferrari 458 in Japan is a head-turner but not for sale The Supercar Blog",
    "sourceUrl": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNLV9xYU1hZDdnOTNVbnQ4TDV5VXBDYzBwTWZLY3lqQmZvUDJTTnR4c1d2S2VqSFVfZC1uZW92OGZMODhYcmZvMEY2MFNfZll3QlBrZFVydnpFc3hZbkpDR09UdTdsMmc0S1pxdVB4ZFhyMHphYXhhZVg2RjY2cDZUbFFBTmEwZmtwVlp2LVg2QzJfM01zRXN6cWtnZk8?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-28T18:20:15.609Z",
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
    "id": "pauta-live-arquitetura-mx0qjojo-rnp9",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "This $85 Million Fisher Island Penthouse Has a 7,300-Square-Foot Roof Terrace With a Heated Pool",
    "suggestedHook": "Patrimônio & Leilões: This $85 Million Fisher Island Cobertura Has a 7,300-Square",
    "summary": "The five-bedroom duplex spans more than 10,000 square feet atop the Palazzo Della Luna tower.",
    "sourceUrl": "https://robbreport.com/shelter/homes-for-sale/fisher-island-penthouse-florida-1238863135/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-28T18:20:15.492Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/11/6800-Fisher-Island-Drive_Hot-Tub.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx0qjp3e-uh2m",
    "source": "Google News Architecture & Mansions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Three-story Miami Beach Penthouse Hits Market for $3.325 Million - Mansion Global",
    "suggestedHook": "Patrimônio & Leilões: Three-story Miami Beach Cobertura Hits Market for $3.325 Million",
    "summary": "Three-story Miami Beach Penthouse Hits Market for $3.325 Million Mansion Global",
    "sourceUrl": "https://news.google.com/rss/articles/CBMirAFBVV95cUxQUUJtMDVZUzRjdlktVkRqVG9GUGtVdEF2TER5YWtFOGJaTmlkZnNzSE5ncUFiby1NdHZsWlB3c3RFZUJsOXdkU0Z3UERvOEhPUkZ0NkZRVWpQY1M3V2x3Rk1KS2dDaDZrN3BXZnZ1cURCNXhjNjJHYy1vXzFSU3JHRGlPd2huTVpNY0dyNzRaZHZSNTZFdDhvcVVJUHpkS1pNeXNuLVpYNGZYUW0x0gGyAUFVX3lxTFBnMmdXQm5xOW5hNlZaemxKdlBhVkdLTjNyQm5tcmQ2eVVpNU8zSWJWdGI2MWs1T19iblV3bFp1WURYVElFbzN4MXJPUGxaMzBYWjI2TnZldU1DRVh1Q2dZUjNJQmtWYk5CbE1kQWtmTmRVU1p3eVdoa1pmNk5ua0Vrejhuelo1X05ONU00UzM0dDBqbjRIc1hjZm5jQUNUN2JVWE5KbGpqM1Brb1Uzc0hBQ2c?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-28T18:20:16.202Z",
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
