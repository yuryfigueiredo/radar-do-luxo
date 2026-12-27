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
    "id": "pauta-live-relogios-my5ndobc-katj",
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
    "createdAt": "2026-12-27T09:30:09.624Z",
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
    "id": "pauta-live-supercarros-my5ndnxs-8kxl",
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
    "createdAt": "2026-12-27T09:30:09.136Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1766353134008-bb3b8b99ddd2?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-destinos-my5ndo4u-usdi",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 92,
    "rankingTier": "A",
    "originalTitle": "Superyacht fleet hits 210,000 but only 160,000 berths exist — Blackstone, InfraVia bet billions on marina shortage - MoneyWise.com",
    "suggestedHook": "Superiate fleet hits 210,000 but only 160,000 berths exist — Blackstone, InfraVia bet billions on marina shortage",
    "summary": "Superyacht fleet hits 210,000 but only 160,000 berths exist — Blackstone, InfraVia bet billions on marina shortage MoneyWise.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMikAFBVV95cUxOdTBET2hEazc5QTdXckUyTFFKZnQzVHNIdGhENVdvRXA1SjZLRmVVcEJzeFhhZWtHTmhhTUhOYXVZYTR1SXNhZmdnS3J4NEh3bURfOGNhVFNXeEY1YTZMRUJkX2E2VjdnVDdiU19DNmhkeFc5Qzc0MHUwWHNFbVFLTTBDQ3ZycWlRMFlPM2VKUFc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-27T09:30:09.390Z",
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
    "id": "pauta-live-supercarros-my5ndo0s-kzap",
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
    "createdAt": "2026-12-27T09:30:09.244Z",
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
    "id": "pauta-live-relogios-my5ndnx3-dacs",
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
    "createdAt": "2026-12-27T09:30:09.111Z",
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
    "id": "pauta-live-destinos-my5ndo5v-vmi9",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "This Yard Only Launches 3 Superyachts A Year—Here’s The Last One Of 2026 - Forbes",
    "suggestedHook": "Náutica de Elite: This Yard Only Launches 3 Superyachts A Year—Here’s The Last One Of 2026",
    "summary": "This Yard Only Launches 3 Superyachts A Year—Here’s The Last One Of 2026 Forbes",
    "sourceUrl": "https://news.google.com/rss/articles/CBMivwFBVV95cUxPVEVuRFRnc054YXhzLXRsMWtIN3RwdnhFeGNvZFRpZno1RVlfbTlYaFVLWndZQ3o2bW5Ja1lISmticGtjU2huaFBHeVpueDdlMEJ4QlpoS1NwUE1ieGtEazJ1blhzSmhCTmRTbkl1QVRTYkh2SnBTVmpHckFuU0c5TS03cUF4QnI5YTVQVnQxVGtab0pRN25DYnIzUGJocE1xMUppSGdqSmd4VXlsSzNfc1IwREk2cFFjM2NiV2ZQQQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-27T09:30:09.427Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-destinos-my5ndoae-s85x",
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
    "createdAt": "2026-12-27T09:30:09.590Z",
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
    "id": "pauta-live-arquitetura-my5ndoa7-534n",
    "source": "Google News Superyachts",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Superyachts and Serious Money: What Makes St. Barts the Ultimate Billionaire Getaway? - Times Now",
    "suggestedHook": "Superyachts and Serious Money: What Makes St. Barts the Ultimate Billionaire Getaway?",
    "summary": "Superyachts and Serious Money: What Makes St. Barts the Ultimate Billionaire Getaway? Times Now",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxPR20tZEw2N3VIZFBYVXd0ZXF1Z1JyWHZaRWVMcGxMNTRSbkM2V0VMLVoxRzZ1VkNNNmVRV3RTREZhWFNhZEVBLTVKMVo1eXNmZFBDemp5TVVxVDZqY21Vdmk1a1FUQmdqbDVoNlNmYU9xRmpQdHVVVUpHUXJPUmw1emdtYmRBd01WZnRRZ2IxT3V1TDdyWkxzWVBtUDNWZU1iOGZIaU4yMTFiaGZnM0IzZEl0emMtWjBXT0t5Nm5MTm1DeVd3YmxOVk9PSV9EYlB2UGfSAdcBQVVfeXFMT2Z0Q3FaZjlmbEowbGZ5aV9LcE1KNEFySnB3NUVJTmhydVYwTzBjY2JrTzNINGJBU2syWC1lc0gyaHc5Vk11aTY2bHpBOFFrdGFjVzhYRENaRVkyWnFwRXgyMEdUU3kxdXF2WXZaYTdlcHdpOGRLRGtfdzB0TUIwNFc2OXZBZDFzNHhGdWRQbF9waFV3VVIwd2JBOWQ4MkRrVU82SnNlZXhfN3NLTHc1eDkzS0pBeDRpTEV1eHhaVFc4QXowZmJOQ18zOHRhX09EYkU1ZXpPSlE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-27T09:30:09.583Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1783408360163-3ad59ed27c25?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-my5ndnyf-cgcb",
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
    "createdAt": "2026-12-27T09:30:09.159Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1577735138919-91b6848511c8?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-relogios-my5ndnvl-uenk",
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
    "createdAt": "2026-12-27T09:30:09.057Z",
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
    "id": "pauta-live-arquitetura-my5ndoap-pqga",
    "source": "Google News Architecture & Mansions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "NYC mansion sells for a record $136.25M — and it isn’t even finished - Yahoo Finance",
    "suggestedHook": "Patrimônio & Leilões: NYC Mansão É Arrematado por a record $136.25M — and it isn’t even finished",
    "summary": "NYC mansion sells for a record $136.25M — and it isn’t even finished Yahoo Finance",
    "sourceUrl": "https://news.google.com/rss/articles/CBMilAFBVV95cUxNZEp4cFQ4Z1JFM0ROb0M0R1hIa3p3ajJmdTRBV1ZNSXFIRjBqbExGdUJtTDNHZG05MFRJbmdxTEkyblgyaWU1a2U3UWtueVE1SEdBYV9zay1VUm82bFRMWnpaZ1hFbUpCeDZKSjN1TEFGZGY4ZWtoS2pqRVdsU1cxYWs0bXZ5UEtXOTRTUjBvdGplZEYx?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-27T09:30:09.601Z",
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
    "id": "pauta-live-arquitetura-my5ndob1-yn56",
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
    "createdAt": "2026-12-27T09:30:09.613Z",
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
