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
    "id": "pauta-live-relogios-my66o6oh-fjzr",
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
    "createdAt": "2026-12-27T18:30:12.689Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-my66o6cv-f793",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 92,
    "rankingTier": "A",
    "originalTitle": "Michael Schumacher's One-Of-A-Kind Bugatti EB110 Is Heading To Auction - Motor1.com",
    "suggestedHook": "Hipercarros: Michael Schumacher's One-Of-A-Kind Bugatti EB110 Is Heading To Auction",
    "summary": "Michael Schumacher's One-Of-A-Kind Bugatti EB110 Is Heading To Auction Motor1.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiggFBVV95cUxQeVlSVnN0S0JsWHFZUXcxcFVkSy1VY0xlTXc1em5SWTliLUVwMGsyRHJ1UHZkZE5JMzRjOEhvT0R2TkxuS09jU01JRjhiOG1LTXhoUlo1NHJkUmNrODVJZ2cwaEdyNTdXS3o1NzZnbWdBa1FhLUI5TGRMRV9HU1J6MU1n?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-27T18:30:12.271Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1552176625-e47ff529b595?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-my66o6fa-1we0",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Gordon Ramsay Drives Brand-New $600k Ferrari in London, Hands the Keys to a Supercar Spotter - autoevolution",
    "suggestedHook": "Gordon Ramsay Drives Brand-New $600k Ferrari in London, Hands the Keys to a Supercar Spotter",
    "summary": "Gordon Ramsay Drives Brand-New $600k Ferrari in London, Hands the Keys to a Supercar Spotter autoevolution",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxQZWFyc3FIek9BZDhQRExxU0FsV0ZnYkxqMThVanhMUG1jalZXU21rRmJ5eEg2bWpZUXY2UkhtZjd6bFZ0M2lveVNqWDZwejBvcEQ2T2lFc2d6RVJ1WThMNWE1WVZwOWxSTEdzVklHVXY0TjdxMG9tMzc4M1V0SHBydEJDeXc3X05oM3lmS3hfX0o1ajVwQTBnY3BlQjdYSmxjX1RyWlQzV0RTRzZyT0ZHQ3FaSmI2dE1Xd2dXMmxTcXMxLW5veU11Q3NBQW15bU5vQUNj?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-27T18:30:12.358Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-relogios-my66o6ax-9a2b",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "First Look – ArtyA Drops Tiny Purity Pieces in 200-Million-Year-Old Fossilised Cases",
    "suggestedHook": "Alta Relojoaria: First Look – ArtyA Drops Tiny Purity Pieces in 200-Million-Year",
    "summary": "ArtyA, the independent, Geneva-based brand founded in 2009 by Yvan Arpa, has long demonstrated a taste for unconventional materials. Lately, the brand has moved toward high-tech transparent cases that showcase its proprietary skeletonised movements as if suspended in mid-air. The first adventure in transparency came",
    "sourceUrl": "https://monochrome-watches.com/artya-drops-tiny-purity-pieces-in-200-million-year-old-fossilised-wood-fossilised-coral-cases-review-price/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-27T18:30:12.201Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/12/ArtyA-Drops-Tiny-Purity-Pieces-in-200-Million-Year-Old-Fossilised-Wood-and-Coral-Cases-9-600x237.jpg",
    "imageIsFallback": false,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-destinos-my66o6nf-5kb8",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "A multimillion-dollar New Year’s Eve: How billionaires are ringing in 2027 aboard Caribbean superyachts - NEWS.am Style",
    "suggestedHook": "A multimillion-dollar New Year’s Eve: How billionaires are ringing in 2027 aboard Caribbean superyachts",
    "summary": "A multimillion-dollar New Year’s Eve: How billionaires are ringing in 2027 aboard Caribbean superyachts NEWS.am Style",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiTEFVX3lxTFBTdVJlQnI3VXVsNnhJdkxmVklSVkFBWkFtYlM5bmJGai1yWXlhakprRnZIS1ZpLWlkdEtsbFpGVVdUS2R1RXZiUnU3YTA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-27T18:30:12.651Z",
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
    "id": "pauta-live-supercarros-my66o6d5-px9d",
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
    "createdAt": "2026-12-27T18:30:12.281Z",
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
    "id": "pauta-live-destinos-my66o6ll-u38p",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Molly’s Game Trio DiCaprio, Helly and Maguire Party on $150million SuperYacht - Pokertube.com",
    "suggestedHook": "Náutica de Elite: Molly’s Game Trio DiCaprio, Helly and Maguire Party on $150million Superiate",
    "summary": "Molly’s Game Trio DiCaprio, Helly and Maguire Party on $150million SuperYacht Pokertube.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNeVRDS2c2VXJWVWlCMjBXU0E5ZGp5QjJHNXo0LWdWd0FlSlIwdjFBbjl6VTRETTctXy04N3p5dTFLYXJaU2VtU3NaLVRaakJfZWFGYWxxYkZuMmhiS3pyWllfSDNtZmpNMTJjb2FlV0pxbW8yWWJyVTlvbmpFS2dFY2hzSjBuY2lSMDMyRV9FY1d5dHlaLTJneTVsenpNcTFjbWVhOWlSVmxUTTAxQ2c?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-27T18:30:12.585Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1783344422200-a5493824bcb9?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-relogios-my66o698-lzez",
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
    "createdAt": "2026-12-27T18:30:12.140Z",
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
    "id": "pauta-live-arquitetura-my66o6ns-l7kx",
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
    "createdAt": "2026-12-27T18:30:12.664Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-arquitetura-my66o6lg-uln1",
    "source": "Google News Superyachts",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Not Dubai or London but this hotel in India spent seven days building one worth $13 million, with a 50-carat diamond and a 55-carat Paraiba tourmaline. - Luxurylaunches",
    "suggestedHook": "Not Dubai or London but this hotel in India spent seven days building one worth $13 million, with a 50-carat diamond and a 55-carat Paraiba tourmaline.",
    "summary": "Not Dubai or London but this hotel in India spent seven days building one worth $13 million, with a 50-carat diamond and a 55-carat Paraiba tourmaline. Luxurylaunches",
    "sourceUrl": "https://news.google.com/rss/articles/CBMihgFBVV95cUxOZktISFZJd2hjVkN0VDNPMjEtWnlDems3MGNGMTN6a0NHTDFqbGs5Si1wZFluZ2VHekFDN1I3eVRLaEVqdkRXRFdqWmRGbnVNVjlPM0F0RzlIb01BeW5Kc3d2eHZVZDdrN0RTa0RvZ2R3LUdMZ191RGh2SFc3NkFKY1lKbkp3dw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-27T18:30:12.580Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-my66o6o0-f8x3",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Bing Crosby's family collection sold at Sotheby's for… - inkl",
    "suggestedHook": "Patrimônio & Leilões: Bing Crosby's family collection sold at Sotheby's for…",
    "summary": "Bing Crosby's family collection sold at Sotheby's for… inkl",
    "sourceUrl": "https://news.google.com/rss/articles/CBMizwJBVV95cUxNWWpEYnNqYVNfa2k4ZEppbkREMWlsTU1MSlNEMmxIdTlLOUloODI0YUZsSG0tdFZON0l0ZUJaLXVobnFBdWY3NGNub1UwNkI5LW0teVY5eHV5VG9VS1Y0aDJmNnRDZFEtMmxDUXh3YUpHakN0aWNvaXcwbzdqVmJKM3RIZDQwTFY2WHBTejFpM1hubDRzWldLajZNRHVqX25FSHVfUnhTWXJyMU1VbmF3ajc4NjBYUmg3V3VSMEMxSHhxV3BTaTdOdnRSVk1seVhIdTBRVHp4QzZYdDNwOGE0RmRDTTQ2QUxKa0tDUkdNREpzWnEtb3Q4RTRXV3dzTmlmcnlHZktmYlY2UjNaa25pQnNLOHN0SmRKeWZ6ZmlpUkVhN1RGZjZEUVZ6Z2ZJdHNSOFJBQmRualBjQkpIeWpwZWE1ZWNPUlpZc1lPQ2JlNA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-27T18:30:12.672Z",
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
