import { colors } from '../theme/colors';

const ESCALA_AGUA = { Cristalina: 5, Boa: 4, Regular: 3, Turva: 2, 'Muito turva': 1 };
const ESCALA_LOTACAO = { Vazia: 5, 'Pouco movimentada': 4, Moderada: 3, Cheia: 2, Lotada: 1 };
const ESCALA_SEGURANCA = { Tranquila: 5, Atenção: 3, Evitar: 1 };

export function scoreParaCor(score) {
  if (score >= 4.5) return colors.ratingGreat;
  if (score >= 3.5) return colors.ratingGood;
  if (score >= 2.5) return colors.ratingAverage;
  if (score >= 1.5) return colors.ratingPoor;
  return colors.ratingBad;
}

export function corDaAgua(valor) {
  return scoreParaCor(ESCALA_AGUA[valor] ?? 3);
}

export function corDaLotacao(valor) {
  return scoreParaCor(ESCALA_LOTACAO[valor] ?? 3);
}

export function corDaSeguranca(valor) {
  return scoreParaCor(ESCALA_SEGURANCA[valor] ?? 3);
}

// Nota média (1 a 5) de uma única avaliação, combinando água + lotação + segurança
export function notaMediaAvaliacao(avaliacao) {
  const a = ESCALA_AGUA[avaliacao.agua] ?? 3;
  const l = ESCALA_LOTACAO[avaliacao.lotacao] ?? 3;
  const s = ESCALA_SEGURANCA[avaliacao.seguranca] ?? 3;
  return (a + l + s) / 3;
}

// Nota média (1 a 5) de uma praia, considerando todas as avaliações recebidas
export function notaMediaPraia(avaliacoes) {
  if (!avaliacoes || avaliacoes.length === 0) return null;
  const soma = avaliacoes.reduce((acc, av) => acc + notaMediaAvaliacao(av), 0);
  return soma / avaliacoes.length;
}
