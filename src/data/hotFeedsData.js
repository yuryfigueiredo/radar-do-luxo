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
    "id": "pauta-live-destinos-mxiw9lb0-65a4",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Feadship Unveils A New Concept Superyacht Design - Forbes España",
    "suggestedHook": "Náutica de Elite: Feadship Unveils A New Concept Superiate Design - Forbes España",
    "summary": "Feadship Unveils A New Concept Superyacht Design Forbes España",
    "sourceUrl": "https://news.google.com/rss/articles/CBMimgFBVV95cUxQaTFJcGtLRFcxbUVMeVF0RGlJX1JveE0ydmpsZEw5dEg2NTJ4LWh3WTBFcHl5M0xBQ2pRQVlXZzJ6OGhMMGpTNXNiVF85V1VLSkw1V3pkZEZZeC1oblVZckVCcUY0bXBnTjhUMTdOd05BMzQ0RUZ3blVMOEVUUGtUTWlDVHVOYVFheGRiMDJDMmVhNWpjM0I4ZXl3?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T11:20:13.596Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1562281302-809108fd533c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-destinos-mxiw9li4-i1kf",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Billionaires Bring Superyacht Fleet to St. Barts for New Year's, With Rentals Reaching $3 Million a Week - Wisevoter",
    "suggestedHook": "Billionaires Bring Superiate Fleet to St. Barts for New Year's, With Rentals Reaching $3 Million a Week",
    "summary": "Billionaires Bring Superyacht Fleet to St. Barts for New Year's, With Rentals Reaching $3 Million a Week Wisevoter",
    "sourceUrl": "https://news.google.com/rss/articles/CBMikAFBVV95cUxNRnh0MnRiSmZCRkZTZjhXemhaTDlHSGFzWTlPV3ZlUGplY29ndFJhR0ZrTzNyTGl5R01kWW8tMndvNlA1dDhSeWYxTUNqbUQyclJKb1Bub2JiQWpVR21tdU9jblpfYmhYbjN4NXZ1YnlNMm5UWUg3Zzl3NUx5R3J3Y25WWFl1bkp5bGRoY2lVN0o?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T11:20:13.852Z",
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
    "id": "pauta-live-destinos-mxiw9lib-06e2",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Superyacht Asking Prices Fall Across the Market in 2026, Brokers Record $1.28 Billion in Cuts - Wisevoter",
    "suggestedHook": "Superiate Asking Prices Fall Across the Market in 2026, Brokers Record $1.28 Billion in Cuts",
    "summary": "Superyacht Asking Prices Fall Across the Market in 2026, Brokers Record $1.28 Billion in Cuts Wisevoter",
    "sourceUrl": "https://news.google.com/rss/articles/CBMifkFVX3lxTE9qc2pydkR3YTRacUVQcDB2bHBINmhDeG9la09aSGdNYmY2ZV9CbFBxWHlCcEZiRFc5NWRRak5abVRrX0pmOTVNZ2w2ZW1rcWk0ZW53TFJBd3BDSTNaTDd3d0FIS3RMenVsZ0VDQnVMZGtvTEdVT3lVXzAyZ3dGZw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T11:20:13.859Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1614350391736-ed8619d63c06?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-arquitetura-mxiw9llb-m2de",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Prized Baubles: The Rare Jewels Captivating Global Auction Collectors - Outlook Luxe",
    "suggestedHook": "Prized Baubles: The Rare Jewels Captivating Global Auction Collectors",
    "summary": "Prized Baubles: The Rare Jewels Captivating Global Auction Collectors Outlook Luxe",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxPeFktS3VzMXE5Z3d2NEtjX2ZRS3ZOSlcySEN2UU1rX25MN0pRb1NocUdUNmVVMUlYMzQ3d0JMU2wzeWwzcWVReWJteldLVnZuUi1HNmtZZk8tcDE5NmRVcW5BaUFkR1FDZWxONkFHakxXeTRJMklTbzRVNzlfYUU0SFRGd09GdFNZZ1E2RzlkLTRLY2xWRUZWRnRDTm5iWUNVQlVVeWtlU2dyTzJDeVBpMnNfTE1IWXludVh6UXB5M0h2MDJSTkhpX1JMbkExbWwxREHSAdIBQVVfeXFMT3hZLUt1czFxOWd3djRLY19mUUt2TkpXMkhDdlFNa19uTDdKUW9TaHFHVDZlVTFJWDM0N3dCTFNsM3lsM3FlUXlibXpXS1Z2blItRzZrWWZPLXAxOTZkVXFuQWlBZEdRQ2VsTjZBR2pMV3k0STJJU280VTc5X2FFNEhURndPRnRTWWdRNkc5ZC00S2NsVkVGVkZ0Q05uYllDVUJVVXlrZVNnck8yQ3lQaTJzX0xNSFl5bnVYelFweTNIdjAyUk5IaV9STG5BMW1sMURB?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T11:20:13.967Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mxiw9l1m-u8gi",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Inside HashUnBox's 600 Mystery Boxes, From $5 Boxes to a Bugatti Divo Listed at $5.8 Million - TechBullion",
    "suggestedHook": "Inside HashUnBox's 600 Mystery Boxes, From $5 Boxes to a Bugatti Divo Listed at $5.8 Million",
    "summary": "Inside HashUnBox's 600 Mystery Boxes, From $5 Boxes to a Bugatti Divo Listed at $5.8 Million TechBullion",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiswFBVV95cUxQektUeUVlMjNPZENtcnU5Y0tsWnM3dktDQzJCaXFMMHJUeUlyMHlBS2dXSEh5WERKWVMwTXRCTkxvWkt1OGVHYTJxMzZRVU1lWmRJQ0kwT3lMMDJGekhWWGJnOVFWMHZBZFhvT2xuYmhMYkMxYk1kcmg2LU9wNXhJdm9rWHlqTTZkYnBMTnV6YUVIbkhjOFM3NmJ2NzVuNXI4UlN1ZlZ0OHhLUTN5RVV4UHBKMA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T11:20:13.258Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1635488591151-c7a12939669b?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "burned"
  },
  {
    "id": "pauta-live-supercarros-mxiw9l5v-9fg8",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Ferrari Scuderia Spider 16M Sells for $905,000 at RM Sotheby's Abu Dhabi - stupidDOPE",
    "suggestedHook": "Hipercarros: Ferrari Scuderia Spider 16M É Arrematado por $905,000 at RM Sotheby's Abu Dhabi",
    "summary": "Ferrari Scuderia Spider 16M Sells for $905,000 at RM Sotheby's Abu Dhabi stupidDOPE",
    "sourceUrl": "https://news.google.com/rss/articles/CBMingFBVV95cUxOWHkySjNJNk9lYTROQlRlVHJsTEFKRnNNckRvVFFtZkt6cTlQSGlScGtpdGtNOVRGLTV5YndjMjBjOWlzN2ZGMFR4Q2wwRm4tWnJpNVFkdTdoU0pSTzV3SkZpX09ocU9nUkhMMV9SVkdQUmNNSnV3dkppZ3VYeFpBLS1weFJXdFFIdjZ1aThPZ2RaTWJrX2RNMWdaMnpfZw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T11:20:13.411Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1610880709844-b97111a986f7?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mxiw9kzg-emoj",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "De Tomaso $2-Million Hypercar Is Finally Reaching Customers - Motor1.com",
    "suggestedHook": "Hipercarros: De Tomaso $2-Million Hypercar Is Finally Reaching Customers",
    "summary": "De Tomaso $2-Million Hypercar Is Finally Reaching Customers Motor1.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1fQlNSMWIwLURDRUhMM2VmX21SLTBqN3FoMHBmaVZYcnpXS01lazlBNnQyZTRUYVZZWTJyOGw1cHdUUFpYRnFtZXpkMHpPTmVuZHhEWjhIZkdNREJVbHFnSUdia1dMdExnWXlFZWtQM1VlQk0?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T11:20:13.180Z",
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
    "id": "pauta-live-relogios-mxiw9kwg-35xb",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "First Look – Czapek Bids Farewell to Lamé Dials with the Solid Gold Antarctique Mount Erebus “Aurum”",
    "suggestedHook": "First Look – Czapek Bids Farewell to Lamé Dials with the Solid Gold Antarctique Mount Erebus “Aurum”",
    "summary": "Unveiled in May 2020, Czapek’s integrated luxury sports watch, the Antarctique, was the answer to requests from shareholders and brand friends for an elegant sports watch with a distinct Czapek personality. Four years later, and again prompted by friends, Czapek expanded the collection with the Mount Erebus sub-line,",
    "sourceUrl": "https://monochrome-watches.com/first-look-review-czapek-geneve-antarctique-mount-erebus-aurum-lame-dial-specs-price-pics/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T11:20:13.072Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/12/Czapek-Antarctique-Mount-Erebus-Aurum-Featured-600x237.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mxiw9kws-6trc",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 84,
    "rankingTier": "B",
    "originalTitle": "First Look – The Tissot PRX Powermatic 80 Gets a Blue Gradient Dial, but Only in the US",
    "suggestedHook": "Alta Relojoaria: First Look – The Tissot PRX Powermatic 80 Gets a Blue Gradient Dial, but Only in the US",
    "summary": "Keeping track of the Tissot PRX could be a hobby of its own. There are three-hand automatics in 40mm, 38mm, 35mm, titanium and forged-carbon editions, special editions with sports and pop-culture tie-ins, and a chronograph family that keeps growing, because they are all so good. Recent additions include a",
    "sourceUrl": "https://monochrome-watches.com/first-look-tissot-prx-powermatic-80-blue-gradient-us-only-dial-value-proposition-specs-price-review/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T11:20:13.084Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/12/Tissot-PRX-Powermatic-80-Gradient-Blue-Dial-US-Only-Featured-600x237.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mxiw9kud-qbeq",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Hands-On: Chopard's Worldwide Look At Racing, With The Mille Miglia Chronograph LE Series",
    "suggestedHook": "Hands-On: Chopard's Worldwide Look At Racing, With The Mille Miglia Chronograph LE Series",
    "summary": "In the U.S., we got our own limited edition, but we take a look at all six from around the world.",
    "sourceUrl": "https://www.hodinkee.com/articles/chopards-worldwide-look-at-racing-with-the-mille-miglia-chronograph-le-series",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T11:20:12.997Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/42777464-38b3-4278-829f-1cc29d4aed0b/20261029_ChopardUSLimitedEdition_002.jpg?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mxiw9ksx-lr5y",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Inside a $62 Million Palm Desert Mansion With a Shark-Filled Aquarium at the Center",
    "suggestedHook": "Patrimônio & Leilões: Inside a $62 Million Palm Desert Mansão With a Shark",
    "summary": "The two-story pad affords panoramic views of Coachella Valley and the Santa Rosa Mountains.",
    "sourceUrl": "https://robbreport.com/shelter/homes-for-sale/706-summit-cove-palm-desert-ca-1238899224/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T11:20:12.945Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/706_Summit_Cove_CA_2.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mxiw9ljb-zdzi",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Sotheby’s Abu Dhabi sales exceed $58 million as Mohamed Ahmed Ibrahim sets auction record - The National",
    "suggestedHook": "Patrimônio & Leilões: Sotheby’s Abu Dhabi sales exceed $58 million as Mohamed Ahmed Ibrahim sets auction record",
    "summary": "Sotheby’s Abu Dhabi sales exceed $58 million as Mohamed Ahmed Ibrahim sets auction record The National",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi3AFBVV95cUxNU3FuUHR4dk1FNWtsdl9HbnFDUTAwY24tSnJSeThDRlptcl9NZjBmMHA1ZGl6V1EycmcwdzQ2RGxzSWxLN2pGSUhHMWpiSUduSERJQ09XaUw2Q003b0MxUXNEbHJvUm9JbGUtdW1BclFtNFUteS12ZVZueUxaOXdqLUhlZGRfdUNpT01xYjJFZ2RUZDZmc2lEanlOTTZLeTdJU1Q3WG80YTRRMXN5VU5GTHRsWjBrZ2pJRE5BeGY3eTFndVlCVVduZFlqMHFLYUIwS2NacE5ERFFOSkRk?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T11:20:13.895Z",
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
    "id": "pauta-live-estilo-mxiau2ux-n48y",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta-Costura",
    "badgeColor": "border-rose-500/40 text-rose-400 bg-rose-500/10",
    "category": "Alta-Costura",
    "categorySlug": "estilo",
    "authorSlug": "clara-meirelles",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Hermès Himalaya Diamond Birkin 30 Closes Tomorrow at Christie’s New York - stupidDOPE",
    "suggestedHook": "Alta-Costura: Hermès Himalaya Diamond Birkin 30 Closes Tomorrow at Christie’s New York",
    "summary": "Hermès Himalaya Diamond Birkin 30 Closes Tomorrow at Christie’s New York stupidDOPE",
    "sourceUrl": "https://news.google.com/rss/articles/CBMipgFBVV95cUxNRXE1clBjQVJEVHZjS0FKekJ0al9CYkZ3Y2ctdnJxejM2OFI5WkY2d2NoX2FIRExxZldtRllHeEhuZnRWa05SUW1acENkVEEycE5ZaFFoM1V5a2RTeGpPdG1VaVhwSXVrQWZ2QVh1dVBVcXY3UXozRnk4aXU2b3JIYVhucjVyc2VCZkw1SjIyZFBBQlRubk1hSWlIS0FTR0p5elJmS2Fn?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-11T01:20:17.913Z",
    "validityHours": 24,
    "specsPreview": {
      "atelie": "Savoir-faire artesanal europeu",
      "materia_prima": "Couros e tecidos nobres de curtume tradicional",
      "curadoria": "Clara Meirelles"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mxhvtvk7-m1dk",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Auction house unveils 1,098-carat diamond ahead of historic sale - Jeweller Magazine",
    "suggestedHook": "Patrimônio & Leilões: Auction house unveils 1,098-carat diamond ahead of historic sale",
    "summary": "Auction house unveils 1,098-carat diamond ahead of historic sale Jeweller Magazine",
    "sourceUrl": "https://news.google.com/rss/articles/CBMisAFBVV95cUxQaHFNTC1sTzJtcUc2OURtWmZrb3hFVGNSbnE4S1oyamhldW00djJyYzM0NjRWbzM2cjhJbzBBdVl3NktfdC1qYzRQM1Z3bGJITWdIZHl1U1NYdk9uY25jOFFHZHIwVjFJX2tQNjBiWnhqZ2l4RHJHdFBicE5PQkoySnlwbzA4MjFlb3FDMGtycHFBY2lkN2F4NzVhSlhMTms1NjVmRGFlTkxodlBpbWlsUQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-10T18:20:14.215Z",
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
    "id": "pauta-live-relogios-mxhgtwmo-6dse",
    "source": "Robb Report Global",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Takashi Murakami Unveils His Watch Brand Time Objects With the ‘Skull Flowers’ Tourbillon",
    "suggestedHook": "Alta Relojoaria: Takashi Murakami Unveils His Watch Brand Time Objects With the ‘Skull Flowers’ Tourbillon",
    "summary": "Prices for the eye-catching pieces start around $101,000.",
    "sourceUrl": "https://robbreport.com/shelter/art-collectibles/takaski-murakami-time-objects-debut-1238900674/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-10T11:20:21.360Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/TMurakami_TimeObjects_Tourbillion.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mxhgtx7k-8unx",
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
    "createdAt": "2026-12-10T11:20:22.112Z",
    "validityHours": 24,
    "specsPreview": {
      "propulsao": "V16 8.3L Nat. Aspirado + 3 Motores Elétricos",
      "potencia": "1.800 cv combinados (9.000 RPM)",
      "painel": "Instrumentação esqueletizada em titânio e safira",
      "aceleracao": "0-100 km/h em 2,0s (V-Max 445 km/h)"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1766353134008-bb3b8b99ddd2?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mxhgtx8s-9lfo",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "Michael Jordan Now Owns A Hennessey Venom F5 Carbon Hypercar Priced At Over $3 Million - Maxim",
    "suggestedHook": "Hipercarros: Michael Jordan Now Owns A Hennessey Venom F5 Carbon Hypercar Priced At Over $3 Million",
    "summary": "Michael Jordan Now Owns A Hennessey Venom F5 Carbon Hypercar Priced At Over $3 Million Maxim",
    "sourceUrl": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPQ0dvVTZjVTdXSEt2QW0tVmpIVGI1di1qb0tFajVWNUJuQ1RCQk1aTFkwbDlxajI1ZVlPZWpvQXVjdlZkaDl4bXZMejRBN3NKNjI0LXN1Yk00N1kzYVZXYnh1Y25VVHg0Ykdvb3VxRnFfQ2pQODRSdWhWTEM1cHBnYm5CR1otc1Yyd2huSEdRMnExY3RPVDA3OGdoNGpnTWNGcmxRTHpNOVNSUnBMczQzdE1BV1k?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-10T11:20:22.156Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1731770758454-9d283a702306?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mxhgtwzk-gu0x",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "First Look – The Krayon Anyday, A Mechanical Calendar That Puts the Month in View, Now in Rose Gold",
    "suggestedHook": "First Look – The Krayon Anyday, A Mechanical Calendar That Puts the Month in View, Now in Rose Gold",
    "summary": "Most calendar watches answer one question: what is today’s date? The Anyday answers another: what does the rest of the month look like? It comes from Krayon, the Neuchâtel indie founded by watchmaking engineer and designer Rémi Maillat. The brand builds its watches around natural cycles. The Everywhere and Anywhere",
    "sourceUrl": "https://monochrome-watches.com/first-look-krayon-anyday-rose-gold-independent-watchmaking-calendar-in-house-specs-price-review/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-10T11:20:21.824Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/12/Krayon-Anyday-Rose-Gold-Featured-600x237.jpg",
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
