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
    "id": "pauta-live-destinos-my9xparr-f74s",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Walmart billionaire's superyacht spotted in West Coast of Scotland beauty spot - Daily Record",
    "suggestedHook": "Náutica de Elite: Walmart billionaire's Superiate spotted in West Coast of Scotland beauty spot",
    "summary": "Walmart billionaire's superyacht spotted in West Coast of Scotland beauty spot Daily Record",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxNRWthNUNwWktkTi1zSlRsQ3BVek1zUXJ6OGZkUjg0UHRIR29KMDk1clVzZWViRXZLWFRSNDJTUWcyUWNqMERWMnZTN3htY2JncmFMcEIyZ2JzYTYxVFFrUTExR2FvOFgtOTdpNlpzVG95M19ScHVqTnZhTzlYVXFWbUltOUlsOVN3Z1VkbUJKRkY4alpUby12S3gwdEJuM1JGSDQ0eFZlQTN6SFAtbXZQdWJicFp1Z2VnZFh3bDF4dU3SAaoBQVVfeXFMT3dRekR5Ull0akx5Qm1USUtPU0pFNEx4YnBYZV9UakVocm9ZQk1xd3o3VmRtQ0M3T0xteEp2eklfZElGMmxGRDNMbmcyWmg4V3VOZm9YSEsxM0plZm9TUmhnLUt1MUY4V05yaUNiOGxWQUk3ZnVXMWQ5UFdpajU3RG1DOGIxYlBEZEE1OW92bkEyeU9RU2ZEdUhvWDdfaDVZRVRBN0xtdG5SdlE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-30T09:30:12.807Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1781872324499-e51350ed640e?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-destinos-my9xpat8-zgs0",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Private Islands, Superyachts, and Living to 100: What Billionaires Will Spend Their Money on in 2027 - NEWS.am Style",
    "suggestedHook": "Private Islands, Superyachts, and Living to 100: What Billionaires Will Spend Their Money on in 2027",
    "summary": "Private Islands, Superyachts, and Living to 100: What Billionaires Will Spend Their Money on in 2027 NEWS.am Style",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiTEFVX3lxTE1TSkU0YkhfN1llR3dackh1YVNLT3hidHZGZ0VoWGhxVDNQUUlYUDV6WHhUdlUyR2JaZDQ2NDNkVklhVWlfWjJMV1NjeHM?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-30T09:30:12.861Z",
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
    "id": "pauta-live-arquitetura-my9xpaqi-kqsw",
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
    "createdAt": "2026-12-30T09:30:12.762Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1781872324499-e51350ed640e?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-my9xpags-cq0s",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Charles Leclerc Reveals the Favor That Landed Him a $40 Million Ferrari for His Monaco Wedding Drive - Yahoo",
    "suggestedHook": "Charles Leclerc Reveals the Favor That Landed Him a $40 Million Ferrari for His Monaco Wedding Drive",
    "summary": "Charles Leclerc Reveals the Favor That Landed Him a $40 Million Ferrari for His Monaco Wedding Drive Yahoo",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxNdWUzUzVMWUplLXhCUlB4U0pYSUJiVGFvRFV1dmNoc2FCTy0wc2R3SkFEaXlLUUFnRTZOR05EbXpKYTVuWTlNejNaTWRkS1ZuN0p4TmVlYUx0YmR1SkNwUlJJSUQyR1BLYjA0elZKSnpxMUFIanlwcHZXbjJaNTJ4M2ZmdWF2M0w5RVY4UW5BelE1Z240V0Q4amFjaVF1MlJpclpJdUt5WE5DUQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-30T09:30:12.412Z",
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
    "id": "pauta-live-supercarros-my9xpajk-9j0f",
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
    "createdAt": "2026-12-30T09:30:12.512Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-my9xpalh-uh5m",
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
    "createdAt": "2026-12-30T09:30:12.581Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-arquitetura-my9xpacl-vu3d",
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
    "createdAt": "2026-12-30T09:30:12.261Z",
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
    "id": "pauta-live-arquitetura-my9xpav3-6hs7",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "The $18 Billion Art Boom That Isn’t Quite About Art - ArteFuse",
    "suggestedHook": "Patrimônio & Leilões: The $18 Billion Art Boom That Isn’t Quite About Art",
    "summary": "The $18 Billion Art Boom That Isn’t Quite About Art ArteFuse",
    "sourceUrl": "https://news.google.com/rss/articles/CBMie0FVX3lxTE1rMEN2YmM2UnR6bHBYcDRLSDloTy1EZFZGSFlLdURuZTNmT05LelBRN0hBQ19RQVh2emF2QkZZSERRZFlXanNJcDl3VWZEd2c1dVdXTkIwUUltVTd1N1pGa1F4N0lUNzBYSGtoX3hHYXpzTnJ6dEgtWkhsaw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-30T09:30:12.927Z",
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
    "id": "pauta-live-relogios-my9xpav8-pttk",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Auction records 2026: dress, watches, bags and cars - www.icon-icon.com",
    "suggestedHook": "Auction records 2026: dress, watches, bags and cars - www.icon",
    "summary": "Auction records 2026: dress, watches, bags and cars www.icon-icon.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMickFVX3lxTE9ZOThwT3QzU2xVLUQzZ2hTcl9fdk1sdUlieHR0QkE5OE9jX2NtS3RZbXpianBwYUhtQ1VwR1NIQXBScU4tcnZpQTVrdjhZTFVsdFVXM3pWWUpqeEIzeVBTdVdiM3RicTJ2VGxwRmZWNnJHUQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-30T09:30:12.932Z",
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
    "id": "pauta-live-relogios-my9xpaem-z4v0",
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
    "createdAt": "2026-12-30T09:30:12.334Z",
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
