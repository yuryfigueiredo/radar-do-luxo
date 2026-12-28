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
    "id": "pauta-live-relogios-my7m4068-wn3s",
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
    "createdAt": "2026-12-28T18:30:11.168Z",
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
    "id": "pauta-live-supercarros-my7m3zzj-v7v3",
    "source": "Google News Motors (Ferrari/Bugatti)",
    "sourceCategory": "Supercarros",
    "badgeColor": "border-amber-500/40 text-amber-400 bg-amber-500/10",
    "category": "Supercarros",
    "categorySlug": "supercarros",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 90,
    "rankingTier": "A",
    "originalTitle": "Rare former Michael Schumacher supercar set for €7m auction - PlanetF1",
    "suggestedHook": "Hipercarros: Rare former Michael Schumacher supercar set for €7m auction",
    "summary": "Rare former Michael Schumacher supercar set for €7m auction PlanetF1",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiigFBVV95cUxOZDZTbi1hd2piUGhCTlkyaXFhaTEzU0VUbmtQSm4ySXBvejJteWFWTHJ1VktoQnhwa0NxcUdEdWhhdWhHV01WQmFNOWFRRmVGZzBzMnFSeDNGNjRBbWp2Qmo5VGMyTEpSMFJ4SWpDdFZvdmpWc1pTUEpiUG15VFRGUUIySVRRYlFjcVE?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T18:30:10.927Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1731770758454-9d283a702306?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-my7m3zww-58gu",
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
    "createdAt": "2026-12-28T18:30:10.832Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Hipercarro de Colecionismo",
      "telemetria": "Calibração de pista",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1650444684180-3f72abb15263?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-supercarros-my7m3zuz-943c",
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
    "createdAt": "2026-12-28T18:30:10.763Z",
    "validityHours": 24,
    "specsPreview": {
      "propulsao": "V16 8.3L Nat. Aspirado + 3 Motores Elétricos",
      "potencia": "1.800 cv combinados (9.000 RPM)",
      "painel": "Instrumentação esqueletizada em titânio e safira",
      "aceleracao": "0-100 km/h em 2,0s (V-Max 445 km/h)"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1661311928884-7e36f478109f?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "duplicate"
  },
  {
    "id": "pauta-live-relogios-my7m3zt7-dh17",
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
    "createdAt": "2026-12-28T18:30:10.699Z",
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
    "id": "pauta-live-destinos-my7m4018-83xh",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 85,
    "rankingTier": "B",
    "originalTitle": "Maintaining a Russian billionaire’s yacht cost Italy nearly €50 million – how the country got rid of this burden - Українські Національні Новини (УНН)",
    "suggestedHook": "Maintaining a Russian billionaire’s yacht cost Italy nearly €50 million – how the country got rid of this burden - Українські Національні Новини (УНН)",
    "summary": "Maintaining a Russian billionaire’s yacht cost Italy nearly €50 million – how the country got rid of this burden Українські Національні Новини (УНН)",
    "sourceUrl": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxNWHlUVk4wakF4NjlHQnFoMUVTbkF0bUpfNWlmYUNwX0JjWjBnZmVIMjJTZ3Z3MWxRanpZUFRFRHJ1VGw0cmE2UFRrU1FLaGR6c25YeE1JZHcxanhONjdaRFk3cm9uaTFFS1FjV2o2S1ltZVpwVGNTR3ZydEs2OE1QaXUteHYzbXp3TkNzcld0OWJKVEhzOU9ndXJnM05udHdqRTVKc2VZMTEya2ZIZkduRVd2MW9xRzdUT3liNFVpVlBrVE1lUl9BSDMySlp6cFlL0gHPAUFVX3lxTE5tVnBzanRvS3pIbThCUEhRZ0dBNjQ4X2I0UWtrSHFjQVlGaHBKYVNodERYTDBqZFY3U09hRmd2Y0RBakFqUlozNGhIcVNxQTlJV2J6ZmVUXzgwYWNpVEIwQlIzZWo0QTMxa1NudWROTWxSSEhTNlRQeHgxdm5mbzJIUU44RVgxNW9LOHpiUldXQUZaM0p5S2hzTng3SEhsNkN5eDcxbnNYSm5fc0tibG9LaE9BYkhYTVBhOTRFamFiTVpxemlzMjhDdlJ1aVIzOA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T18:30:10.988Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "published"
  },
  {
    "id": "pauta-live-arquitetura-my7m405y-31cm",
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
    "createdAt": "2026-12-28T18:30:11.158Z",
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
  },
  {
    "id": "pauta-live-destinos-my7m403o-xlbj",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "A Luxury Yacht in Dubai: How to Spend the Season Aboard - Dubai Sotheby’s International Realty",
    "suggestedHook": "A Luxury Yacht in Dubai: How to Spend the Season Aboard - Dubai Sotheby’s International Realty",
    "summary": "A Luxury Yacht in Dubai: How to Spend the Season Aboard Dubai Sotheby’s International Realty",
    "sourceUrl": "https://news.google.com/rss/articles/CBMib0FVX3lxTE4xb1dlNktWT1FjcGhKdkxPU2h4cjg2cmgyX3NQUm15ZlZ0RHJ0OU1YUTdYUmxPNi1hSEJ2TGJCYm9faFZzX1A5U01lcmUtZERucU9oNk1SdFo1bHk5TFhKaUhpaXE2bFdVbjRDTXc3dw?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T18:30:11.076Z",
    "validityHours": 24,
    "specsPreview": {
      "categoria": "Superiate Transoceânico",
      "engenharia": "Casco de aço naval e compósitos",
      "curadoria": "Gabriel Fontes"
    },
    "suggestedImage": "https://images.unsplash.com/photo-1562281302-809108fd533c?auto=format&fit=crop&q=80&w=1400",
    "imageIsFallback": true,
    "status": "available"
  },
  {
    "id": "pauta-live-destinos-my7m404h-v3ju",
    "source": "Google News Superyachts",
    "sourceCategory": "Destinos & Iates",
    "badgeColor": "border-purple-500/40 text-purple-400 bg-purple-500/10",
    "category": "Destinos & Iates",
    "categorySlug": "destinos",
    "authorSlug": "gabriel-fontes",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "Top Ships Announces Sale of Suezmax Tanker M/T Eco Oceano CA Resulting in Cash Proceeds of Approximately $31 Million - StreetInsider",
    "suggestedHook": "Top Ships Announces Sale of Suezmax Tanker M/T Eco Oceano CA Resulting in Cash Proceeds of Approximately $31 Million",
    "summary": "Top Ships Announces Sale of Suezmax Tanker M/T Eco Oceano CA Resulting in Cash Proceeds of Approximately $31 Million StreetInsider",
    "sourceUrl": "https://news.google.com/rss/articles/CBMiiAJBVV95cUxOWTZ3cEFRdnRqSzU4eU91SFVSSFdVLThjOE9fZWhKMUItU0EtVU1wZm1hY182UEJRd3lfY1huWEZCM2FjeHR3VHVqUWtSX1phd29ZTlhPWnlHcURYcW1xbFkyZFk3QzZFNXVtbjRBa2ZkVVJ2TXNldWo1LUZJYVVxYkNRbDJPdHZFVHluSFZzNE9HeWJUMjZFS0tzMDZLaTFPVnRoSHBqYkF3QzdGTFFoYnZBV2ZQVkZoUXpaRXRUaW9pbTVmalRENnpsQXlmc2g3TDladGZqLXVaNFFxdTdXWTR1VVE5QWdKT2JJV1EzV0l5ZDI2RlkwMzZrdnB0YmNFY3FXZ1oxVlA?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T18:30:11.105Z",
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
    "id": "pauta-live-arquitetura-my7m4063-ghp4",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "White Gold Cartier Cheich Holds the Cartier Auction Record - finally offline",
    "suggestedHook": "Patrimônio & Leilões: White Gold Cartier Cheich Holds the Cartier Auction Record",
    "summary": "White Gold Cartier Cheich Holds the Cartier Auction Record finally offline",
    "sourceUrl": "https://news.google.com/rss/articles/CBMikgFBVV95cUxOWWh4Q3hjZ1g0dktVZnZ1d2tCeFJNYm9NU0FFbGdGa3M2dm1Ybzk1OURSaHNuMkhyQk5qYVBia2lkZXpraVZFZ1h5RGRaNFFONE1BeWxUWE5ETnNZOWl5Skh4bllQQ0g1MjR3X1ZOMWFSSWc5akozeFVaeEZ5SGlQcjk1X1h4OTc1MjVpWDk5ams0QQ?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T18:30:11.163Z",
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
    "id": "pauta-live-arquitetura-my7m406e-mwd9",
    "source": "Sotheby's & Christie's Auctions",
    "sourceCategory": "Arquitetura",
    "badgeColor": "border-sky-500/40 text-sky-400 bg-sky-500/10",
    "category": "Arquitetura",
    "categorySlug": "arquitetura",
    "authorSlug": "henrique-vianna",
    "rankingScore": 83,
    "rankingTier": "B",
    "originalTitle": "The William A. Richardson Collection Could Set a New Auction Record for American Whiskey - Galerie Magazine",
    "suggestedHook": "Patrimônio & Leilões: The William A. Richardson Collection Could Set a New Auction Record for American Whiskey",
    "summary": "The William A. Richardson Collection Could Set a New Auction Record for American Whiskey Galerie Magazine",
    "sourceUrl": "https://news.google.com/rss/articles/CBMitwFBVV95cUxNSW9BNGplcTF3ZE1KZFlmLXZ1S05pMV9WS1VCQW9WZWZqc3h5YTBJM3luc0FYU1N3cXZyOWpEZWNYVWZVcWRSbmF3VWpRYmprVkJPbm5WVFRHcWtUaXdnZG5UaFVZYVZ1SFl3SlNqUC1zRGJqNEVTSEVzdkVsdXpUYk9idnlvWHBZdUpnek5pRXV2cVQtZHRzWHhTdU1JZ3pUZS1wa04xcGlqT0E5T1NRU08xRXVOTm8?oc=5",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T18:30:11.174Z",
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
  },
  {
    "id": "pauta-live-relogios-my7m3zrs-rwfk",
    "source": "Hodinkee",
    "sourceCategory": "Alta Relojoaria",
    "badgeColor": "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    "category": "Alta Relojoaria",
    "categorySlug": "relogios",
    "authorSlug": "clara-meirelles",
    "rankingScore": 82,
    "rankingTier": "B",
    "originalTitle": "Year In Review: The #7 Story of '26: Talking Watches With Pusha T – On Rolex, Rap, And The Luxury Of Time",
    "suggestedHook": "Year In Review: The #7 Story of '26: Talking Watches With Pusha T – On Rolex, Rap, And The Luxury Of Time",
    "summary": "The Clipse rapper has spent more than two decades putting watches into his lyrics. Now he sits down to explain the factory-set Rolexes, hard-earned grails, and collecting rules behind the references.",
    "sourceUrl": "https://www.hodinkee.com/articles/the-7-story-of-26-talking-watches-with-pusha-t-on-rolex-rap-and-the-luxury-of-time",
    "publishedTime": "Detectado ao vivo nas últimas 24h",
    "createdAt": "2026-12-28T18:30:10.648Z",
    "validityHours": 24,
    "specsPreview": {
      "calibre": "Mecânico de alta complicação",
      "acabamento": "Tradição artesanal suíça",
      "curadoria": "Mesa de Alta Horologia",
      "estilo": "Peça de Colecionador"
    },
    "suggestedImage": "https://hodinkee.imgix.net/uploads/articles/69e164f1-6d4d-4a25-89f2-f40b903e2d73/TW-Pusha-T.jpg?ixlib=rails-1.1.0&fm=jpg&q=55&auto=format&usm=12&w=2000",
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
