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
    "id": "pauta-live-destinos-mye80skf-n06d",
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
    "createdAt": "2027-01-02T09:30:09.951Z",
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
    "id": "pauta-live-destinos-mye80snr-e6cj",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "St Barts Billionaires New Year’s Eve: 167 Superyachts, $500B Fortunes - www.mcgoo.com.au",
    "suggestedHook": "St Barts Billionaires New Year’s Eve: 167 Superyachts, $500B Fortunes",
    "summary": "St Barts Billionaires New Year’s Eve: 167 Superyachts, $500B Fortunes www.mcgoo.com.au",
    "sourceUrl": "https://news.google.com/rss/articles/CBMilgFBVV95cUxPQXEybXVfem9lcUpwVTdQbUJkTUNFOHhXSG9LZm1KV0tUX2w4UnNqMTJ4OEw2RnI3WFFOQ19QekllOXRYT0VaSnhsMXFxbmFkd21Kbll1TmhmWXY5VW9ETTZKeXp5ZGFONDZOakNJSDRDRl9zM3BRWkVhVUNvbC1KTFpNa2lNY3ZxVVBXanlhZmtuWkxKQUE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-02T09:30:10.071Z",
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
    "id": "pauta-live-destinos-mye80spe-vxyq",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 87,
    "rankingTier": "B",
    "originalTitle": "The Moment A Superyacht Slipped Off Its Blocks One Second It Was Sitting On The Blocks The Next Millions Of Dollars Hit The Water The Worker S #TrueCrimeStories #FirstPaycheckMemory - NewsBreak: Local News & Alerts",
    "suggestedHook": "The Moment A Superiate Slipped Off Its Blocks One Second It Was Sitting On The Blocks The Next Millions Of Dollars Hit The Water The Worker S #TrueCrimeStories #FirstPaycheckMemory - NewsBreak: Local News & Alerts",
    "summary": "The Moment A Superyacht Slipped Off Its Blocks One Second It Was Sitting On The Blocks The Next Millions Of Dollars Hit The Water The Worker S #TrueCrimeStories #FirstPaycheckMemory NewsBreak: Local News & Alerts",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi4wJBVV95cUxQYkNNUkYtdFcwZlRJN0FGY0xJQW13UTcwWlBCbm9TNmFKaEt6d0wwbTE0SGtNRGVSUHAzWVVNUThVYWRxemZWaW5FNmQ1V2ZHNlJ2cU9Ia2FMY216TDAwSFpQdm9ZREdhQWtpNzUzeTVoNHRwTEtIYVBZS1JsT1JHQ0JfZzJDYnl1cnN1dU9FSjNIRDRwOWI2U3l2dXpMOHZSUS13d28yNjU3YzFxLW5NNWF6azVCR0NzR1U2WGh5YUtiT19YQnYxNHE1MG5aSVgwSVR0MV9SMWMzeHJWOFNVQXNJSWJpWnJkemhkdlljSzJRc0N1d1hOUjZFZk1kRnFZcHRiVGd1amlYSlZjbENyX2RyY0thUm01MkRleTB2WXpVQTAyTm85WlVmQ2l2dmN0c292d2RLNnJyNHhwWXRVbGllcjNBRW9UZXhmZGhoY1haM3VMOUlBeWdPVV9QVGJQY3RV?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-02T09:30:10.130Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1621277224630-81d9af65e40c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mye80sfq-5rgx",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "This One-Off Bugatti W16 Mistral Remembers A 1920s Icon - CarScoops",
    "suggestedHook": "Hipercarros: This One-Off Bugatti W16 Mistral Remembers A 1920s Icon",
    "summary": "This One-Off Bugatti W16 Mistral Remembers A 1920s Icon CarScoops",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBzOW1KRjAzSTFmSXpLU1NMd0ZXcFRNWk52WXZJUXBQRDhSX1pmOXRGUC1rVFdCa3gtWE1MMVJfcGkxejZ2bHFFWXhFUmVBSXVCbnpydUI3R2hGNzRSeGZqbXUzWUlZbTFD?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-02T09:30:09.782Z",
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
    "id": "pauta-live-supercarros-mye80sik-n6na",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "Ferrari Already Working On The V12 Engine Of The Future, And This Technology Will Keep It Alive - CarBuzz",
    "suggestedHook": "Ferrari Already Working On The V12 Engine Of The Future, And This Technology Will Keep It Alive",
    "summary": "Ferrari Already Working On The V12 Engine Of The Future, And This Technology Will Keep It Alive CarBuzz",
    "sourceUrl": "https://news.google.com/rss/articles/CBMihgFBVV95cUxNcmlENlZaMDdhOGtXMzBEU3NxVm1ZM2Nxa3VsOHFyTjljZ3BPTUctLUR0T01BbVBCR3R6eWEyUGUxanB3dHZLd1RWMWFfYzdIcEwtLVpsRk9paUx0WXBNN1FvRFVLUGRNRGZWRUU1cDd3cjI5cnpuSUhlOG9GWjlNdUs4NHA4UQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-02T09:30:09.884Z",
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
    "id": "pauta-live-arquitetura-mye80st8-tbx0",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 86,
    "rankingTier": "B",
    "originalTitle": "BT Weekender: Christie’s bets on India’s next generation of collectors - Business Today",
    "suggestedHook": "BT Weekender: Christie’s bets on India’s next generation of collectors",
    "summary": "BT Weekender: Christie’s bets on India’s next generation of collectors Business Today",
    "sourceUrl": "https://news.google.com/rss/articles/CBMixAFBVV95cUxPM0tnempIbl8xMmNsZTZIRGI1MHVqbmFJekNTT0hBZmRvMTZwNDUtWHJlR0xrd3VvbnZ3cUxoVlVmM0RZd1g2VjNuTVhOV0RyZjFxN3JDdjBlcDFFMFpQYkVZZHhXTFpqRkt1em9LRUNMWkI1SGc4UVNZNjZ3QUpjaDRleFY4VXdQMjkzZjJKRVNiYVFHNEZTd0lGZWp4ZDdqWXBqYWZ0Um5lY2lsMnhQemk5VU9HYlZFdVhsUWNHLWNtZmpE0gHKAUFVX3lxTFBaQ1NrUG5veFZBeDQyMjFWeFdhN3hzWDR2aTM4aXZJVmlMeFppemN2LUxMdHZRMlg0LTZPTExLcUJzT3V5Q3FWU2xUejVKMTk2Zll1eU9mZFFCaWsybGk5NWgtN0NUVEU0X194XzRQZUVoTjRUVkpiaW9icUpBcUota2tRa214UThQYjJSSWJMeDBaQUw0bk13TUZBN1c2TUU0S1VUQzZ4UzlPSUd0N3JNUzByOTNjaVVqRWVMU2EtazgwS1Y4OWtvcnc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-02T09:30:10.268Z",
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
    "id": "pauta-live-supercarros-mye80sf3-jqzb",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Gordon Ramsay Handed $600K Ferrari Keys to Car Spotter in London, the Man Has a Ferrari of His Own - autoevolution",
    "suggestedHook": "Gordon Ramsay Handed $600K Ferrari Keys to Car Spotter in London, the Man Has a Ferrari of His Own",
    "summary": "Gordon Ramsay Handed $600K Ferrari Keys to Car Spotter in London, the Man Has a Ferrari of His Own autoevolution",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi2wFBVV95cUxPWjJEeEZ5Sy1QNU5ydnRTeWRsaEl1RkJWNngtZmRHNDF6aUFXZDB2YVhaX3Blb0FhdUM4bmcteElnaHpfQmx6a1V3UHFPT3d0YnZCUmFyZ0NvX3l5RjVteDB2X1ZOY1ZXRWpCTjJCYU5WcHV2Y0tmSWlkelFzYXhSbVdQTXhzUkhpc2VZS2c4RWhuRnRzNlBnUlhUcXZaTi1sYmh2akllbEh0Nk5fS3VrSDQ4b2VuNkhrQ1c1WmJ1Y1AyV293Ykp5eUdpNzZuLVVlZS1pZTZGTkpIYkk?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-02T09:30:09.760Z",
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
    "id": "pauta-live-relogios-mye80sau-2doo",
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
    "createdAt": "2027-01-02T09:30:09.606Z",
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
    "id": "pauta-live-relogios-mye80ss2-xb50",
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
    "createdAt": "2027-01-02T09:30:10.226Z",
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
    "id": "pauta-live-arquitetura-mye80spy-4yk1",
    "source": "Google News Architecture & Mansions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Nicolas Berggruen Pays $30 Million for a Faena House Penthouse in Miami Beach - Resident Magazine",
    "suggestedHook": "Patrimônio & Leilões: Nicolas Berggruen Pays $30 Million for a Faena House Cobertura in Miami Beach",
    "summary": "Nicolas Berggruen Pays $30 Million for a Faena House Penthouse in Miami Beach Resident Magazine",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxQQ1JHeVlLNko2dFBvUXZYS3JhdUdwOVpxcHphVWpZXzRvZTFwZ293aWVjNVcxMGFuS0xuUEUtZmJ4cVRQZVhXWk0xbWFWdFM5cXM4dWctWWt2YWVBejZBNnBxaW5zek9KWVpVeS1Rak55NUhNNFVUTGlGNk9lSm1FQnpFTGRNRzNkVHFOemFXTERHQTVYTXU4cjlNdGlSNlcwcVJheTNMLWZmOHJPeU5zbUR0TlR6TFhZVmwxa1ljcEJGZw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-02T09:30:10.150Z",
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
    "id": "pauta-live-arquitetura-mye80sqb-8g1w",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Biggest Jewelry Auction Results of the Year: Top 10 Lots Sold at Christie’s and Sotheby’s - Haute Living",
    "suggestedHook": "Biggest Jewelry Auction Results of the Year: Top 10 Lots Sold at Christie’s and Sotheby’s",
    "summary": "Biggest Jewelry Auction Results of the Year: Top 10 Lots Sold at Christie’s and Sotheby’s Haute Living",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiggFBVV95cUxQSkQ2dXB3cnJWbkNGbHRQUWNNODQybkU3bExuSkJib2lzeUp1ZHU4RFppS3ZMZzNPSmo4dXZWNV96WnhuZUZMX3dOX2VMWmFoR0VtRDY0UWc0cHVlZ2t5TXZxTm9lcmdsUUdBdWJBSkM3WWUxNUs3c0VNaE5XYWxsUzVR?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-02T09:30:10.163Z",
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
    "id": "pauta-live-estilo-mye80srr-6mqb",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta-Costura",
    "badgeColor": "border-rose-500/40 text-rose-400 bg-rose-500/10",
    "category": "Alta-Costura",
    "categorySlug": "estilo",
    "authorSlug": "clara-meirelles",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Princess Diana Revenge Dress Sets Fashion Auction Record at Sothebys - stupidDOPE",
    "suggestedHook": "Alta-Costura: Princess Diana Revenge Dress Sets Fashion Auction Record at Sothebys",
    "summary": "Princess Diana Revenge Dress Sets Fashion Auction Record at Sothebys stupidDOPE",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi1wFBVV95cUxNLW9pMTB4NmpBUkZuNWFBaldLeV82UGM0SjZfemxLVFVKUGtfQ05Ra083OVJabHlFSjRqQ0o5MnJ4UFgxakxOajd1THlOREVwZFFFR1l3TkxPb2RBUkJLWEJTVVpGNGdoYUdhUXNNVXR5Tm1EY3l4V2p0d1hZdjJXNEROalR1WGxEM3ZwVE56eVVfbjIzWFY0RHc2THdBVjNkajV2WEJtLXIyWVpnQmxwbjRZcFNBeHpXMGtBdEpsZFN1Tm9feWFZVDJQb05USlgxdWlDZXc4NA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-02T09:30:10.215Z",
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
    "id": "pauta-live-relogios-mye80sbn-so5g",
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
    "createdAt": "2027-01-02T09:30:09.635Z",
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
