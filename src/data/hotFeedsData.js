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
    "id": "pauta-live-destinos-mybd541o-b52v",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Billionaires' bay: Superyacht spotting in St Barths for New Year's Eve 2026 - SuperYacht Times",
    "suggestedHook": "Billionaires' bay: Superiate spotting in St Barths for New Year's Eve 2026",
    "summary": "Billionaires' bay: Superyacht spotting in St Barths for New Year's Eve 2026 SuperYacht Times",
    "sourceUrl": "https://news.google.com/rss/articles/CBMijAFBVV95cUxQZFQydWUyaUpBcW14RjBHTUtWZ1NSbW1aWURLY2FiQ29WVnRqVWNuUXoyZGpJOUtoa2x3YkM0eTlkY3c0T3FLRWZjZEo4TDJfekhvYjZkM0RVOGF5ajNldm01ZERTam52aF92My04YjJJTjBhWUJqWFJkWGM5NzRwTmpRUXZSYm50cHFhWQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T09:30:11.004Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-destinos-mybd547k-ezg1",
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
    "createdAt": "2026-12-31T09:30:11.216Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1783408360163-3ad59ed27c25?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-mybd53w7-pdav",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Horacio Pagani Gets Stuck in the Snow With His $2.5 Million Ferrari, People Have To Push It Out - autoevolution",
    "suggestedHook": "Horacio Pagani Gets Stuck in the Snow With His $2.5 Million Ferrari, People Have To Push It Out",
    "summary": "Horacio Pagani Gets Stuck in the Snow With His $2.5 Million Ferrari, People Have To Push It Out autoevolution",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxQMzlaeFgzbVVtLWtJRTNGcUNvVmtqTm9EMDFmNGl2MmthOVFpSndYUVVLRU1Ga3loZEJHVVN1aHNweGdPZkUwbFBNWERVZlY1VG93dkZUTGk1aFJfRXBsX2p5aFFvTXFLR2VSY3F1WUlUdmZSOUhzVS1TUXRoak1nanYtRE1tRDY0dFN4UFdFbXdjVlFiNXpNZ0tYZXBHOVJhemtqVmNXZlg3aDdmU2h4b2hpMU1PMkNZSlotZU1HWHZOS1B1cDBZajhpXzVGNWQxT0l5aDdB?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T09:30:10.807Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1610880709844-b97111a986f7?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-mybd53y1-ax6u",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Schumacher's Bugatti heads to Paris auction alongside Moss Mercedes - Grandprix.com",
    "suggestedHook": "Hipercarros: Schumacher's Bugatti heads to Paris auction alongside Moss Mercedes",
    "summary": "Schumacher's Bugatti heads to Paris auction alongside Moss Mercedes Grandprix.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMipAFBVV95cUxPRExvTU4yekJ2b0NPYWNCREwwRU1lMVZISXJ6VGthZWhwcWlyb3czY0FBcHdpVzJrZVhHd0JrakJnbUV4Q3UxUHFyOVZWVzhraWxqcHAxY0xHVlgyNlVaWW02d2ZaY3RGTFJsT3BsTGlTcDhnZ3ZaSWk2OUcxNnk1QjZrMWxfNy1LUW1HakJ2XzVWalVjeGpWMEpPcmxyTWptSjdqcg?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T09:30:10.873Z",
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
    "id": "pauta-live-supercarros-mybd5406-0gb3",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Schumacher's Bugatti EB 110 Auction: Over 31M Riyals - سعودي اوتو",
    "suggestedHook": "Schumacher's Bugatti EB 110 Auction: Over 31M Riyals - سعودي اوتو",
    "summary": "Schumacher's Bugatti EB 110 Auction: Over 31M Riyals سعودي اوتو",
    "sourceUrl": "https://news.google.com/rss/articles/CBMibkFVX3lxTE92d2VrSzlyal9UeUh1ZTRCM1dwU2VWUll3Rnk3b2pwWlctWEZfUks0ZElpTDNjWU1PN3JtUmRkUW9CajIycnJtNS1nSGNnR0VzLWR2LU9hbEpIZ0dldmRLbGUwZlptQmZLVldfcFFB?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T09:30:10.950Z",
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
    "id": "pauta-live-arquitetura-mybd53rt-jx87",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Sotheby’s Has Taken Out a $90 Million Loan on Its Breuer Building Headquarters in New York",
    "suggestedHook": "Patrimônio & Leilões: Sotheby’s Has Taken Out a $90 Million Loan on Its Breuer Building Headquarters in New York",
    "summary": "The auction house opened the new space last year.",
    "sourceUrl": "https://robbreport.com/lifestyle/news/sothebys-breuer-building-loan-1238936547/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T09:30:10.649Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/sothebys-breuer-building.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mybd548q-d4jj",
    "source": "Google News Architecture & Mansions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "A $70 Million Mansion, a $400 Million Beauty-Shop Lease, and Other 2026 Records - Curbed",
    "suggestedHook": "Patrimônio & Leilões: A $70 Million Mansão, a $400 Million Beauty-Shop Lease, and Other 2026 Records",
    "summary": "A $70 Million Mansion, a $400 Million Beauty-Shop Lease, and Other 2026 Records Curbed",
    "sourceUrl": "https://news.google.com/rss/articles/CBMilgFBVV95cUxNblpkVkdWUkppMjVfZHYtTFdYNHUycXF0cE4zSlEyNkVNQk4yb2pVcXM1TzhaVUgxTk1vTkQxT0dKUW9aUHRXX3ZOLW9DQmMyLUtCanNDZEJNWlJZd0ZGZGRlME0tZzZzallUSlNaeUVxeDljendCSXczRjNCQzhob1NCamItVGdfQVBNckg2MVRkZU9tdnc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T09:30:11.258Z",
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
    "id": "pauta-live-arquitetura-mybd5493-adhw",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Princess Diana's revenge dress sold for $7.2 million, 24 times its high estimate, and a T rex named Gus f - The Times of India",
    "suggestedHook": "Princess Diana's revenge dress sold for $7.2 million, 24 times its high estimate, and a T rex named Gus f",
    "summary": "Princess Diana's revenge dress sold for $7.2 million, 24 times its high estimate, and a T rex named Gus f The Times of India",
    "sourceUrl": "https://news.google.com/rss/articles/CBMikwNBVV95cUxPZDNIS002dlB0TVhuWlUtNjJyTjdZUUZoMmRYUTVQMkVkdlJocU04NzNGZTFScnBUV0VVWWU3Yk1iQXprT08xR2pSRW92SVVZRUVvOTdqLWNKamZCTVd2NkEyU3Z3clhzZmRhWDBjd1NUdjF6QzZCS2tBLU9TMDBtT0l0UWE1eXd1OXgyNjZISzkyenZwZlZJYlYyd016bUZKXzhLbkJqOUhkaTRNZHdmZTkyUjdSWXdMazQwUzJEanRNdXA3bGVEc1NuTW1fVnpSd014U3RWbkdMczd0Rm5kVnNjeHVqcGJ0R1FIZGMxR1pNLWMzdWxkVzNKOHlsUWI5c0tZRUtSM2M1TjlhbEdXUHlsTFMzN0FkTXdoODdhcmpRdFNZMWVTWldmc1NWcGtNWHdKbUk4MUc0VlN1YkkyMlFWVjc3al9ZbnJTelBWbktaLTJ5blJTNGVpc0w1T0NFYmtSSHRWSThhbzA3WFRZZEZuTDdDdTZwWHRkOUI0TUl6dUVZcGtvbGdNMkd4VlowYXlV0gGYA0FVX3lxTE5iUHlGbEpXeERoQnFodTBlNFdPQmdxLVFQOFRtSWxuNXhmem01RldSVzdQZWlIVUZzQVBKdmtjMUNBcEtYSEt0NGhoTWVINC1OcHRhenZVdkx0UHlrWmkwMm16NmpBeUV2SEpfSndRaTJ2OVpHT2s3X3E5ZWh0LUxBVzR2Um1YaVR2WGJEdDVpbUtVZ0VGUUVSTE1hR0FxTzBZWkpsOWMtcGxvc1BtVEI2T0tJZUkyRWR6UDdWTVlFZzVDYUNieUF0YVd3YUZBZVVHYkdaM1FzSDhhNy1EQ3JMUGNObVVKNlkyS2k2M0FPajUxTGhaV0ZEZ0h5S1pvOGFCRDU0emFvYng5N2dQR0V1eUx5RjU2SGdGQ0o3a083NXZReHVHc3BuY1pFRjQtQjFxWWZoOXhJVUJxRkF1WGtUR1FYVlRKYjdzNlJuQWlydUxxSWlZa0ZzNTB2SkdwWl8ySUNkQVF6WDU5dUlPbXhLbENrUG5tWEZEdHl3MTRxTW03d2dWbHZvV0NTWDRBMWJ2Q0YyV2RPeQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T09:30:11.271Z",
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
    "id": "pauta-live-relogios-mybd53tk-9ah7",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 82,
    "rankingTier": "B",
    "originalTitle": "Year In Review: The #2 Story of '26: The Rolex Perpetual Padellone [Hands-On, Live Pics, Video, Technical Brief, Competition, & Personal Thoughts]",
    "suggestedHook": "Year In Review: The #2 Story of '26: The Rolex Perpetual Padellone [Hands-On, Live Pics, Video, Technical Brief, Competition, & Personal Thoughts]",
    "summary": "Inspired by a vintage reference with a special nickname, this brand-new annual calendar is offered in Everose and platinum, and is based on the caliber found in the Land-Dweller.",
    "sourceUrl": "https://www.hodinkee.com/articles/the-2-story-of-26-the-rolex-perpetual-padellone-hands-on-live-pics-video-technical-brief-competition",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T09:30:10.712Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/22c2a3ce-6b0e-47d1-9e62-a4e103c3ea35/Rolex-Padellone.jpg?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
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
