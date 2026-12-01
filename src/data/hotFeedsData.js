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
    "id": "pauta-live-relogios-mx50v9fh-lszt",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Rare F.P. Journes, pocket watches and record prices: Inside Geneva’s November auctions - WatchPro",
    "suggestedHook": "Rare F.P. Journes, pocket watches and record prices: Inside Geneva’s November auctions",
    "summary": "Rare F.P. Journes, pocket watches and record prices: Inside Geneva’s November auctions WatchPro",
    "sourceUrl": "https://news.google.com/rss/articles/CBMirAFBVV95cUxQWHBXMTFjNElJSk55SXNNZ0U5TEh0a3dZU1lIZVZPODVRY0NJcHROdmpKbXBlVWdaYS0wWFUtS1FRZEpMbDNKYzNLRjZNanpqQUx2a2lCV1E4eER1akZmZ2dvQmRaVlFMeDRiUkVTNklTa2pfTElDLVVhSEd1RV9HMHE4SHJoVWJUUGxhbHR3dUFMQTMzcTdyS3V0WGdEZy00NF85TlJ1M2pHRDMx?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T18:20:16.637Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-destinos-mx50v8yu-ut3w",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Third time's the charm: a mystery billionaire returns to Benetti for a 262-foot custom superyacht with a beach club that unfolds over the sea, but even this loyal client must wait until 2031 to step aboard - Luxurylaunches",
    "suggestedHook": "Third time's the charm: a mystery billionaire returns to Benetti for a 262-foot custom Superiate with a beach club that unfolds over the sea, but even this loyal client must wait until 2031 to step aboard",
    "summary": "Third time's the charm: a mystery billionaire returns to Benetti for a 262-foot custom superyacht with a beach club that unfolds over the sea, but even this loyal client must wait until 2031 to step aboard Luxurylaunches",
    "sourceUrl": "https://news.google.com/rss/articles/CBMigwFBVV95cUxNNjJETXJDQUhOVVJ2OWNqSzNaWWdabHpVQ2xKSkFQUmRiR0daLVZKU05ieUhFbnlhYmR4aXZDZjdoREJjZGlKVENZaW1XNG83eU5MYzJzaDFFYzItYkFadXNtVnkteUExNGcwWjJKaFZvakJLTnJCNDFPVlliX2pBZjJvMA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T18:20:16.038Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1783344422200-a5493824bcb9?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mx50v91m-67ua",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Abandoned $50M Superyacht PHI Is a \"Ticking Time Bomb\" - autoevolution",
    "suggestedHook": "Náutica de Elite: Abandoned $50M Superiate PHI Is a \"Ticking Time Bomb\"",
    "summary": "Abandoned $50M Superyacht PHI Is a \"Ticking Time Bomb\" autoevolution",
    "sourceUrl": "https://news.google.com/rss/articles/CBMinwFBVV95cUxOSVFUOXVPdmhqSFBoZEh0eUdUTGZhQktNdzRXQVZndE5aMjM3SDZSV2xzN1Q3LUN5aUY0MHBQQVNOUkhpdkxPaFJWMXd5ZHpMWGxZcllUc2p1MUpnRGFtNE1nSVZBbzV6VTMwOE5IbUxGRHlMX0N1TzQ1Zmh2Y2RVbnhfVjZ6b3Viclk1TVBkRmhtVkc0aUQ4bnhrZDhvdUU?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T18:20:16.138Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1614350391736-ed8619d63c06?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx50v8dy-tjxx",
    "source": "Robb Report Global",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Steve McQueen’s Iconic ‘Le Mans’ Porsche 917K Is Heading to Auction—Again",
    "suggestedHook": "Hipercarros: Steve McQueen’s Iconic ‘Le Mans’ Porsche 917K Is Heading to Auction—Again",
    "summary": "The race car from \"Le Mans\" was previously owned by Jerry Seinfeld, who sold it in 2025.",
    "sourceUrl": "https://robbreport.com/motors/cars/steve-mcqueen-le-mans-porsche-917k-auction-1238874462/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T18:20:15.286Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/steve-mcqueen-porsche-917k-01.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mx50v971-l4wh",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "After going to space and sailing Jeff Bezos’s $500 million megayacht, Katy Perry just spent $4,400 an hour with Justin Trudeau inside a 334-square-foot Orient Express carriage hiding a secret tearoom, a brass bathtub, and 1,000 books. - Luxurylaunches",
    "suggestedHook": "After going to space and sailing Jeff Bezos’s $500 million Megaiate, Katy Perry just spent $4,400 an hour with Justin Trudeau inside a 334-square-foot Orient Express carriage hiding a secret tearoom, a brass bathtub, and 1,000 books.",
    "summary": "After going to space and sailing Jeff Bezos’s $500 million megayacht, Katy Perry just spent $4,400 an hour with Justin Trudeau inside a 334-square-foot Orient Express carriage hiding a secret tearoom, a brass bathtub, and 1,000 books. Luxurylaunches",
    "sourceUrl": "https://news.google.com/rss/articles/CBMinwFBVV95cUxPQVAwbTJNc290Q1FjWUlaN2dCSmN3MzZDMHVjUVZ4Z2Q5THFGRVRLZ3VGbXpNRWR3blc2TGVDU2h5SFRoN0FFelJ2RmdKQ1ZFY2F0cDVwa1pZSDhaM0t0MXVwdHdSUWRHS21PcFZ5Wm5aNjZFbjRnYmZUOGkyeHE0aFhIanF1cXZBYkx0eFh4dU95el9IaGJNdXJrZEloRlE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T18:20:16.333Z",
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
    "id": "pauta-live-supercarros-mx50v8wv-2i10",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Ferrari’s 2027 WEC Hypercar: Many small improvements - SPEEDWEEK.com",
    "suggestedHook": "Ferrari’s 2027 WEC Hypercar: Many small improvements",
    "summary": "Ferrari’s 2027 WEC Hypercar: Many small improvements SPEEDWEEK.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMifEFVX3lxTE9fUnZzTE10WjY5R2xlZFhOT09QWmhEWWJOdHVxQWx6RV9JM2R5Y0dTRzNCLTJtMHRsV3llS0JrNjhMSHlOYTIxbFJSWFY5cVkyN05lNl9IcjVvaURXeTBteXlPV1Vwb3R0dGIzN0Q2VFpHc3BWY1RDcm5zSTE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T18:20:15.967Z",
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
    "id": "pauta-live-arquitetura-mx50v8f2-ovk3",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "This Rare Fra Bartolommeo Painting May Fetch $7 Million at Auction",
    "suggestedHook": "Patrimônio & Leilões: This Rare Fra Bartolommeo Painting May Fetch $7 Million at Auction",
    "summary": "The piece bears a $7 million high estimate, which would be his second-highest price at auction.",
    "sourceUrl": "https://robbreport.com/shelter/art-collectibles/fra-bartolommeo-christies-old-masters-auction-1238871552/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T18:20:15.326Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/11/Fra_Bartolommeo_Christies.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx50v9eb-djs4",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Christie's Leads Asia's Luxury Auction Market, Achieving a Record-Breaking Total of HK$1.30 Billion / US$166.1 Million in One Week - Christie's Press",
    "suggestedHook": "Christie's Leads Asia's Luxury Auction Market, Achieving a Record-Breaking Total of HK$1.30 Billion / US$166.1 Million in One Week - Christie's Press",
    "summary": "Christie's Leads Asia's Luxury Auction Market, Achieving a Record-Breaking Total of HK$1.30 Billion / US$166.1 Million in One Week Christie's Press",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiTkFVX3lxTE1SeVVtNlVVOGdMdV80NldXRWllMDZlUVBaMFVLS0JmWlcycE5UOERSa0ZLRG1PdnlqYi1XbU9vdnNNUERBMEltZ1JKSldzZw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T18:20:16.595Z",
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
    "id": "pauta-live-supercarros-mx50v8tr-bfky",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 84,
    "rankingTier": "B",
    "originalTitle": "Ford Racing Unveils GT41 Hypercar for 2027 Return to Top Class at Le Mans - DBusiness Magazine",
    "suggestedHook": "Hipercarros: Ford Racing Unveils GT41 Hypercar for 2027 Return to Top Class at Le Mans",
    "summary": "Ford Racing Unveils GT41 Hypercar for 2027 Return to Top Class at Le Mans DBusiness Magazine",
    "sourceUrl": "https://news.google.com/rss/articles/CBMisAFBVV95cUxNOVBJemRqS1g5QWwweVlFS3VnMm1tUDJYWGRCUzIyQzhxYTU4X1Q3ZzdYN3FFeURmZVVJSTFsczZ3WERhQkdSS0plUkllb0Voc01EUzVlbWFlTmZMNmE1Z0hIX1daVFd1YXU4ZWRzQXhUY0pqRnJTWV9LNnJ1LWxJM255NFk2eXZ0WjREWHdmcUEtRTU4RHBVeV9OMkIxNExHcHE4Ry13bjlEZTYzYVlNVA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T18:20:15.855Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mx50v8in-xhc1",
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
    "createdAt": "2026-12-01T18:20:15.455Z",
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
  },
  {
    "id": "pauta-live-arquitetura-mx50v8ek-zplv",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "This Exclusive New Condo Development in Palm Beach Will Offer Just 32 Homes",
    "suggestedHook": "Patrimônio & Leilões: This Exclusive New Condo Development in Palm Beach Will Offer Just 32 Homes",
    "summary": "Residences at OLIN Palm Beach start at $15 million.",
    "sourceUrl": "https://robbreport.com/shelter/new-construction/first-look-inside-olin-palm-beach-1238850759/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T18:20:15.308Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/Olin-Palm-Beach-4.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mx4lwc76-e1zc",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Millionaires moving to UAE boost demand for superyachts - Khaleej Times",
    "suggestedHook": "Náutica de Elite: Millionaires moving to UAE boost demand for superyachts",
    "summary": "Millionaires moving to UAE boost demand for superyachts Khaleej Times",
    "sourceUrl": "https://news.google.com/rss/articles/CBMimAFBVV95cUxQZVF2TXZvT3BSZl9nUE1vQmZkYjRZSGIyNlNrT1JNVTRCa2VpRmlLeVhkZENMem1QcUFsWUN0MlVMXzBDcDYzMlloc2tObE5yZjEyZWl0eUxlVkpoSndVd0hILUtYSEFNQzZURjB3VnZEVUtMSU85T2tIS3JRTm1zVHhxTk8zLXNmRk02aTM3NDFyTEp3RVhaRA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T11:21:12.642Z",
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
    "id": "pauta-live-supercarros-mx4lwb7t-egen",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Only Six Were Built: How the Royale Helped Define a Century of Bugatti - duPont REGISTRY News",
    "suggestedHook": "Only Six Were Built: How the Royale Helped Define a Century of Bugatti",
    "summary": "Only Six Were Built: How the Royale Helped Define a Century of Bugatti duPont REGISTRY News",
    "sourceUrl": "https://news.google.com/rss/articles/CBMivAFBVV95cUxQV0drQ3pSMnQybXFCY0UzM3BTR3JxUzlBOFF6T3RzR0JSUzlXeGZiWjduaER5TkxsR3p2b0VhcXhhSTJ3cDFGUFd6ZXhjd0RkTGp3QkZYWkZ2OXp6SXlDdUVCMmFFUVBLOUczSzJLV0N6ZWVqdUpSeFBHVDlGdVBPSlFZLTVobDFMZzJLanhkTmtsdUZrS1p4YWUtb2lxYU1TWTBka3dlUUJ0dXhtOGEwY2dETkdTMV9ZTlFVeg?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T11:21:11.369Z",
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
    "id": "pauta-live-supercarros-mx4lwbal-ne06",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "This Ferrari Is Lighter, Less Complex And Cheaper Than The Hybrid Supercar It's Based On - HotCars",
    "suggestedHook": "Hipercarros: This Ferrari Is Lighter, Less Complex And Cheaper Than The Hybrid Supercar It's Based On",
    "summary": "This Ferrari Is Lighter, Less Complex And Cheaper Than The Hybrid Supercar It's Based On HotCars",
    "sourceUrl": "https://news.google.com/rss/articles/CBMimwFBVV95cUxOOXo5YnhvRHdpWWZuOTRuMFJHU1NmTWgzakJaSzR1dHlGdU1RNWFENkt6dm5DRThUQTctSUpwN2Y2RWJUR2UtZ1BfdmREQmlRZksyOHJucE11d05wSTBtZUNiT1NkNTRGRmsxdDkzbjRnNEJwZW5HSWY3NC01UGNBRXZKVHpMbTE3LWhaRlZGUnNsRElZak9ZNGJEdw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T11:21:11.469Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1610880709844-b97111a986f7?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx4lwci0-6k23",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Under-40 Collectors Drive Hong Kong Jewelry Auction Records - Wisevoter",
    "suggestedHook": "Patrimônio & Leilões: Under-40 Collectors Drive Hong Kong Jewelry Auction Records",
    "summary": "Under-40 Collectors Drive Hong Kong Jewelry Auction Records Wisevoter",
    "sourceUrl": "https://news.google.com/rss/articles/CBMijgFBVV95cUxQUkoxTURlXzIxZHFFZDdCS204b3NRSmswYnpBMGxLU0NYTExBNVNhbWZIM3REdUREMThCWEJmOUpHYUE2cFB1UjBMN2J4ZGJPdGhFX2lreE5mbjVPazMxaGFoN0V1UkxIYUN3QkVPbUthYlRlOC1MS3QwU3NFQkZ5OUQzNlRNb2V0cGxsVi1B?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T11:21:13.032Z",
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
    "id": "pauta-live-arquitetura-mx40g1q8-wmxr",
    "source": "Google News Superyachts",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "SRI Global Wins Auction for The Italian Sea Group - Megayacht News",
    "suggestedHook": "Patrimônio & Leilões: SRI Global Wins Auction for The Italian Sea Group",
    "summary": "SRI Global Wins Auction for The Italian Sea Group Megayacht News",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiggFBVV95cUxNc1JLSDVLdFRta1VGMnAySmNCQnRKZVAtcl9faGNUZjBNN0F5NENHbjN5WUV5TllMMnlocHM4amp6cHIwWEFqdThCcmZwYThaQ1VRNlE4UlJsOEsxel9iVU1pengxbjlfUXBOYkVDdDViVHc3amVIcDNwbTlJZHVvWm9B?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T01:20:40.640Z",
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
    "id": "pauta-live-supercarros-mx40g0rj-o0nz",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Classic Car Restorer Walks The NEC Show And Calls The Ferrari 365 GTC4 The V12 Underdog Because It Launched Right As The 1973 Oil Crisis Hit - NewsBreak: Local News & Alerts",
    "suggestedHook": "Classic Car Restorer Walks The NEC Show And Calls The Ferrari 365 GTC4 The V12 Underdog Because It Launched Right As The 1973 Oil Crisis Hit - NewsBreak: Local News & Alerts",
    "summary": "Classic Car Restorer Walks The NEC Show And Calls The Ferrari 365 GTC4 The V12 Underdog Because It Launched Right As The 1973 Oil Crisis Hit NewsBreak: Local News & Alerts",
    "sourceUrl": "https://news.google.com/rss/articles/CBMisgJBVV95cUxPbkNEandNOUlOb0FnQjY5TldVYlRVV2hvYmZEUnIzb2NTX2pqLW1NUEs2blNHbUZOVGJPX2FIQ2hQR21oSXBlX1pqNGdoRmtmbURndUhCbHhiclFsSmplR2pkbUpBMTJDOGFDc2g1MTdwb3E4cUh5Q3pjOUdqU1VUME1pLUNodHFfbGdpNG9POVdmSUU2NGhHYlFlS3NPVzVoZGNlLVcyVVVOYlUwNFJ3YnAySTFaS2xqNGNIMVQ1SnYybkplbG8yTzlHUnVYeTJJajVSMjVPQ1BMWDVJUW1DUnkxYXo2S0NyZHctdGhYa3JYS3c0Wks1Vm50NmpheVJFNmNxbDJseFJ3bHU2c2ZTR09aQ1RiaVE2ckJ2SkwzQjVybHF0LVBjY1lnckcteERfZXc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T01:20:39.391Z",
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
    "id": "pauta-live-estilo-mx40g01x-oqvi",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta-Costura",
    "badgeColor": "border-rose-500/40 text-rose-400 bg-rose-500/10",
    "category": "Alta-Costura",
    "categorySlug": "estilo",
    "authorSlug": "clara-meirelles",
    "rankingScore": 82,
    "rankingTier": "B",
    "originalTitle": "Introducing – The Lyrical Slim d’Hermès Sous le Charme d’Orphée",
    "suggestedHook": "Apresentação: The Lyrical Slim d’Hermès Sous le Charme d’Orphée",
    "summary": "Characterised by impeccable artisanship and a refreshing dose of poetic licence, Hermès frequently borrows design cues from one product line to reimagine them on another. Watches are no exception, and like a host of earlier equestrian-themed models, the latest Slim d’Hermès Sous le Charme d’Orphée reference borrows",
    "sourceUrl": "https://monochrome-watches.com/slim-d-hermes-sous-le-charme-d-orphee-introducing-price/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-01T01:20:38.469Z",
    "validityHours": 24,
    "specsPreview": {
      "atelie": "Savoir-faire artesanal europeu",
      "materia_prima": "Couros e tecidos nobres de curtume tradicional",
      "curadoria": "Clara Meirelles"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/11/Hermes-Slim-Sous-le-Charme-dOrphee-enamel-miniature-painting-1-600x237.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx3lfflh-c40v",
    "source": "Robb Report Global",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Porsche’s One-of-a-Kind ‘Project Gold’ 911 Could Fetch $4 Million at Auction",
    "suggestedHook": "Hipercarros: Porsche’s One-of-a-Kind ‘Project Gold’ 911 Could Fetch $4 Million at Auction",
    "summary": "RM Sotheby’s is offering the last air-cooled example of the 911, which was built 20 years after production of the 993 generation ended.",
    "sourceUrl": "https://robbreport.com/motors/cars/porsche-project-gold-911-rm-sotheys-auction-1238867301/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:17.717Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/11/Porsche-Project-Gold-911-opener.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx3lfftc-xc9x",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Sleek Bugatti Four-Door Sedan Joins the Tourbillon Across Imagination Land, and It's Not Electric - autoevolution",
    "suggestedHook": "Bugatti Tourbillon: O V16 Híbrido de 1.800 cv com Instrumentação Suíça Analisado em Telemetria de Pista",
    "summary": "A lenda de Molsheim substitui o mítico bloco W16 por um V16 aspirado de 8.3L associado a três motores elétricos e instrumentação mecânica de titânio puro.",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi2wFBVV95cUxPTnlOUk9EOWFPUDVGeXNoUTVFc0NGZ0FPMklEcUxHTGpHUUk0TmgxUG5JbHBmbEtzbXRqc2g0Q3VWQ29mZV90ZFlCTVlINGRSRndZdnFNVnpvNmFqdk1ZanVhcnhZNC03aFdackVFT0IySDFTemNwSzFIaU9mVUk3LUZycmZNNmVFeEJjZjVPWXV4SWRyUjV3UGRoY3F6ZDRUVU9ILXJIYjI4YkxVbTdXWDVEekd0bUZtTmNSZUR5UGdYQ2x6S1ZuaVFEa0JIWFI3a1ZXSk9ieFRRNU0?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:18.000Z",
    "validityHours": 24,
    "specsPreview": {
      "propulsao": "V16 8.3L Nat. Aspirado + 3 Motores Elétricos",
      "potencia": "1.800 cv combinados (9.000 RPM)",
      "painel": "Instrumentação esqueletizada em titânio e safira",
      "aceleracao": "0-100 km/h em 2,0s (V-Max 445 km/h)"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1635488591151-c7a12939669b?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx3lffqn-hnzk",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "New Alpine A110 is targeting Ferrari & Porsche-level driving dynamics - The Supercar Blog",
    "suggestedHook": "Hipercarros: New Alpine A110 is targeting Ferrari & Porsche-level driving dynamics",
    "summary": "New Alpine A110 is targeting Ferrari & Porsche-level driving dynamics The Supercar Blog",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiogFBVV95cUxPa3o5bHg5bzRxQW1rRk1fZXNkb21XUW5QTXBYakNIcUlzU2tWeHJ6WFRZcXpBZ1Y3bTFhTUVhSHdNYUxTSWo1REFuQ3lQWTFOVGJsVUZXbjlGZUpiRDVsMWhibm04TWYxeDdjWEh2bmdVYTJ5a2pJaHNzUkl6ay1fbjktMXdmaFJfUHZHOGFoY2xJVnJLaFdLRExRejlYWDBFVUE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:17.903Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mx3lfflb-9dhy",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "This $100 Million Palm Beach Mansion Brings Regency Style to the Waterfront",
    "suggestedHook": "Patrimônio & Leilões: This $100 Million Palm Beach Mansão Brings Regency Style to the Waterfront",
    "summary": "The 10,000-square-foot mansion was originally designed in the 1950s by influential architect Marion Sims Wyeth.",
    "sourceUrl": "https://robbreport.com/shelter/homes-for-sale/waterfront-mansion-palm-beach-estate-section-for-sale-1238858516/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-11-30T18:20:17.711Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/11/200ViaPalma_FI.jpg",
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
