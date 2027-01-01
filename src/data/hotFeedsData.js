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
    "id": "pauta-live-destinos-mycsl20e-899y",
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
    "createdAt": "2027-01-01T09:30:15.278Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1562281302-809108fd533c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-mycsl1w5-h98f",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "The bizarre story behind the rare Ferrari motorcycle that everybody has completely forgotten about - supercarblondie.com",
    "suggestedHook": "The bizarre story behind the rare Ferrari motorcycle that everybody has completely forgotten about",
    "summary": "The bizarre story behind the rare Ferrari motorcycle that everybody has completely forgotten about supercarblondie.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMib0FVX3lxTE8wTTFHMjBTWE5XLWdkaEs1UXFwM1NrdlV2dXpsQVVpNnZkVXRlNmdQMjNJbEs2ZnJBOUw1ZjBnMHRVTHgzZUJYc3A5Rk85VFB4bFlRT2kxQVpnZlhFZ1N5dFc5Ty1CM0FXZDA1Q3RpSQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T09:30:15.125Z",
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
    "id": "pauta-live-destinos-mycsl1zr-3xyz",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Billionaires, tech moguls and their superyachts land in St. Barts for New Year’s Eve - Page Six",
    "suggestedHook": "Náutica de Elite: Billionaires, tech moguls and their superyachts land in St. Barts for New Year’s Eve",
    "summary": "Billionaires, tech moguls and their superyachts land in St. Barts for New Year’s Eve Page Six",
    "sourceUrl": "https://news.google.com/rss/articles/CBMimgFBVV95cUxOb2hSYXJhV2h6cDhOd04xVVhJV3BmVXZpLWlUT2RHQzMtQjVwbERxOEdUcVBuSnpQbTRfQzdUdTNlaDFPbTdjNy1CRjB6MlNzckZUa2pVaTlJSW5yMEE5M0Z1OW9EckZTbzIzY01Fdmd0SDFIcTFuQ1MteU4zMmRGWDE3eFhGeUF5SmtlWlF3VmwxS1ZNZ0RabVZB?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T09:30:15.255Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mycsl1us-vyw7",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Oro Chiaro Metallizzato 1977 Ferrari 512 BB Heads to Auction Without Reserve - autoevolution",
    "suggestedHook": "Hipercarros: Oro Chiaro Metallizzato 1977 Ferrari 512 BB Heads to Auction Without Reserve",
    "summary": "Oro Chiaro Metallizzato 1977 Ferrari 512 BB Heads to Auction Without Reserve autoevolution",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxOd3ZqSTRCcmFJRFZfZUtWVDhQZDY3UTNnMGtYZWN5Y2RRUmVka2ZCMWptTFFNSGxObDdILWdMYXo5d21oWVV3QzNmR3hELXNTVUJBaHNubGQxU18tOXl6Ujk0MkdHMWZjSFowYy1KcVFWZEszSWNveVJGM05Gb3RRQUtqQzhNMlFaZXhsR3ZXdlFObTJ3N3FaVXhHbVhDdXRCanRNMjU0MUVOME9DakFkNlhFbHdNQzY2NGVydHlOT0s?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T09:30:15.076Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-supercarros-mycsl1xj-ibr9",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "The world's strangest wills including millionaire dogs and getting buried in a Ferrari - thenational.co.za",
    "suggestedHook": "Hipercarros: The world's strangest wills including millionaire dogs and getting buried in a Ferrari",
    "summary": "The world's strangest wills including millionaire dogs and getting buried in a Ferrari thenational.co.za",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiyAFBVV95cUxQci1hQTQ3RWI5bkVqQk5fSzNCMzR5MUJ0Y2paZmkwYW5NcjljZ21JS2J2ODRBVWZFRVJqcmR6WXloX0lfUWhEVW9kaXF6R29IMDBzd0NSbkMwVTh2aHQwZmQ4NGZDNUJQNjBqTWtfbWRqc2RSWldQNjRlZjh0d01BbVc5V1BHT2M1bE11SW9yRUxjMWs3ZGJYVm90WHduZE4xaDRWNHlfNXFHd09ENWg2MmRZdTBxT3BNVlk5RHNHWU5BaUdIQTl4UA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T09:30:15.175Z",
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
    "id": "pauta-live-relogios-mycsl2a3-58jt",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "Patek Philippe Reference 5074P Emerald Dial Sets Reference Record at Phillips Hong Kong - stupidDOPE",
    "suggestedHook": "Alta Relojoaria: Patek Philippe Reference 5074P Emerald Dial Sets Reference Record at Phillips Hong Kong",
    "summary": "Patek Philippe Reference 5074P Emerald Dial Sets Reference Record at Phillips Hong Kong stupidDOPE",
    "sourceUrl": "https://news.google.com/rss/articles/CBMixgFBVV95cUxPRnpIeUZfc0pDODhId01sY3oyZGZjSlpVdFMzTU1aM0xtb3NYaDVxZGdXS2otR0Y1RUpPLWVmYjBOaENFaTNIcm1lNVdNMXBXQnQyelpZRlp5Q18tNjJveVdRcmw0Rk1UVWwxeW5VN2FMNWZuX1puWkF5RVBLTHdzVXBtcWJPcXJ4MUNublN4dE9iZ3JhdXFKS3BRbmp0dDhnTnQ4aXZtaS1aM3hQZjhpUTJrT1pOOUtkSVZfV09IQW00NG9STmc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T09:30:15.627Z",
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
    "id": "pauta-live-relogios-mycsl1qv-5f3p",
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
    "createdAt": "2027-01-01T09:30:14.935Z",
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
    "id": "pauta-live-relogios-mycsl28r-177k",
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
    "createdAt": "2027-01-01T09:30:15.579Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-arquitetura-mycsl271-oqvn",
    "source": "Google News Architecture & Mansions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Oceanfront Penthouse Closes for $30 Million in Miami Beach’s Priciest Condo Sale of 2026 - Mansion Global",
    "suggestedHook": "Patrimônio & Leilões: Oceanfront Cobertura Closes for $30 Million in Miami Beach’s Priciest Condo Sale of 2026",
    "summary": "Oceanfront Penthouse Closes for $30 Million in Miami Beach’s Priciest Condo Sale of 2026 Mansion Global",
    "sourceUrl": "https://news.google.com/rss/articles/CBMizwFBVV95cUxPUHZ4Nk5PeFpYQ210dlFaZXE2UmxfSWRfSEI2R25PVWNTd1ptRi1YbWxiMkg2NTloZTVGMERYZ0JiRUJMQ1p6NE5kc1JDWC1hYzU1VjBBSzl4am9MeEFwM29hdHJxdy0tOXFKLVNEWXpBVmlWMUlqVk5fTmR5OEJlLTExT0ZRQ0UzMXM2WmpZQWpfZWVQeElzbVRMdmRmaXlWaDhCZm9QemVwZ1g5Q0ZQblpYYTZHVnNCbHZsMlltcWE4eUlhTU93NENYU3lRNXPSAdQBQVVfeXFMUDJYS0FlM29rNmNSa3ZhRDFNU1dpTk0xX0ZFSEFCWGM5T2VSMllsRGVIQkk5Uk9PdkVwVEItMVoyRl9jcExmZ3BLa3R6bjJPMW42R29uRzBjQTQ2czFqMjZmRXFMN3lJR3VfQWY0VUdhRzdtYk9Xb21rdjRYc0ZpSFpTbmlpbzViVUg3d3pRYXpNLUdRTFdtQU1uRUVTY1loZFVha3NmYkwtUTdBWnppRzFQU1lQZE1iei1wZDE5QlIzbjZLV1pHcVNTM3R2bzNueDVCU2k?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T09:30:15.517Z",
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
    "id": "pauta-live-arquitetura-mycsl27l-vtit",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Lots of interest: can you get 2026’s big auction prices right? - The Times",
    "suggestedHook": "Lots of interest: can you get 2026’s big auction prices right?",
    "summary": "Lots of interest: can you get 2026’s big auction prices right? The Times",
    "sourceUrl": "https://news.google.com/rss/articles/CBMipAFBVV95cUxPVmY4YUNUTXRXZFF1clBXdVNUVGZUVUd1b0VKb2hSNTlqbW5DMEgtUnp6bEhuRHIxUGRXTjhyWkZnMjlVOFNoVk4tNUc3U29JeWx5MC1qVW9adS1NZG03RklxcVAtMmVma1ZIaTcya0NpSG43ZUVYVmNuVUhCMExmMExlTlhrY0l4RVd2R2JUV2tUUDBZdlFva05FT3VBLVk0YUt0RA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T09:30:15.537Z",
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
    "id": "pauta-live-arquitetura-mycsl289-p4mv",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Jewel Tone: Christie's Max Fawcett on what makes a diamond priceless and a jewel truly special - The Economic Times",
    "suggestedHook": "Jewel Tone: Christie's Max Fawcett on what makes a diamond priceless and a jewel truly special",
    "summary": "Jewel Tone: Christie's Max Fawcett on what makes a diamond priceless and a jewel truly special The Economic Times",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi9gFBVV95cUxPeFNVcEJ3VzZramIwUWR1Y2FTWWc5REVmY1RrVzBrX1hTNjd2YUVwZjVQY2NSemV6d3BPVWpDMkJQQjBsOHVwUGYzTDFtT0lMX2Ytc2lJUHd4ck45dUpqZFZUOWp2ZEplMGZOR0V5UllFVmxNUXVtc3AyeTVqY0IwVWp4eWp5WFFQNEtSdEJKX2NQc3BEOHhsWEhGbkFXQ3NHQ2I4M3BvOVhKazZsWl92MTJTWUx1TktCZk9tSTF0LV93SUJFcmRFTEZTaHFuY0RsR0JRbTk4cDlzR0hTR1JCQ1Njb1daMDJVTGtCeFVIYk9IN3ZsVkHSAfsBQVVfeXFMTVNScUhrc0NNQW56YUZaQThYVU81ZThZbjFKbkRQMk1nS3hjVi1zdHdrNjhSUjQ4QTF5OThET0czdk9fdThXU1JXYVFNZndtck5jR3ZZdnVqRE1MSFZfNXZLNDlucXhvTXVOVzFfTFAzM3NZczNzRkk3WHVaQnhCZURMNFo4dWlkQWlCOFdMWEtmcklnN2c1cEJ3aUFDVGYyaVFObHlvOEVoQVplV0QzOUMwaEljNFVKVFUxN1pnUXRmYkFFTUhpMTdfZmJBc196eWlFb2FBUGJiYm9RTFd1djd1R29jUVdGUEpLVi0yUDRuV3R6enRPN0dhaFk?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T09:30:15.561Z",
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
    "id": "pauta-live-estilo-mycsl27q-lgen",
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
    "createdAt": "2027-01-01T09:30:15.542Z",
    "validityHours": 24,
    "specsPreview": {
      "atelie": "Savoir-faire artesanal europeu",
      "materia_prima": "Couros e tecidos nobres de curtume tradicional",
      "curadoria": "Clara Meirelles"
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
