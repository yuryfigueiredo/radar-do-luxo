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
    "id": "pauta-live-destinos-myagzpaf-ku9p",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 92,
    "rankingTier": "A",
    "originalTitle": "Superyacht Charter Management Now Open to Family Offices, With LIME+ Platinum - Detroit Free Press",
    "suggestedHook": "Náutica de Elite: Superiate Charter Management Now Open to Family Offices, With LIME+ Platinum",
    "summary": "Superyacht Charter Management Now Open to Family Offices, With LIME+ Platinum Detroit Free Press",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxONDVES2ktRTFlTFJWNDF4dW5zMUhnbm1QVmpTcEg0Q0dvb0toSVdqbmd6cTZyVHlsRFFXRndTQVdjN215M0VSSFJ6ZmotV1NXRjNseEpOa19jTTA3dVNHOS1fVVdrYUpJN2RCT2dmblpZNEFTQ1YxbHBEdXVmSHRDNkUwTFl0X0dZeHZGbVR0Z0U4dzc3OEJCY0dmREdwYUlHTmJHMjR4WFZBeWxNOExQVG13RnVvaS1aU2hlSGFTLXpfbXc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-30T18:30:10.887Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1783344422200-a5493824bcb9?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-arquitetura-myagzpe5-ubdf",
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
    "createdAt": "2026-12-30T18:30:11.021Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1562281302-809108fd533c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-myagzp6u-94bg",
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
    "createdAt": "2026-12-30T18:30:10.758Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1731770758454-9d283a702306?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-myagzp7l-ehma",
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
    "createdAt": "2026-12-30T18:30:10.785Z",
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
    "id": "pauta-live-supercarros-myagzp5l-5yjq",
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
    "createdAt": "2026-12-30T18:30:10.713Z",
    "validityHours": 24,
    "specsPreview": {
      "propulsao": "V16 8.3L Nat. Aspirado + 3 Motores Elétricos",
      "potencia": "1.800 cv combinados (9.000 RPM)",
      "painel": "Instrumentação esqueletizada em titânio e safira",
      "aceleracao": "0-100 km/h em 2,0s (V-Max 445 km/h)"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1650444684180-3f72abb15263?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-arquitetura-myagzp2n-efzj",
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
    "createdAt": "2026-12-30T18:30:10.607Z",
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
    "id": "pauta-live-arquitetura-myagzphl-lcg3",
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
    "createdAt": "2026-12-30T18:30:11.145Z",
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
    "id": "pauta-live-relogios-myagzpi0-ndyv",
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
    "createdAt": "2026-12-30T18:30:11.160Z",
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
    "id": "pauta-live-relogios-myagzp2z-7tk5",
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
    "createdAt": "2026-12-30T18:30:10.619Z",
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
