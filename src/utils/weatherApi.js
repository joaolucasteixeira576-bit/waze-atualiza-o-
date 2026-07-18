// Busca clima real via Open-Meteo (gratuita, sem necessidade de chave de API).
// Precisa só de latitude/longitude — que já salvamos em cada praia (do mapa).

import { colors } from '../theme/colors';

// Tabela de códigos de clima (padrão WMO) usada pela Open-Meteo, traduzida
// pra emoji + texto em português + uma cor de destaque.
const CODIGOS_CLIMA = {
  0: { emoji: '☀️', texto: 'Céu limpo', cor: colors.ratingGreat },
  1: { emoji: '🌤️', texto: 'Poucas nuvens', cor: colors.ratingGreat },
  2: { emoji: '⛅', texto: 'Parcialmente nublado', cor: colors.ratingGood },
  3: { emoji: '☁️', texto: 'Nublado', cor: colors.ratingAverage },
  45: { emoji: '🌫️', texto: 'Neblina', cor: colors.ratingAverage },
  48: { emoji: '🌫️', texto: 'Neblina', cor: colors.ratingAverage },
  51: { emoji: '🌦️', texto: 'Garoa fraca', cor: colors.ratingAverage },
  53: { emoji: '🌦️', texto: 'Garoa', cor: colors.ratingAverage },
  55: { emoji: '🌦️', texto: 'Garoa forte', cor: colors.ratingPoor },
  61: { emoji: '🌧️', texto: 'Chuva fraca', cor: colors.ratingPoor },
  63: { emoji: '🌧️', texto: 'Chuva', cor: colors.ratingPoor },
  65: { emoji: '🌧️', texto: 'Chuva forte', cor: colors.ratingBad },
  80: { emoji: '🌦️', texto: 'Pancadas de chuva', cor: colors.ratingPoor },
  81: { emoji: '🌧️', texto: 'Pancadas de chuva', cor: colors.ratingPoor },
  82: { emoji: '⛈️', texto: 'Pancadas fortes', cor: colors.ratingBad },
  95: { emoji: '⛈️', texto: 'Tempestade', cor: colors.ratingBad },
  96: { emoji: '⛈️', texto: 'Tempestade com granizo', cor: colors.ratingBad },
  99: { emoji: '⛈️', texto: 'Tempestade forte', cor: colors.ratingBad },
};

const CLIMA_PADRAO = { emoji: '🌊', texto: 'Sem dados', cor: colors.inkMuted };

export function interpretarCodigoClima(codigo) {
  return CODIGOS_CLIMA[codigo] || CLIMA_PADRAO;
}

// Nomes curtos dos dias da semana, pra mostrar na previsão (hoje / amanhã / etc.)
function nomeDoDia(dataIso, indice) {
  if (indice === 0) return 'Hoje';
  if (indice === 1) return 'Amanhã';
  const dias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const data = new Date(dataIso + 'T12:00:00');
  return dias[data.getDay()];
}

/**
 * Busca o clima atual + previsão dos próximos dias, e (em paralelo, de forma
 * independente) uma temperatura aproximada da água via API de clima marinho.
 * Se a água não tiver dado disponível pra aquele ponto exato, retorna null
 * nesse campo — nunca quebra a busca do clima do ar por causa disso.
 */
export async function buscarPrevisaoTempo(latitude, longitude) {
  const urlClima =
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
    `&current=temperature_2m,weather_code` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
    `&timezone=auto&forecast_days=4`;

  const urlAgua = `https://marine-api.open-meteo.com/v1/marine?latitude=${latitude}&longitude=${longitude}&current=sea_surface_temperature&timezone=auto`;

  const [respostaClima, respostaAgua] = await Promise.allSettled([
    fetch(urlClima).then((r) => (r.ok ? r.json() : Promise.reject(new Error('Falha ao buscar clima')))),
    fetch(urlAgua).then((r) => (r.ok ? r.json() : Promise.reject(new Error('Falha ao buscar água')))),
  ]);

  if (respostaClima.status !== 'fulfilled') {
    throw new Error('Não foi possível carregar o clima agora.');
  }

  const dados = respostaClima.value;

  const atual = {
    temperatura: Math.round(dados.current.temperature_2m),
    ...interpretarCodigoClima(dados.current.weather_code),
  };

  const proximosDias = dados.daily.time.slice(0, 4).map((dataIso, i) => ({
    dia: nomeDoDia(dataIso, i),
    tempMax: Math.round(dados.daily.temperature_2m_max[i]),
    tempMin: Math.round(dados.daily.temperature_2m_min[i]),
    ...interpretarCodigoClima(dados.daily.weather_code[i]),
  }));

  let temperaturaAgua = null;
  if (respostaAgua.status === 'fulfilled') {
    const valor = respostaAgua.value?.current?.sea_surface_temperature;
    if (typeof valor === 'number' && !Number.isNaN(valor)) {
      temperaturaAgua = Math.round(valor);
    }
  }

  return { atual, proximosDias, temperaturaAgua };
}
