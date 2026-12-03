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
    "id": "pauta-live-relogios-mx7vstmq-puoi",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Introducing – A Double-Sided Masterpiece, Vacheron Constantin Unveils the Unique Acanthus Leaves",
    "suggestedHook": "Apresentação: A Double-Sided Masterpiece, Vacheron Constantin Unveils the Unique Acanthus Leaves",
    "summary": "One lucky collector is in for an extraordinary year-end treat with Vacheron Constantin’s latest Grand Complication, created by its elite Les Cabinotiers atelier. A colossal feat of miniaturisation, the Acanthus Leaves is a one-off, double-sided 47mm wristwatch packed with 15 complications – astronomical, calendar and",
    "sourceUrl": "https://monochrome-watches.com/a-double-sided-masterpiece-vacheron-constantin-unveils-the-unique-acanthus-leaves/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-03T18:21:43.298Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/12/Vacheron-Constantin-Les-Cabinotiers-Grand-Complication-Acanthus-Leaves-1-600x237.jpg",
    "imageIsFallback": false,
    "status": "published"
  },
  {
    "id": "pauta-live-destinos-mx7vsu3i-gfxj",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Laurentia spotted in Genoa: the 55-metre Heesen Yachts superyacht is for sale at €36.5 million - Daily Nautica",
    "suggestedHook": "Laurentia spotted in Genoa: the 55-metre Heesen Yachts Superiate is for sale at €36.5 million",
    "summary": "Laurentia spotted in Genoa: the 55-metre Heesen Yachts superyacht is for sale at €36.5 million Daily Nautica",
    "sourceUrl": "https://news.google.com/rss/articles/CBMipwFBVV95cUxNSFF5WklLR2hhekFsR0ZiSmllZWl1QnV1QTllb09EaGk3REZQMmg4LUEtOHAtMHA2QVMtMVVMOXRKU0loS3JOajVvVHZZMVd4Z1NJenJ3NEE5RUNEX1NGRGFtZFpTVHEzNldnWmdpcWdubVpCX3hRYUFkVDRuNVprRjEtTTBpYVFaR3dadDNicjNrTjJNZjJpVTdQWmZRcG40cXBleGNxQQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-03T18:21:43.902Z",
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
    "id": "pauta-live-destinos-mx7vsulr-sz9g",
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
    "createdAt": "2026-12-03T18:21:44.559Z",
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
    "id": "pauta-live-arquitetura-mx7vsu3r-jxsa",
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
    "createdAt": "2026-12-03T18:21:43.911Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1604737637145-48cc31d160eb?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx7vstrb-unte",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "LEGO Technic Ferrari F80 roars into your hypercar collection in January 2027 - Jay's Brick Blog",
    "suggestedHook": "LEGO Technic Ferrari F80 roars into your hypercar collection in January 2027 - Jay's Brick Blog",
    "summary": "LEGO Technic Ferrari F80 roars into your hypercar collection in January 2027 Jay's Brick Blog",
    "sourceUrl": "https://news.google.com/rss/articles/CBMirAFBVV95cUxPdXYtMXBWWmJpUW5SS2JRY21BNUx6Y0gtVzN5ZHpMY1RxeXV5YVM3ejBDM2YxSFVwU2dhUVFqU2FoTkJEOEY5Ukk5ZVZuRzJPTXJsZ1NXWWd2ZlZzanFOQWd1aHBVakc2NkpYNHZqR0hmN3F0aGNfU1ZmM2dldzRRRUVKQ3I5ZFhyOXQ0Ym5EVmEtVE9sYXZBS0xDWUF2eDdzVW9NRDNIekRJdC1W?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-03T18:21:43.463Z",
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
    "id": "pauta-live-supercarros-mx7vsttk-eh4l",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Peter Klasen’s One-Off 1995 Ferrari F512 M Art Car Sells Today With No Reserve - Motorious",
    "suggestedHook": "Hipercarros: Peter Klasen’s One-Off 1995 Ferrari F512 M Art Car Sells Today With No Reserve",
    "summary": "Peter Klasen’s One-Off 1995 Ferrari F512 M Art Car Sells Today With No Reserve Motorious",
    "sourceUrl": "https://news.google.com/rss/articles/CBMivgFBVV95cUxNaEpZTXRidFhjUV9sdWhXbGItUjkzOEc4bHJZcjRmRVZQcFBkUmVsS0VwNGlrdHEyNVcyZVZFRGc5ZXdVRnAtOWtpeVBzTHhVSjY5a05lclBBZzlaZ2V4SDh3eXcxNjE2ZEZpYmhhUnduOXozZ2pmV0hFbDE5V0stbTlIZWp2N2RHMHZEbkxmMFJlc280NW9VQ2R1enliSXZOY0R5SmZLakY2V3ZGSjdNRkthbWljeV9BRTNjbXFB?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-03T18:21:43.544Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-mx7vsub7-d1bn",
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
    "createdAt": "2026-12-03T18:21:44.179Z",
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
    "id": "pauta-live-arquitetura-mx7vsuqz-a57a",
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
    "createdAt": "2026-12-03T18:21:44.747Z",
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
    "id": "pauta-live-supercarros-mx7vstrx-5tm2",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Audemars Piguet, Ferrari Style and Dunhill Build Watchmaking Classes and Bespoke Appointments Into Their Stores - RETAILBOSS | Substack",
    "suggestedHook": "Audemars Piguet, Ferrari Style and Dunhill Build Watchmaking Classes and Bespoke Appointments Into Their Stores - RETAILBOSS | Substack",
    "summary": "Audemars Piguet, Ferrari Style and Dunhill Build Watchmaking Classes and Bespoke Appointments Into Their Stores RETAILBOSS | Substack",
    "sourceUrl": "https://news.google.com/rss/articles/CBMidkFVX3lxTE1jbnZndUpXSWNwdlpfa2NMM005bHZWN2tQMnhVNGJacnN5bEFHYVhsUmduVHZEVG5aVV9vYXp1LUJ4aWxTQTZsOXFldXpXZ09hZW9QWWxmTWJIY1B4TGx2RG9TblRhWk1ub1NFSExzMUY2UkF2Mnc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-03T18:21:43.485Z",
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
    "id": "pauta-live-arquitetura-mx7vsuq2-pjna",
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
    "createdAt": "2026-12-03T18:21:44.714Z",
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
    "id": "pauta-live-relogios-mx7vstix-svei",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 82,
    "rankingTier": "B",
    "originalTitle": "Just Because: How My Vintage Rolex Daytona Ended Up On 'The Bear'",
    "suggestedHook": "Just Because: How My Vintage Rolex Daytona Ended Up On 'The Bear'",
    "summary": "Movimento de manufatura independente e detalhes de acabamento artesanal examinados sob a ótica de Clara Meirelles.",
    "sourceUrl": "https://www.hodinkee.com/articles/hey-wait-theres-my-watch",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-03T18:21:43.161Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/c652cceb-724a-4372-8bdd-b9b02283f0b9/Hey-Wait-There-s-My-Watch.jpg?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mx7gqzhz-i288",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Miami brothers seek bail, say they’re too poor to flee. Who owns $5 million Bugatti? - Miami Herald",
    "suggestedHook": "Bugatti Residences Miami: A Torre Monumental com Sky-Lifts que Transportam Hipercarros até a Cobertura Privativa",
    "summary": "A maison de Molsheim expande sua engenharia aerodinâmica para a arquitetura residencial de Miami, permitindo que colecionadores estacionem seus bólidos na própria sala.",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxOaFVYRThkY2QzM3d3ZFVhb3A5NDZ6aHpCMzFudnNyZ2JFZURDY3JnLXNiVlBvWnB3TUJYUDdHTlM4YV9fSWx1bUpzdzRsZUhKX2piUExyeHVYVzlrZ3dpbEtELXNOdE5ZMG1OREs5Z0JEOVBSN3l6dGNici1WRHo0amE0ckZaY2VH0gGIAUFVX3lxTE9HdFpqQkw0ejRLY0xqUVVyamhadk9WSUpoV1JjTXJWbFp3UkZNb09zNkN2a0lvSVk3eGU3anR3M19RVkdfV1dXZjhZTlZrRzNyVmJpQU1obXhOUTNZZUpkWGppejVzWXFibXA0V3J5MFplZWFvdnUzOGJwQ2ZXVllvTWQ0NGZJa1A?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-03T11:20:23.351Z",
    "validityHours": 24,
    "specsPreview": {
      "investimento": "Torre de US$ 1 Bilhão",
      "inovacao": "Elevador automotivo privativo para hipercarros",
      "design": "Inspirado nas curvas de Venturi da Bugatti",
      "localizacao": "Sunny Isles Beach, Miami"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1577735138919-91b6848511c8?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mx7gqzj3-gyq8",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Porsche 918 Spyder Values Nearly Double as Modern-Classic Hypercars Hit Record Highs - Hypebeast",
    "suggestedHook": "Hipercarros: Porsche 918 Spyder Values Nearly Double as Modern-Classic Hypercars Hit Record Highs",
    "summary": "Porsche 918 Spyder Values Nearly Double as Modern-Classic Hypercars Hit Record Highs Hypebeast",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiigFBVV95cUxOeFFIbldxOWtVSzFmVzBqS2N1a19sR0tub19rbGJPelctb3lWVzFua3dxY2ZyeDl6UlBZcHZ2cUFXUW4yTHlyQjR2SjJ5QXBmYk9hMzNWVXNleTVMbFhFZ2F1TGVUNmhKOFFhRE5aMDdYT3dOeUdJSi1WbWJPQUMtY1pwSWZqWUtxekE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-03T11:20:23.391Z",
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
    "id": "pauta-live-arquitetura-mx7gqyyc-jb2f",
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
    "createdAt": "2026-12-03T11:20:22.646Z",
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
    "id": "pauta-live-relogios-mx7gqz54-gp40",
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
    "createdAt": "2026-12-03T11:20:22.888Z",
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
