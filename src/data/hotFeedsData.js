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
    "id": "pauta-live-relogios-my72tkcj-7g8y",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 93,
    "rankingTier": "A",
    "originalTitle": "Sotheby's Important Watches Results: Patek Grand Complications Sets a Reference Record - stupidDOPE",
    "suggestedHook": "Sotheby's Important Watches Results: Patek Grand Complications Sets a Reference Record",
    "summary": "Sotheby's Important Watches Results: Patek Grand Complications Sets a Reference Record stupidDOPE",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxPOFQ2SEtGRXptUVpVbkZYenFzTzhtazEyQmNsc09MOHlaekgxZGZtV0xzX1BxenBpWnhnOUt1bmE4VzM0U1VUanpBQUctc2dFcFNYWFdfcm9oSFE0ZWlOSTdrWENScHZ1cDUtX1dBT0xJRGJ2bFhFQUMwbm9rN1pUaW1mYnBDQnFUR1BJeEpGNmpPVzBralFnSG5hbU1nUmZUVkV5Z0h0Y0I?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T09:30:11.395Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-my72tk4n-86my",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 92,
    "rankingTier": "A",
    "originalTitle": "Michael Schumacher’s One-Off Bugatti May Fetch Up to $8.5 Million at Auction - Autoblog",
    "suggestedHook": "Hipercarros: Michael Schumacher’s One-Off Bugatti May Fetch Up to $8.5 Million at Auction",
    "summary": "Michael Schumacher’s One-Off Bugatti May Fetch Up to $8.5 Million at Auction Autoblog",
    "sourceUrl": "https://news.google.com/rss/articles/CBMipwFBVV95cUxOUDFLbGJVZEpKejBjUlJUcDZUdXE1R0lyS09qdmZROHJpXzJKNEpKdXIyaTRVWVpCZlRWaXB6SUhSVXNmODZiRnI5Yy1iUVB3a1hzTGxYdkZpVXZRa2NWOHRxaGxfSzVHcm4tamFDaGtvQld2dFhZRzdDYjBFSDY5bFR4bjNzck1zS1ExbE55NVJZQWVPYUtLTEJvekFiMDJOTzQ2UElaQQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T09:30:11.111Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1660326040484-fc0cb33d0b23?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-my72tk28-c694",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "This Ferrari F40 With Genuine LM Parts Is Already Bidding At $3.3 Million - Motor1.com",
    "suggestedHook": "Hipercarros: This Ferrari F40 With Genuine LM Parts Is Already Bidding At $3.3 Million",
    "summary": "This Ferrari F40 With Genuine LM Parts Is Already Bidding At $3.3 Million Motor1.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5jckJFMmdpVmhJb2k3LWVtWjRvMEhKRzdhT01iOUxjMFo2TzRqc0N6aWRBc3dVcERkclRQVFFackIweXEyQVQ3eTFQRmRmaEs4dVpIcHIyU2VNLXpRMjQ2cG5IZ25OaFd6OGhlZEhhV3g?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T09:30:11.024Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1661311928884-7e36f478109f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-my72tk3x-4vo5",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Koenigsegg's $5.1 Million Sadair's Spear Gets A Striking Red Ragnarok Edition - Motor1.com",
    "suggestedHook": "Hipercarros: Koenigsegg's $5.1 Million Sadair's Spear Gets A Striking Red Ragnarok Edition",
    "summary": "Koenigsegg's $5.1 Million Sadair's Spear Gets A Striking Red Ragnarok Edition Motor1.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMif0FVX3lxTFBHakxTTTlUTDE0MFctUnZGMnlVNDR6RmNXZ1pkX05RbDY1X181N19oNkd2Y09wVkVCOGlLazRaVkpjZ25YNmZldDFnWTBWRDhTYUJRcWhFbG8xcFk3R3poNUJUTnJ5T05MTlVBdldsZ2NqdGVtZHl3SXJ3S3NfUU0?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T09:30:11.085Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-relogios-my72tjyg-gs8f",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Year In Review: The #13 Story of '26: Nine Incredible Watches I Saw Inside The Archives At A. Lange & Söhne HQ",
    "suggestedHook": "Year In Review: The #13 Story of '26: Nine Incredible Watches I Saw Inside The Archives At A. Lange & Söhne HQ",
    "summary": "A closer look at some absolutely unforgettable references I saw in Glashütte, including watches owned by Walter Lange and Günter Blümlein.",
    "sourceUrl": "https://www.hodinkee.com/articles/the-13-story-of-26-nine-incredible-watches-i-saw-inside-the-archives-at-a-lange-and-sohne-hq",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T09:30:10.888Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/f8b6f19b-13e7-4839-8dcd-1dacc5fa1d02/Nine-Incredible-Watches-I-Saw-Inside-The-Archives-At-A.-Lange-Sohne-HQ.jpg?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
    "imageIsFallback": false,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-arquitetura-my72tkc3-qhj9",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Luxury auctions thrive as demand for rare vintage goods grows - Chosunbiz",
    "suggestedHook": "Patrimônio & Leilões: Luxury auctions thrive as demand for rare vintage goods grows",
    "summary": "Luxury auctions thrive as demand for rare vintage goods grows Chosunbiz",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxObXJmME1HeFlEM2pPLUhTaDNqdjIwS3hHdy1aQjR2cF9odk1VT2F1dlpvUU5JMEF4Y1ppclhSZ0c0ZmhTT3psZWMyb0FTZVUybHBMaFlaUHNWRkZCbkM3RzJTR2M1NTRlZW14d00tMUQ2azhDVlU3c3huSENRR2pEQ0o3cWVWalpf0gGcAUFVX3lxTFBQcDVfNHBINHM3azZFR1JpQ2RRcXAtTHRNVzE4VEdaOS1BRzRQWi11RDV1b1lQUUFKelJoc2l3NlhINTIyeGFWZ2ZSQkhSNlJIMEoyWS1XX3lyZlZiLTY1SmdkVDRjWUtBQXEycUF4WVkwYTNsdVA5TDZRQ09aSlpfMnoxWnlSOHAxMTQ5VE03dnRZWlpyb2NmT1hOZw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T09:30:11.379Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-relogios-my72tjzx-qbew",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Video – Inside the Patek Philippe Museum",
    "suggestedHook": "Alta Relojoaria: Video – Inside the Patek Philippe Museum",
    "summary": "What the Stern family has accumulated in terms of horological highlights and important pieces of watchmaking history is nothing short of impressive. And it is only 25 years since the doors of the Patek Philippe Museum opened to the public. Inside, you’ll find one of the world’s most important horological collections,",
    "sourceUrl": "https://monochrome-watches.com/inside-the-patek-philippe-museum-video/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T09:30:10.941Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2020/11/Patek-Philippe-Graves-600x237.jpg",
    "imageIsFallback": false,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-arquitetura-my72tkc8-ms5o",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Christie's $8.5 Billion Year: Pollock, Brancusi and Rothko Set 3 Artist Records in 2026 - stupidDOPE",
    "suggestedHook": "Christie's $8.5 Billion Year: Pollock, Brancusi and Rothko Set 3 Artist Records in 2026",
    "summary": "Christie's $8.5 Billion Year: Pollock, Brancusi and Rothko Set 3 Artist Records in 2026 stupidDOPE",
    "sourceUrl": "https://news.google.com/rss/articles/CBMijgFBVV95cUxQcDg4ZVJCdmg3bjhYTUZiaUJTa2pPelJzRW1GeUlVQTVId1ZrOGhBTG5QNERPbjMxYnFDbExHbGt1NUxlbzl1Sk1oNHU5QnQzR19UQTRYMHcwb1MwTHJnRnVxbEJNblVURTZIamNIVjFJbzJUdFlUMlN3TjNZQnh1R2Fxd3JwN1hEYjFtYWRn?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T09:30:11.384Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-arquitetura-my72tkbt-th7j",
    "source": "Google News Architecture & Mansions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Jon Bon Jovi’s Former NYC Penthouse Hits Market for $38 Million - Mansion Global",
    "suggestedHook": "Patrimônio & Leilões: Jon Bon Jovi’s Former NYC Cobertura Hits Market for $38 Million",
    "summary": "Jon Bon Jovi’s Former NYC Penthouse Hits Market for $38 Million Mansion Global",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxOYnpNLXZUSkRWR0FneVhjLUN1VEw2UWcyOExwSXotbGNNZTBBVld0ZnY2RG5mY2ZhM3ZMSTNfVWV3ZDJ2aURHZVJaS2xNVC04V0JPV2VwSzhGX1RSNXlZRk9Mb2MzTkhaVWlTRDVyRDhkejYtX0d1OU5Mb0dSbGpTOUhtLWNuN3ZXQldaZGpjUUgyMmN5UWZpX3lIaVMxZ2VMbm93MEhhOF9GNDjSAbABQVVfeXFMUEFvWWdOc1MyemlQTTEwaXFZT09oRjBPZ0NtZ1lpQ3BxeVFlNXNTLU1fclBsZjlWRzRicmFKbktLVWdiMlBER0dDaEo3RXFZc19JcVlnSXNIeTJZNGZncVgyRDY0d196TWM1VTFjQV9sMVdXQ2RPMENVdE50RjE2bjBneUtIRGFXNHk3bW1rSldUWlhNY3dJbVdlMzlCeXFfdEVCZUNJelpfb1l4OVJzYkg?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T09:30:11.369Z",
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
