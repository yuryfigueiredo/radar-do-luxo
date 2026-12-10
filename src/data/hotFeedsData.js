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
    "id": "pauta-live-destinos-mxhvtv74-7dpu",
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
    "createdAt": "2026-12-10T18:20:13.744Z",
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
    "id": "pauta-live-destinos-mxhvtvdu-89bq",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "New Year’s Eve in St Barth: after 226 superyachts in 2025, billionaires’ island readies for 31 December 2026 - La Revue des Hôtels",
    "suggestedHook": "New Year’s Eve in St Barth: after 226 superyachts in 2025, billionaires’ island readies for 31 December 2026 - La Revue des Hôtels",
    "summary": "New Year’s Eve in St Barth: after 226 superyachts in 2025, billionaires’ island readies for 31 December 2026 La Revue des Hôtels",
    "sourceUrl": "https://news.google.com/rss/articles/CBMifkFVX3lxTE10Ni1IeHdPel9sRnBmZGFXaXozMFBjOXNSeHZDWWVfSkthS25ldUlTX3lNbjdWdU9tLTltU0J6ZDNLc1h3VnNVZ3BzQ21zS3JrZWt0eV9IVEoxVDNXb1BsekRMMXpCWVR6c1UybElkYnZia0oybE5HLUlUWF9vUQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-10T18:20:13.986Z",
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
    "id": "pauta-live-destinos-mxhvtvfu-ehuy",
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
    "createdAt": "2026-12-10T18:20:14.058Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1783408360163-3ad59ed27c25?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-arquitetura-mxhvtvig-cxpm",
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
    "createdAt": "2026-12-10T18:20:14.152Z",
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
    "id": "pauta-live-supercarros-mxhvtuyd-a3va",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Mansory's one-of-one Bugatti Mistral Vincerò, with green carbon bodywork, an orange cabin and just 400 miles, is for sale in Miami for $15 million, $6 million above a standard Mistral's auction record - Luxurylaunches",
    "suggestedHook": "Bugatti Residences Miami: A Torre Monumental com Sky-Lifts que Transportam Hipercarros até a Cobertura Privativa",
    "summary": "A maison de Molsheim expande sua engenharia aerodinâmica para a arquitetura residencial de Miami, permitindo que colecionadores estacionem seus bólidos na própria sala.",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxQUmQ5dk0xd2hSUFVIcHBJRmpBaTJla19sbUY0M1lkM2RCVkFTMUNQQlNhcE1QNWxielFBVmxIVVBYdTloN3N4b2FrOEFsTTR0UlFSX251N05pbTVIdUNGSHowOUt0M29QTFMyd0ZWTVdhY1k0QzN6N2N3N3BSZWVrRWJMdmNsaHdC?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-10T18:20:13.429Z",
    "validityHours": 24,
    "specsPreview": {
      "investimento": "Torre de US$ 1 Bilhão",
      "inovacao": "Elevador automotivo privativo para hipercarros",
      "design": "Inspirado nas curvas de Venturi da Bugatti",
      "localizacao": "Sunny Isles Beach, Miami"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mxhvtuyi-56u7",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "1970 Ferrari 365 GT 2+2 in Azzurro Hyperion Heads to Auction - Motorious",
    "suggestedHook": "Hipercarros: 1970 Ferrari 365 GT 2+2 in Azzurro Hyperion Heads to Auction",
    "summary": "1970 Ferrari 365 GT 2+2 in Azzurro Hyperion Heads to Auction Motorious",
    "sourceUrl": "https://news.google.com/rss/articles/CBMirgFBVV95cUxPLWZ0TGtqX3NIQU1lQjM2ZXdtejF5Qjl0bVh0XzR1dS01cXNXOHZQZmZNZGhkUjgyczRIV3lkbWpjaEtZaHFzTlpfWmNlWFJzWnRPT3ptNHd5ZGRpVno4TVRjTXNieHUzSU0xUlhlWlBYdGtvTTVNbVVVUGprbnJRQ0lVMUYwdVFkdVJEaTlLMzhTQ1JqRlZRQmFfRDhnc240U3M5UTUyVU02Zi1zbEE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-10T18:20:13.434Z",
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
    "id": "pauta-live-relogios-mxhvtuv8-ri21",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Inside The Manufacture: La Pierrette – Where The Jewels In Watch Movements Are Made",
    "suggestedHook": "Inside The Manufacture: La Pierrette – Where The Jewels In Watch Movements Are Made",
    "summary": "Inside the Le Brassus manufacture, where 60 million jewels are made each year for Rolex, Patek Philippe, and more.",
    "sourceUrl": "https://www.hodinkee.com/articles/la-pierrette-makes-the-jewels-in-the-crown-and-just-about-every-other-swiss-brand",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-10T18:20:13.316Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/ace7e878-63cf-4d8a-a2af-0e54aeee59b6/LPHero2.jpg?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-estilo-mxhvtvk1-nmzp",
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
    "createdAt": "2026-12-10T18:20:14.209Z",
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
    "id": "pauta-live-supercarros-mxhvtuz3-noi8",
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
    "createdAt": "2026-12-10T18:20:13.455Z",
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
    "id": "pauta-live-arquitetura-mxhvtv7m-sei2",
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
    "createdAt": "2026-12-10T18:20:13.762Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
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
    "id": "pauta-live-relogios-mxhvtuvs-klie",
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
    "createdAt": "2026-12-10T18:20:13.336Z",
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
    "id": "pauta-live-relogios-mxhvtuw8-51p2",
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
    "createdAt": "2026-12-10T18:20:13.352Z",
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
  },
  {
    "id": "pauta-live-arquitetura-mxgve5t0-nfnm",
    "source": "Robb Report Global",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Kanye West’s Minimalist Calabasas Condo Lists for $2.8 Million",
    "suggestedHook": "Patrimônio & Leilões: Kanye West’s Minimalist Calabasas Condo Vai a Mercado por $2.8 Million",
    "summary": "Overhauled by Belgian architect Vincent Van Duysen, the monastic flat originally served as a workspace for Kim Kardashian.",
    "sourceUrl": "https://robbreport.com/shelter/celebrity-homes/kanye-west-condo-calabasas-1238898137/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-10T01:20:14.820Z",
    "validityHours": 24,
    "specsPreview": {
      "mercado": "Grandes Leilões Internacionais",
      "custodia": "Refúgio de Liquidez Soberana",
      "perfil": "Family Offices & Colecionadores",
      "curadoria": "Henrique Vianna"
    },
    "suggestedImage": "https://robbreport.com/wp-content/uploads/2026/12/KayneWestCondo_CB_FI.jpg",
    "imageIsFallback": false,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mxgge5o1-z1d6",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Cauley Ferrari of Detroit Delivers Its 2nd Ferrari F80 Hypercar - duPont REGISTRY News",
    "suggestedHook": "Hipercarros: Cauley Ferrari of Detroit Delivers Its 2nd Ferrari F80 Hypercar",
    "summary": "Cauley Ferrari of Detroit Delivers Its 2nd Ferrari F80 Hypercar duPont REGISTRY News",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiswFBVV95cUxNMGowa0FKbFhfZkRmb25RSXBsMGExYXFld2dNMWFpNXhtSElrdVF0UzMxcF9mbmlZVHJKRHdjR1kxWGVfek9jTm0tcEpWV3BaWllkZEdmcnVfUWNrNVVkLWNVckpYWkJCNmphdHg1TWJmX0dqVEtfMHVjS0YySmhhOXBocC12OElZM0t0b1dCQWI5UTU5bF85azdreUdtVFBiN3hFZ19UV1JiYS1mbGMzWG81Yw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-09T18:20:20.401Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1731770758454-9d283a702306?auto=format&fit=crop&q=80&w=1400",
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
