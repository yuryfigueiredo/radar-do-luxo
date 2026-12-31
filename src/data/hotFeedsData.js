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
    "id": "pauta-live-destinos-mybwfkm7-lyq7",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 92,
    "rankingTier": "A",
    "originalTitle": "Superyacht Charter Management Now Open to Family Offices, With LIME+ Platinum - Akron Beacon Journal",
    "suggestedHook": "Náutica de Elite: Superiate Charter Management Now Open to Family Offices, With LIME+ Platinum",
    "summary": "Superyacht Charter Management Now Open to Family Offices, With LIME+ Platinum Akron Beacon Journal",
    "sourceUrl": "https://news.google.com/rss/articles/CBMizgFBVV95cUxQTjNmZU5ieW1MLU9rRnZjcjJvTjVWaHo1Tl90cTQwX2NuSkx0LWpKUzUyajJxNWdlMERINFc3TW53czd6LV9iSjBEN2E2cURsZHhjWFpheVY5NU9ZRWFnSnE3VTV4N2FOYVJNV2xWYW5KMHVVQjN2WjYzZWVkdkZPenJYMXRwTEZQaDRpcnVpdmNRUWEwMzJ2dF80cXdNR1QybUN1aXZDYnhMUjZHWXlTZmtqaHNsdzA1Y0FwcG1uQlkwa3dINlhoUGlZeUxqQQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T18:30:11.743Z",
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
    "id": "pauta-live-destinos-mybwfkl4-8gzw",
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
    "createdAt": "2026-12-31T18:30:11.704Z",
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
    "id": "pauta-live-supercarros-mybwfkia-xiux",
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
    "createdAt": "2026-12-31T18:30:11.602Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mybwfkfd-9b39",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "One-of-a-Kind 1955 Ferrari 250 Europa GT Speciale to Sell at Mecum Kissimmee - Sports Car Digest",
    "suggestedHook": "Hipercarros: One-of-a-Kind 1955 Ferrari 250 Europa GT Speciale to Sell at Mecum Kissimmee",
    "summary": "One-of-a-Kind 1955 Ferrari 250 Europa GT Speciale to Sell at Mecum Kissimmee Sports Car Digest",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxNM0tVMU9vMGVjeVg3NkktNWE0V0VnaFI5UTZCeVYtMUNwXzd0T0l1RDdUS0x2YkhkTWJLQkdVYmVxc21UMUhIMXhLM3d3cVlzTHk5Sm03eGpPUnptUXB0ZGdXZHIwWlhPOEdyOHJHVXU4TUdMc3hTbVY2NElWaDlobXNMQ0FBa2N3ZlVZSEM5aVRRSjFTZTBTSGJjSmFYOGFfNGp2RnhmV20?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T18:30:11.497Z",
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
    "id": "pauta-live-supercarros-mybwfkg6-zshu",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Ferrari V12 patent feeds its pre-chamber straight from the injector - AutoNext.co",
    "suggestedHook": "Hipercarros: Ferrari V12 patent feeds its pre-chamber straight from the injector",
    "summary": "Ferrari V12 patent feeds its pre-chamber straight from the injector AutoNext.co",
    "sourceUrl": "https://news.google.com/rss/articles/CBMid0FVX3lxTE5UOGVCSld2VEpPb3ZkNUhscV96S1FvWjlLTXZlX0tKYy03NFlyam1CQWI2cUluY19hMW5yNjZtOURuQ2t4UC13eHNFNUlBQ2tRblZtTWVuS2ctaVBrUWswTWVna254ZFVRbVg3T3Bnc0ZrM1pWWHdV?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T18:30:11.527Z",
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
    "id": "pauta-live-relogios-mybwfkbz-lfa8",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Video: The Watch I Wore Most In 2026, By Members Of The Hodinkee Family Around The World",
    "suggestedHook": "Video: The Watch I Wore Most In 2026, By Members Of The Hodinkee Family Around The World",
    "summary": "Our annual tradition is back and features a record number of watches!",
    "sourceUrl": "https://www.hodinkee.com/articles/the-watch-i-wore-most-in-2026-by-members-of-the-hodinkee-family",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T18:30:11.375Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/fb3e65ef-92f1-49e5-87b9-91449c6dc33d/Watch-I-Wore-Most-2026-Thumbnail_16x9-1.jpg?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mybwfkv0-ay27",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "The 10 Most Expensive Watches Sold at Auction in 2026 - Haute Time",
    "suggestedHook": "Alta Relojoaria: The 10 Most Expensive Watches Sold at Auction in 2026",
    "summary": "The 10 Most Expensive Watches Sold at Auction in 2026 Haute Time",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiekFVX3lxTE1ud2M1ZElhX2xqc3M4TUJaRVZzTUpsWWdkd1Q4d3ZuZFRHNkFjTnBQVHlYX2VFdy1SRU5fOU9YQUlMZW8zSE5aQkNaOWd2aG03WGRELVdDWm45SFN1bHFIaW1VTlBEZUgtb3lWdURRRVpHVm9WZlZ2SEdB?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T18:30:12.060Z",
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
    "id": "pauta-live-arquitetura-mybwfkay-4zkt",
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
    "createdAt": "2026-12-31T18:30:11.338Z",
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
    "id": "pauta-live-arquitetura-mybwfkhx-d0a5",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "2027 Mecum Kissimmee Sale (Top Cars Auction Preview) - Classic Car Auctions",
    "suggestedHook": "Patrimônio & Leilões: 2027 Mecum Kissimmee Sale (Top Cars Auction Preview)",
    "summary": "2027 Mecum Kissimmee Sale (Top Cars Auction Preview) Classic Car Auctions",
    "sourceUrl": "https://news.google.com/rss/articles/CBMimAFBVV95cUxQc1dEeVRCTFp6LTFDNWppbEpKT09TcWREM0Rsa3MtWjVhdk11V0dMNGFWZFFVNEhYeDVLTElueGlPUmEzNXNPazlibE1qNXlEckE2cEpKcGZrSEw0SG5BRUZmTkJScDNGZVVvRG52ZmpPZjFqaXBpSU85SE9LbFhDYkhSQk5UTWJQVmVidnpKQWhxRlhiTm5EdQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T18:30:11.589Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1552176625-e47ff529b595?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mybwfktl-ke55",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Most Expensive Cars at Auction by Marque & Year: The Lists - Sports Car Digest",
    "suggestedHook": "Most Expensive Cars at Auction by Marque & Year: The Lists",
    "summary": "Most Expensive Cars at Auction by Marque & Year: The Lists Sports Car Digest",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE5Lcy1TWlBxVTRZNlNKNERhLTFLOEZPWmxNYmhyNUdiQmE3S1o1X0J4ejlUcDhhbUNJMmp0TWQwYUd2WFRnTE5iRWI3RHFwNG9zbDZEeWNHakNNanlFSzdR?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-31T18:30:12.009Z",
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
