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
    "id": "pauta-live-supercarros-mx6ovttu-g2i2",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 95,
    "rankingTier": "S+",
    "originalTitle": "1959 Ferrari 250 Super Monza: Rare V12 Racing Legend Heads to Auction - Sports Car Digest",
    "suggestedHook": "1959 Ferrari 250 Super Monza: Rare V12 Racing Legend Heads to Auction",
    "summary": "1959 Ferrari 250 Super Monza: Rare V12 Racing Legend Heads to Auction Sports Car Digest",
    "sourceUrl": "https://news.google.com/rss/articles/CBMingFBVV95cUxPclV1RkRjYTFDMXpzYkN5bVNGbzJoU1VkUzRxaFc5ZkhCOUItMHpwYW1ScWNxRzVjVm40ek9HMjRmWElGaG9KMXRfRF8yVmpNdFpYNE1EeVh5QWlySmZMSl9YUlJ1dmNETDlFb3dyTW0yTzlEODZZY3ViUDRUNDNZTzZaWTJHOGRFMlhjdUhjNlRwcmRrR2V0RHNVRkNEQQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-02T22:20:20.034Z",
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
    "id": "pauta-live-supercarros-mx6ovu0l-tkhm",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 92,
    "rankingTier": "A",
    "originalTitle": "Mecum Kissimmee 2027: One-Off Black Carbon 2025 Bugatti Mistral 'Le Diamant Noir' Heads to Auction - Yahoo Autos",
    "suggestedHook": "Mecum Kissimmee 2027: One-Off Black Carbon 2025 Bugatti Mistral 'Le Diamant Noir' Heads to Auction",
    "summary": "Mecum Kissimmee 2027: One-Off Black Carbon 2025 Bugatti Mistral 'Le Diamant Noir' Heads to Auction Yahoo Autos",
    "sourceUrl": "https://news.google.com/rss/articles/CBMinwFBVV95cUxOLW9EUTRHcDZqb0VNdEt5S2xiYkJmcmtEdldGT0w0YjJLWENkaVdjNkVrNHhQXzkxUkxfczZoM2MwSkxDU3htaHF5ZkZOSmh1NlpBRUlMdzM5VmYxT0w4dk1CbjE1TXJ5Tzh3Tmk2QnY4cVR1U1V0c2o4OGVFUWFLTDE4ZE9ndFlRX01oWnpqRE5ZWmJpTXc1UnQ2YlhsNGc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-02T22:20:20.277Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1766353134008-bb3b8b99ddd2?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mx6ovudv-2kln",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 92,
    "rankingTier": "A",
    "originalTitle": "A Bespoke Ferrari Monza SP2 Could Fetch $5 Million at Auction - Supercars.net",
    "suggestedHook": "Hipercarros: A Bespoke Ferrari Monza SP2 Could Fetch $5 Million at Auction",
    "summary": "A Bespoke Ferrari Monza SP2 Could Fetch $5 Million at Auction Supercars.net",
    "sourceUrl": "https://news.google.com/rss/articles/CBMilwFBVV95cUxOZHh4TDNTOUtCSzBGSUItVEwzWnR0MTF0dUxBcWM2a0d2TzdfTkVrVzRzYlRUYkJ6RzBtY2c4RkVrUFlQWlVncnFFT0NCMC1TcnJJakkyc0pDQ1N3QzRlYTJtdmNUM0l6X1l3ZEFjNE9vakxNZFc4bTNPQURMOEtMekhtMVB6UjhKUUt5TWVUYnAxVDkyU1kw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-02T22:20:20.755Z",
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
    "id": "pauta-live-destinos-mx6ovuwe-rf8j",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Safe Harbor completes $1.5 billion acquisition of MarineMax - SuperYacht Times",
    "suggestedHook": "Náutica de Elite: Safe Harbor completes $1.5 billion acquisition of MarineMax",
    "summary": "Safe Harbor completes $1.5 billion acquisition of MarineMax SuperYacht Times",
    "sourceUrl": "https://news.google.com/rss/articles/CBMijwFBVV95cUxOUks1NTYxX1RFYXZJcVBYOHdqVW54YXRZcTE4TnNjTkplZ3RIWGJQU25IUVdDbFo0Wjhta0pxQ0JYX2hXck1JY25uRTN0M3VVYlBsWC03MWl4d05XQ1pNU0F6TE83MDFORUM0NHBwQVdtVDU2TDBaVmdpOHM3aGZ5aDlDRk92ZkVja2RMUkx3bw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-02T22:20:21.422Z",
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
    "id": "pauta-live-destinos-mx6ovuyf-omuq",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "28m Torgem motor yacht Wide Liberty up for auction - SuperYacht Times",
    "suggestedHook": "Náutica de Elite: 28m Torgem motor yacht Wide Liberty up for auction",
    "summary": "28m Torgem motor yacht Wide Liberty up for auction SuperYacht Times",
    "sourceUrl": "https://news.google.com/rss/articles/CBMif0FVX3lxTFBCUjIya0ZSWGRfN1RXTTg0bFZ6MWNlMmU2dGRuZzBPU1pVYW4ybkpMbUkyUkYtelpPRFp2bXRfbFlXbnJZSmJ2UHRoU3hjYmZGdFpxSmphVXpWb05GeF9YWjVGRllVZ05LY3huSUh0UV9UdVNicHNBZE5VWWZkVDA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-02T22:20:21.495Z",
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
    "id": "pauta-live-destinos-mx6ovug2-x0rt",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "How Refits Now Drive The Superyacht Economy - Forbes España",
    "suggestedHook": "Náutica de Elite: How Refits Now Drive The Superiate Economy - Forbes España",
    "summary": "How Refits Now Drive The Superyacht Economy Forbes España",
    "sourceUrl": "https://news.google.com/rss/articles/CBMikwFBVV95cUxPRlpCaGZsLTZSTnkzMURlakMzQWFGN0VGa2ZQME1VMmNhamlUV0x3OWVpTHI4a0h2UjVUNkZMT0E4aktYejlRUUZ4eTR0bHM3UjZEdHpTVmtoQmpLQzlZYU9ya2tRR1ZCZjlUWjhFVUlvODBHQnQwMDB3RzlhMjJYWGlBXzd3RVZHVmNlM3c3M0tMVEk?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-02T22:20:20.834Z",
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
    "id": "pauta-live-arquitetura-mx6ovvg4-0esi",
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
    "sourceUrl": "https://news.google.com/rss/articles/CBMijgFBVV95cUxNZ1VudWV5SWtLa0hWT09FaElLZE1LODk4UHFTODhuQnUxc3VmbGFyV1hZa3FvLW9vZFZaTjExdTJhTk1jU1BBQkpVQmp2eWYxSFBTcW4zTjhDVzBjZHc1b0ZEY1JjUjRidkNDVlU4NHk3bndjY19FdVBsNXhZVExIWF91RzFzNk9ObVpwd0xn?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-02T22:20:22.132Z",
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
    "id": "pauta-live-arquitetura-mx6ovthj-sfep",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Billionaire Philanthropist MacKenzie Scott Has Donated $20 Million to a Phoenix Museum",
    "suggestedHook": "Patrimônio & Leilões: Billionaire Philanthropist MacKenzie Scott Has Donated $20 Million to a Phoenix Museum",
    "summary": "It's the largest gift the Heard museum has ever received.",
    "sourceUrl": "https://robbreport.com/shelter/art-collectibles/mackenzie-scott-heard-museum-gift-1238874468/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-02T22:20:19.591Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/MacKenzie_Scott_VFParty.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx6ovv5l-faol",
    "source": "Google News Superyachts",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "While Laika was the first dog to orbit Earth, this billionaire's pooch went the other way, diving beneath the ocean in a $12.5 million submarine designed by Apple designer Marc Newson, and unlike his Soviet predecessor, Rikyu was back aboard a $500 million - Luxurylaunches",
    "suggestedHook": "While Laika was the first dog to orbit Earth, this billionaire's pooch went the other way, diving beneath the ocean in a $12.5 million submarine designed by Apple designer Marc Newson, and unlike his Soviet predecessor, Rikyu was back aboard a $500 million",
    "summary": "While Laika was the first dog to orbit Earth, this billionaire's pooch went the other way, diving beneath the ocean in a $12.5 million submarine designed by Apple designer Marc Newson, and unlike his Soviet predecessor, Rikyu was back aboard a $500 million Luxurylaunches",
    "sourceUrl": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9fekVOZnp1d1k0ejJJckNraDc4eEVXcFpuczZQc1pzZHR5WWhfM2JOREZ3ZjZDXzVJczJkSnpOWG8zMnhDSVNmVlJpcGNVcmJHbXdNZ0JocDBFSktkVHV2U0ticUgzOUtzQTVGNUgwMHBPcDVF?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-02T22:20:21.753Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1562281302-809108fd533c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mx6ovtqu-gubf",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "First Look – Baltic Launches the Stepgraph Pebble Collection, Compact Chronographs with Stone Dials",
    "suggestedHook": "First Look – Baltic Launches the Stepgraph Pebble Collection, Compact Chronographs with Stone Dials",
    "summary": "Over the years, Baltic has developed quite an extended range of vintage-inspired models, ranging from dive watches to exploration tools, traveller’s pieces, up to elegant watches with stone dials or an appealing Calatrava-styled micro-rotor model. Chronographs are no stranger to the brand either, understandable given",
    "sourceUrl": "https://monochrome-watches.com/baltic-stepgraph-pebble-collection-37mm-hand-wound-chronograph-stone-sector-dials-review-price/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-02T22:20:19.926Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/12/Baltic-Stepgraph-Pebble-Collection-Stone-dial-37mm-Chronographs-hand-wound-Sellita-review-6-600x237.jpg",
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
