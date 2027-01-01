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
    "id": "pauta-live-destinos-mydbvefj-0cmp",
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
    "createdAt": "2027-01-01T18:30:10.639Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1783408360163-3ad59ed27c25?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-mydbveap-r5p0",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 91,
    "rankingTier": "A",
    "originalTitle": "A Bugatti Divo Seller Wants $13.5 Million and Says Only 5 Were Built Like It - Yahoo Autos",
    "suggestedHook": "Hipercarros: A Bugatti Divo Seller Wants $13.5 Million and Says Only 5 Were Built Like It",
    "summary": "A Bugatti Divo Seller Wants $13.5 Million and Says Only 5 Were Built Like It Yahoo Autos",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiogFBVV95cUxNT0JQNWdKMXZpWHo1ZVIwaUJnRlFjSDRZSmRqYWM1V2tJc3BHTHNUbkZueHpSRHpRMWJma3JFSThFTExzTTdfWXBlRDB6TUV1NzlpUHVock1IblBJVWpLMExMN2ZOWlJJZEQ0N1RHU3h5TDliajFQWVdXdHNrR2pfM1hSTmtFdDh4eTBlVUVIaUFrNWJISFNjQVp4ZTB6WURMRkE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T18:30:10.465Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1731770758454-9d283a702306?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-destinos-mydbvefv-nn2o",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 89,
    "rankingTier": "A",
    "originalTitle": "Billionaires, tech moguls and superyachts gather around St. Barts for New Year’s Eve - dukagjini.com",
    "suggestedHook": "Náutica de Elite: Billionaires, tech moguls and superyachts gather around St. Barts for New Year’s Eve",
    "summary": "Billionaires, tech moguls and superyachts gather around St. Barts for New Year’s Eve dukagjini.com",
    "sourceUrl": "https://news.google.com/rss/articles/CBMilgFBVV95cUxOcWExVk5sRmdFb1N4cDZsMGx0cjgxVG55SnJUcUZ6OHFmRWltOEwyaEJSWmJDTXNyUEhkWTJoNUFkbGFaTTlYUC1oLXgwVGFnRVpVMFc2QzB6aFFLbFFydlRhVUV2MEdQeU9CWmZid2Q4a0hCNTU4WnRzTGdtNWdnRXpHc2FNQloyMnl6NnpRblUzMGE4anc?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T18:30:10.651Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-supercarros-mydbvedc-7lze",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 88,
    "rankingTier": "A",
    "originalTitle": "The Final Ferrari 250 GT SWB California Spyder Is Going Up for Auction - Sports Car Digest",
    "suggestedHook": "Hipercarros: The Final Ferrari 250 GT SWB California Spyder Is Going Up for Auction",
    "summary": "The Final Ferrari 250 GT SWB California Spyder Is Going Up for Auction Sports Car Digest",
    "sourceUrl": "https://news.google.com/rss/articles/CBMioAFBVV95cUxPTVcyYktLamhIRlFjWU9lYWpuVXVtdE5FOXJteXZnM2d4N0JmbWVmMGNpLUNDM3FLakp4Mng0cnpXVnZoUS1aY0pxUC1Qa2RVdGFrSWs4QXlzV25pVGJPZE1kZl9WMGVNZVBOLU9XSURFOU81T3FKM2d1ajZsZGVSVmhnMDN2WGVTeTBqbjB0QVd4WGUtZkdTZ0ttd3JfU085?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T18:30:10.560Z",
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
    "id": "pauta-live-supercarros-mydbvedx-koxv",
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
    "createdAt": "2027-01-01T18:30:10.581Z",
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
    "id": "pauta-live-relogios-mydbve62-5jiz",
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
    "createdAt": "2027-01-01T18:30:10.298Z",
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
    "id": "pauta-live-arquitetura-mydbvemg-wwd1",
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
    "createdAt": "2027-01-01T18:30:10.888Z",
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
    "id": "pauta-live-arquitetura-mydbvemv-2h2v",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Jacqueline Kennedy Onassis Jewels at Christie's: The de Gaulle Gold Minaudière and Emerald Necklace - stupidDOPE",
    "suggestedHook": "Jacqueline Kennedy Onassis Jewels at Christie's: The de Gaulle Gold Minaudière and Emerald Necklace",
    "summary": "Jacqueline Kennedy Onassis Jewels at Christie's: The de Gaulle Gold Minaudière and Emerald Necklace stupidDOPE",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi9AFBVV95cUxNWHRkZk05OEZ6MGxUWkNqbGdLUHk4RDBYU3BNUllpQm44ekZLVTM4ekN1ZWFzdWJ1SW9yZVA4Mi1jX2JrUFdzbjg0eXdNd2U3eGdlUHFSNXlLTGdxRWN1a0ZvNWVfakp6QTBRY2FSMFN6YkdZcEVYeVZoZWF6ZlJxTFEwY1NiVjVyRHZVREJwM3pvQVo0dnJmRGpSRmxqVHY4YWRWbmhFRGJfMWFTRFVYS2xhNm9mYjFsTHRKQmw1ZTZtbGpvb25pZGZoelRLTjhnVzMwb1BVbnJ0enhmRTZYQXUtSUo1U3hsSXN2cmE4RzdXLTlw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T18:30:10.903Z",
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
    "id": "pauta-live-arquitetura-mydbven1-49o0",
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
    "createdAt": "2027-01-01T18:30:10.909Z",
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
    "id": "pauta-live-estilo-mydbvem1-y20s",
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
    "createdAt": "2027-01-01T18:30:10.873Z",
    "validityHours": 24,
    "specsPreview": {
      "atelie": "Savoir-faire artesanal europeu",
      "materia_prima": "Couros e tecidos nobres de curtume tradicional",
      "curadoria": "Clara Meirelles"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-relogios-mydbve6o-bk2o",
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
    "createdAt": "2027-01-01T18:30:10.320Z",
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
  },
  {
    "id": "pauta-live-relogios-mydbve7d-5k73",
    "source": "Monochrome Watches",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 82,
    "rankingTier": "B",
    "originalTitle": "Recap – The Best High-End Horology Timepieces of 2026",
    "suggestedHook": "Alta Relojoaria: Recap – The Best High",
    "summary": "Year after year, high-end horology remains a fascinating playground for technical experimentation and traditional craftsmanship. In 2026, we saw remarkable creations, from a new generation of chiming watches and unconventional regulating systems to elaborate tourbillon interpretations. Some revisit old watchmaking",
    "sourceUrl": "https://monochrome-watches.com/the-best-high-end-horology-timepieces-of-2026/",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2027-01-01T18:30:10.345Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://monochrome-watches.com/app/uploads/2026/03/Ferdinand-Berthoud-Mesure-du-Temps-1787-Chronometre-FB-2TV-Flying-Tourbillon-review-3-600x237.jpg",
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
