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
    "id": "pauta-live-arquitetura-my91juve-n9bx",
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
    "createdAt": "2026-12-29T18:30:11.210Z",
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
    "id": "pauta-live-supercarros-my91jun6-nzhv",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Here’s How Ferrari F50 Values Doubled To Over $10 Million In 2026 - Maxim",
    "suggestedHook": "Hipercarros: Here’s How Ferrari F50 Values Doubled To Over $10 Million In 2026",
    "summary": "Here’s How Ferrari F50 Values Doubled To Over $10 Million In 2026 Maxim",
    "sourceUrl": "https://news.google.com/rss/articles/CBMilwFBVV95cUxOWU1UT2Z1Q2FEY1RqR2Y1RkR0T2F3WVZrRXE4MnllYzk1aGN4a0d5QmJTYmN0WUVGenlGNXlwUHI2b1lmMldLZ2tTYm9FeG5kZWJDTXUtZGM4SHVUSUtaVUFDcWhYNVdUUUZQV05Oa3RPNHVQd3hYNXRqM3JETWp4YThhcGtxMUNmVzlpTmV3X01FTEtmdWVv?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T18:30:10.914Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1650444684180-3f72abb15263?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-my91jupq-hpy0",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Schumacher's yellow Bugatti is going up for auction... and it's going to break all records - MARCA",
    "suggestedHook": "Hipercarros: Schumacher's yellow Bugatti is going up for auction... and it's going to break all records",
    "summary": "Schumacher's yellow Bugatti is going up for auction... and it's going to break all records MARCA",
    "sourceUrl": "https://news.google.com/rss/articles/CBMizgFBVV95cUxQd0FtRzhlRVRreXZQN0dDWm5vell4Wm1RcTYzOTl3QW1NNkVzbjkwYmZBckt2ZUx3SjM2NnVZVUxUMVZPellhck4zUjVkYXJ5UWFGWVdwa2NTQWhhckVGbFA3Z0s1Wjdrc2pVTGFIalRrZ2pDenRQS05POXp3NFJuTUhVWVdmTDM3M2lIV2xIZ210bkhhTmNkX0ZtRHQ4LW85aWZVLUpzMlgzUjduSURIeE0zb1A1aTRfNm1BSTV4M285d3JCWHptQk5HU0Yxd9IBzgFBVV95cUxNLXJnSFNlZXJnNXc3YllHV1Qtc1NKQzhaNlVDX2stb1pBNjVNNzZRckhnWW5OZTlUMVRkQmtNeVhDSS1vaTBuMkU5ZEdpNXZWNXhDb1pDTVlBblRMT2ZtT24wQS1UcUtQMGlhcnBMb0NTRVoxdVdldzNfaUUyTWdGYXZGSk41cnFxeWZuMGViaW9SMnFQMHFodWVnS2VQNDkya1Jtdzl2VVBaUURCMG9OeWFnRlphM1dQUTA4SGpCRzBkTjM1N3J6dHcxck5rdw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T18:30:11.006Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-my91jumm-8hx6",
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
    "createdAt": "2026-12-29T18:30:10.894Z",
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
    "id": "pauta-live-destinos-my91juxz-sqmu",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "How $4.5 billion allegedly disappeared from Malaysia's 1MDB fund and travelled across the world - The Economic Times",
    "suggestedHook": "How $4.5 billion allegedly disappeared from Malaysia's 1MDB fund and travelled across the world",
    "summary": "How $4.5 billion allegedly disappeared from Malaysia's 1MDB fund and travelled across the world The Economic Times",
    "sourceUrl": "https://news.google.com/rss/articles/CBMitgFBVV95cUxNU05MM3NvRk5USlFCUHRYdEQtRWZ0UndmYWtOY1B6bjJqNTdycVFybFhCb3hzb2VaY0wwU1ZWRWNxUUJYNWxCamJVWEtOVHdZeXFrWE1IamNsN1pFY0lTNFVVNGg3SUM0cHRYN1lWcGdBY0VTcXo4Xy10QXlLWV9yLUpBclZObkRjTlAxWkx5T3NvQzN4blBVQUdIOWQ5dUlUODZQcGRYS0k1YURKRjlsRFF2eEZ2d9IBuwFBVV95cUxPWEtzNXBtekVmXzhFYnJHQXJLTHdSdzd2dnQ1NmdvSEdtcm9MM1BJSHNHdHJFV1BOaXpGRlIxak9wUmRfU3I4Rm5HdDJGZHFtb1Q4c1l1SlJEY19EQnRqUEROSTVwM0d1aThjMkd4RjQ3b0FJZG1zM2xPZkptRm1KMzh4bDdDcEFmSjlubHVRaHZlTGxHa1VWa2JyeGxFS0dCT0hMNC1rRVBmQV94UmJQZkJlQVdhU3pjVy1B?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T18:30:11.303Z",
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
    "id": "pauta-live-arquitetura-my91juhx-wa07",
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
    "createdAt": "2026-12-29T18:30:10.725Z",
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
    "id": "pauta-live-destinos-my91juyc-fi62",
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
    "createdAt": "2026-12-29T18:30:11.316Z",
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
    "id": "pauta-live-destinos-my91juzd-5w2l",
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
    "createdAt": "2026-12-29T18:30:11.353Z",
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
    "id": "pauta-live-arquitetura-my91juhh-u232",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Thomas Keller Co-Owns This 500-Acre Napa Valley Estate. Now It Can Be Yours for $39 Million.",
    "suggestedHook": "Thomas Keller Co-Owns This 500-Acre Napa Valley Estate. Now It Can Be Yours for $39 Million.",
    "summary": "The property pairs Howard Backen’s architecture with a starring role in the movie \"Artificial.\"",
    "sourceUrl": "https://robbreport.com/shelter/celebrity-homes/thomas-keller-estate-napa-valley-1238933875/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-29T18:30:10.709Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/ThomasKellerHouse_CA_FI.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-my91jukn-a0t5",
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
    "createdAt": "2026-12-29T18:30:10.823Z",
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
