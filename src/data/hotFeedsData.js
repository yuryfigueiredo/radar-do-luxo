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
    "id": "pauta-live-supercarros-my8i9hnh-22gb",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 92,
    "rankingTier": "A",
    "originalTitle": "$4.8 million Bugatti Bolide spotted drifting on a snow-covered track - The Supercar Blog",
    "suggestedHook": "Hipercarros: $4.8 million Bugatti Bolide spotted drifting on a snow-covered track",
    "summary": "$4.8 million Bugatti Bolide spotted drifting on a snow-covered track The Supercar Blog",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiogFBVV95cUxOM1d4OW9MQThIcEpKR2dYY3JuNDdZbjF4OWV3aEJrWkpPMDhmS0JaQU1TNkdnZXBZeEVyRTFpTHhBQXc0eGZaNGhscEhIUklERWFLODlSd0VrYzVnSWVkM1g5YXlqalptbm9aQWEtbHpORFdGSkhta0d0a3NSbUNUTjNjQ09idU5DWVNyNG5yTUlCcGVUQ1JmazI1T0p5dmxzelE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T09:30:14.813Z",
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
    "id": "pauta-live-supercarros-my8i9hqh-1tco",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 90,
    "rankingTier": "A",
    "originalTitle": "Rare former Michael Schumacher supercar set for €7m auction - PlanetF1",
    "suggestedHook": "Hipercarros: Rare former Michael Schumacher supercar set for €7m auction",
    "summary": "Rare former Michael Schumacher supercar set for €7m auction PlanetF1",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiigFBVV95cUxOZDZTbi1hd2piUGhCTlkyaXFhaTEzU0VUbmtQSm4ySXBvejJteWFWTHJ1VktoQnhwa0NxcUdEdWhhdWhHV01WQmFNOWFRRmVGZzBzMnFSeDNGNjRBbWp2Qmo5VGMyTEpSMFJ4SWpDdFZvdmpWc1pTUEpiUG15VFRGUUIySVRRYlFjcVE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T09:30:14.921Z",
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
    "id": "pauta-live-destinos-my8i9hxd-j4gf",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "St. Barts struggles with an influx of billionaires: Superyachts run out of berths and the island faces power outages - NEWS.am Style",
    "suggestedHook": "St. Barts struggles with an influx of billionaires: Superyachts run out of berths and the island faces power outages",
    "summary": "St. Barts struggles with an influx of billionaires: Superyachts run out of berths and the island faces power outages NEWS.am Style",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiTEFVX3lxTE5fQVZUS0N3Q3RxUTBlZWNKbktsY2pFbmpoUG1RbEZMNzdoc1BRdUlYSVZhVEMyb1pLZjM2V2JHTWxGelU0TlZETG9VOF8?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T09:30:15.169Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-my8i9huc-un1p",
    "source": "Google News Superyachts",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "This Yard Only Launches 3 Superyachts A Year—Here’s The Last One Of 2026 - Forbes España",
    "suggestedHook": "Patrimônio & Leilões: This Yard Only Launches 3 Superyachts A Year—Here’s The Last One Of 2026 - Forbes España",
    "summary": "This Yard Only Launches 3 Superyachts A Year—Here’s The Last One Of 2026 Forbes España",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxPT3oyZjNReUtiN09fRWxuSUtZSUR0NjNHb3pTb3JOZi1zVnhMNnQ1aUhRekFQSlF1WG1xbjl6R3lZbnFlME8yVE9jXzhDOXpDa1lmNDBhNjhmLWZTbHJCejdlNk9WZEFuc1ZscGdVUnZVNnRCeTlLYWRBazFFdlh3bnlFMllnaVRfUzlKSkNMN3FRcEdjMVo0ZXlzd1lxd2o2bG9PQ1gwT1M5ZHhBcDBWcVdxalk4NldZ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T09:30:15.060Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1621277224630-81d9af65e40c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-my8i9hzb-p59w",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "The Most Expensive Rolex Daytona Watches Ever Sold at Auction, Ranked by Result - stupidDOPE",
    "suggestedHook": "Alta Relojoaria: The Most Expensive Rolex Daytona Watches Ever Sold at Auction, Ranked by Result",
    "summary": "The Most Expensive Rolex Daytona Watches Ever Sold at Auction, Ranked by Result stupidDOPE",
    "sourceUrl": "https://news.google.com/rss/articles/CBMirwFBVV95cUxNOHp3WFVRWTk5M1k0dlFxQjhwZkU2bTBkZlVvaDJvcklKZnMtNldHc3JZMy0wYUFIbWgxZzdkMlMzT1pkOFJaY0xUTWdtcUlPM3N6SFNzOHQ3N2lsLWlaS2laNTFodk5WbE54VXhSbFFBYmt3SDBmZ1dYZ21PbTVXOElQOXFLTXNfa3NUajN5NUFMUWR2QzlYMnZGNmtNVGl1amcwcXdhLVpXZ3A3bXBJ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T09:30:15.239Z",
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
    "id": "pauta-live-supercarros-my8i9hpe-phjb",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Jody Scheckter's Ferrari 312 T4 sold for 100 times its 1982 price - AutoNext.co",
    "suggestedHook": "Hipercarros: Jody Scheckter's Ferrari 312 T4 sold for 100 times its 1982 price",
    "summary": "Jody Scheckter's Ferrari 312 T4 sold for 100 times its 1982 price AutoNext.co",
    "sourceUrl": "https://news.google.com/rss/articles/CBMihAFBVV95cUxOWUZjUkxGTnpUWGZMWjZtYTFoUTc0ZHZfLUh6Y192MEJrX1RRMEFYd1BGay16VUFSUzdEaXlhakRBczhkNUQ2dFB3Q3NDaWNUUEpJSDVsNjBqOURDel9tMHk1aXNkcGIxRWVQOEttOWhhVWNFV0phSUZScDZWTm9qZWZCaHY?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T09:30:14.882Z",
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
    "id": "pauta-live-arquitetura-my8i9hh9-a7l8",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Bonhams’s Sales Surpassed $1 Billion This Year",
    "suggestedHook": "Patrimônio & Leilões: Bonhams’s Sales Surpassed $1 Billion This Year",
    "summary": "Luxury dominated at the auction house, with sales in the category rising 23 percent year over year and 94 percent since 2021.",
    "sourceUrl": "https://robbreport.com/lifestyle/news/bonhams-auction-sales-1238934065/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T09:30:14.589Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/bonhams-2026-sales.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-my8i9hx6-p41c",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 84,
    "rankingTier": "B",
    "originalTitle": "The price of luxury at sea: understanding megayacht ownership costs - openPR.com",
    "suggestedHook": "The price of luxury at sea: understanding Megaiate ownership costs",
    "summary": "The price of luxury at sea: understanding megayacht ownership costs openPR.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMinAFBVV95cUxORmdweHRUcFJpTVlpakYxWUJvZk9DTEtyam5tRUZGVTk4R3o3SEdqNUxjakR3a3FVQWw1YkZzVkZVWmlrM2J5YUNWTlRqTVlnazZ1MWRqY1lDWUtmYnRzMzdRUEJrVGpSNE9aY1doTUl5NUJ3cm5GTUpVOGtmR3N3bVliYzZCOXlFNkQzZWxYZGJrWGlteUVPY2JOLTU?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T09:30:15.163Z",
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
    "id": "pauta-live-destinos-my8i9hxw-lcc9",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "$1 million yacht charters and a $159,000 Birkin: What the world’s richest people give each other - NEWS.am Style",
    "suggestedHook": "$1 million yacht charters and a $159,000 Birkin: What the world’s richest people give each other",
    "summary": "$1 million yacht charters and a $159,000 Birkin: What the world’s richest people give each other NEWS.am Style",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiTEFVX3lxTE5OcDkweER6cjFESUVlbnhlT01QeHVOMzdtQUpYVFJfSVhQcWs2TTlrSUVmMkQ0bE1KOGpqVlJRbGtFdGZVc0JUNFBPZ0c?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T09:30:15.188Z",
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
    "id": "pauta-live-arquitetura-my8i9hy2-74ii",
    "source": "Google News Architecture & Mansions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Partially Finished West Village Mansion Sells for $136M, Smashing Manhattan Record - Realtor.com",
    "suggestedHook": "Patrimônio & Leilões: Partially Finished West Village Mansão É Arrematado por $136M, Smashing Manhattan Record",
    "summary": "Partially Finished West Village Mansion Sells for $136M, Smashing Manhattan Record Realtor.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMijgFBVV95cUxPTVZGRmUtM1BrcWZkc2l2STlkaFJBSEJoSWZHU3BLaEYzRWJhcmxtZHAyT1UwQXNDNFdKWkFxQWtPWlVFdXhIcnBSb21CcEFrTW1hU2JGWGZpVllrejk1ck05TlJVWGdYRVdneVV6SXd4bUh0NjhmN2ppUWt0cUZyemlyS3RVamFuVHlNMU1B?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T09:30:15.194Z",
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
    "id": "pauta-live-relogios-my8i9hju-7o6u",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 82,
    "rankingTier": "B",
    "originalTitle": "Year In Review: The #7 Story of '26: Talking Watches With Pusha T – On Rolex, Rap, And The Luxury Of Time",
    "suggestedHook": "Year In Review: The #7 Story of '26: Talking Watches With Pusha T – On Rolex, Rap, And The Luxury Of Time",
    "summary": "The Clipse rapper has spent more than two decades putting watches into his lyrics. Now he sits down to explain the factory-set Rolexes, hard-earned grails, and collecting rules behind the references.",
    "sourceUrl": "https://www.hodinkee.com/articles/the-7-story-of-26-talking-watches-with-pusha-t-on-rolex-rap-and-the-luxury-of-time",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T09:30:14.682Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/69e164f1-6d4d-4a25-89f2-f40b903e2d73/TW-Pusha-T.jpg?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-my7m406e-mwd9",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "The William A. Richardson Collection Could Set a New Auction Record for American Whiskey - Galerie Magazine",
    "suggestedHook": "Patrimônio & Leilões: The William A. Richardson Collection Could Set a New Auction Record for American Whiskey",
    "summary": "The William A. Richardson Collection Could Set a New Auction Record for American Whiskey Galerie Magazine",
    "sourceUrl": "https://news.google.com/rss/articles/CBMitwFBVV95cUxNSW9BNGplcTF3ZE1KZFlmLXZ1S05pMV9WS1VCQW9WZWZqc3h5YTBJM3luc0FYU1N3cXZyOWpEZWNYVWZVcWRSbmF3VWpRYmprVkJPbm5WVFRHcWtUaXdnZG5UaFVZYVZ1SFl3SlNqUC1zRGJqNEVTSEVzdkVsdXpUYk9idnlvWHBZdUpnek5pRXV2cVQtZHRzWHhTdU1JZ3pUZS1wa04xcGlqT0E5T1NRU08xRXVOTm8?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T18:30:11.174Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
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
