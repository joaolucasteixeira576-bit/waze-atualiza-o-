// Paleta inspirada no fundo do mar: do azul quase-preto das profundezas
// até um azul-turquesa mais claro perto da superfície.
export const colors = {
  deepSea1: '#031B33',
  deepSea2: '#04385E',
  deepSea3: '#0B5E82',
  deepSea4: '#1791B0',
  oceanAccent: '#12B4D4',

  sand: '#F4DFB8',
  coral: '#FF6F4F',
  coralDark: '#E4593B',

  surface: '#FFFFFF',
  surfaceMuted: '#F4F8FA',
  border: '#E1EAEE',
  ink: '#10242E',
  inkMuted: '#5C7480',
  white: '#FFFFFF',

  // Sistema de cores das avaliações (verde = ótimo, vermelho = ruim),
  // no estilo "bolinhas" usado em sites de avaliação de lugares.
  ratingGreat: '#1E8E3E',
  ratingGood: '#6DBE45',
  ratingAverage: '#F2B705',
  ratingPoor: '#F2790A',
  ratingBad: '#E3402A',
};

// Sequência de cores usada nos fundos em degradê (headers, telas de login etc.)
export const gradientOceanDeep = [colors.deepSea1, colors.deepSea2, colors.deepSea3, colors.deepSea4];

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 };
export const radius = { sm: 8, md: 14, lg: 22, pill: 999 };
export const fontSize = { xs: 12, sm: 14, md: 16, lg: 20, xl: 26, xxl: 32 };
