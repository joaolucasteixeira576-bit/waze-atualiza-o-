let contador = 0;
function novoId() {
  contador += 1;
  return `praia-${contador}`;
}

/**
 * Helper para cadastrar uma praia no catálogo oficial do app.
 * Copie o modelo abaixo pra ir adicionando as demais praias da sua lista completa.
 *
 * criarPraia({
 *   nome: 'Nome da praia',
 *   cidade: 'Cidade',
 *   regiao: 'Grande Vitória' | 'Litoral Norte' | 'Litoral Sul',
 *   imagem: 'https://...',              // link de uma foto (mesmo esquema que já usávamos)
 *   latitude: -20.2762,                 // coordenadas reais (usadas no mapa interativo)
 *   longitude: -40.2833,
 *   tags: ['🏄 Surf', '🌊 Ondas constantes'],  // cole as tags exatamente como na sua lista
 * })
 *
 * Dica: pra achar as coordenadas de uma praia, procure o nome dela no Google Maps,
 * clique com o botão direito no ponto exato e copie a latitude/longitude que aparece.
 */
function criarPraia({ nome, cidade, regiao, imagem, latitude, longitude, tags }) {
  return { id: novoId(), nome, cidade, regiao, imagem, latitude, longitude, tags, oficial: true };
}

// Coordenadas abaixo são aproximadas (posição central de cada praia) — se quiser
// mais precisão, é só ajustar latitude/longitude com o Google Maps como descrito acima.
export const PRAIAS = [
  criarPraia({
    nome: 'Praia de Manguinhos',
    cidade: 'Serra',
    regiao: 'Grande Vitória',
    imagem: 'https://picsum.photos/seed/manguinhossocial/900/600',
    latitude: -20.1244,
    longitude: -40.2306,
    tags: [
      '⭐ Gastronomia',
      '🍤 Restaurantes à beira-mar',
      '🛶 Caiaque',
      '🏄 Stand Up Paddle',
      '🎣 Pesca de costão',
      '📷 Fotografia',
      '👨‍👩‍👧 Passeio em família',
      '🌅 Pôr do sol bonito',
      '🚶 Caminhada',
    ],
  }),
  criarPraia({
    nome: 'Praia de Camburi',
    cidade: 'Vitória',
    regiao: 'Grande Vitória',
    imagem: 'https://picsum.photos/seed/camburisocial/900/600',
    latitude: -20.2762,
    longitude: -40.2833,
    tags: [
      '🚴 Ciclovia',
      '🏃 Corrida',
      '🏐 Esportes',
      '🍽️ Quiosques',
      '🌇 Vida noturna',
      '👨‍👩‍👧 Passeio em família',
      '🛹 Skate',
      '🛼 Patins',
    ],
  }),
  criarPraia({
    nome: 'Praia da Curva da Jurema',
    cidade: 'Vitória',
    regiao: 'Grande Vitória',
    imagem: 'https://picsum.photos/seed/juremasocial/900/600',
    latitude: -20.2925,
    longitude: -40.2860,
    tags: ['🌊 Mar calmo', '👶 Crianças', '🚤 Passeios de lancha', '🌅 Pôr do sol', '🍹 Bares', '📷 Fotografia'],
  }),
  criarPraia({
    nome: 'Praia da Ilha do Boi',
    cidade: 'Vitória',
    regiao: 'Grande Vitória',
    imagem: 'https://picsum.photos/seed/ilhaboisocial/900/600',
    latitude: -20.3210,
    longitude: -40.2920,
    tags: ['🤿 Mergulho livre', '🐠 Água cristalina', '👨‍👩‍👧 Família', '📸 Fotografia', '🏊 Banho', '🌊 Mar muito calmo'],
  }),
  criarPraia({
    nome: 'Praia da Costa',
    cidade: 'Vila Velha',
    regiao: 'Grande Vitória',
    imagem: 'https://picsum.photos/seed/costasocial/900/600',
    latitude: -20.3400,
    longitude: -40.2900,
    tags: ['🏖️ Turismo', '🍽️ Restaurantes', '🏃 Caminhada', '🚴 Ciclovia', '🏄 Bodyboard', '🌅 Pôr do sol'],
  }),
  criarPraia({
    nome: 'Praia de Barra do Jucu',
    cidade: 'Vila Velha',
    regiao: 'Grande Vitória',
    imagem: 'https://picsum.photos/seed/barrasocial/900/600',
    latitude: -20.4310,
    longitude: -40.2870,
    tags: ['🏄 Surf', '🪂 Kitesurf', '🌬️ Windsurf', '🎣 Pesca', '🌅 Paisagem natural'],
  }),
  criarPraia({
    nome: 'Praia de Itaúnas',
    cidade: 'Conceição da Barra',
    regiao: 'Litoral Norte',
    imagem: 'https://picsum.photos/seed/itaunassocial/900/600',
    latitude: -18.4142,
    longitude: -39.7194,
    tags: [
      '🏄 Surf',
      '🏕️ Camping',
      '🥾 Trilhas',
      '🏜️ Dunas',
      '🎶 Forró',
      '🌅 Ecoturismo',
      '🐢 Projeto Tamar',
      '📸 Fotografia',
    ],
  }),
  criarPraia({
    nome: 'Praia de Regência',
    cidade: 'Linhares',
    regiao: 'Litoral Norte',
    imagem: 'https://picsum.photos/seed/regenciasocial/900/600',
    latitude: -19.6167,
    longitude: -39.8167,
    tags: ['🌊 Surf', '🪁 Kitesurf', '🎣 Pesca oceânica', '🐢 Observação de tartarugas', '🌿 Ecoturismo'],
  }),
  criarPraia({
    nome: 'Praia de Guriri',
    cidade: 'São Mateus',
    regiao: 'Litoral Norte',
    imagem: 'https://picsum.photos/seed/guririsocial/900/600',
    latitude: -18.7167,
    longitude: -39.7500,
    tags: ['🏖️ Turismo', '🌇 Vida noturna', '🍹 Quiosques', '🏄 Surf', '🪁 Kitesurf', '🎣 Pesca', '🏐 Esportes'],
  }),
  criarPraia({
    nome: 'Praia do Morro',
    cidade: 'Guarapari',
    regiao: 'Litoral Sul',
    imagem: 'https://picsum.photos/seed/praiadomorrosocial/900/600',
    latitude: -20.6350,
    longitude: -40.4900,
    tags: ['🏖️ Turismo', '🍽️ Restaurantes', '🏐 Esportes', '🚴 Ciclovia', '🌇 Vida noturna', '👨‍👩‍👧 Família'],
  }),
  criarPraia({
    nome: 'Praia de Meaípe',
    cidade: 'Guarapari',
    regiao: 'Litoral Sul',
    imagem: 'https://picsum.photos/seed/meaipesocial/900/600',
    latitude: -20.7280,
    longitude: -40.5330,
    tags: ['🍤 Gastronomia', '🦞 Frutos do mar', '🌅 Pôr do sol', '🎣 Pesca', '🚤 Passeios de barco'],
  }),
  criarPraia({
    nome: 'Praia de Ubu',
    cidade: 'Anchieta',
    regiao: 'Litoral Sul',
    imagem: 'https://picsum.photos/seed/ubusocial/900/600',
    latitude: -20.7830,
    longitude: -40.6250,
    tags: ['👨‍👩‍👧 Família', '🍽️ Gastronomia', '🚣 Passeios', '🎣 Pesca'],
  }),

  // 👇 ADICIONE NOVAS PRAIAS AQUI — copie o modelo do comentário no topo do arquivo
  // e cole mais uma chamada de criarPraia({...}) pra cada praia da sua lista completa.
];

export function getPraiaPorId(id) {
  return PRAIAS.find((p) => p.id === id);
}

export function getRegioes() {
  return [...new Set(PRAIAS.map((p) => p.regiao))];
}
