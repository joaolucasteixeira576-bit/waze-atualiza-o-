import React, { createContext, useCallback, useContext, useState } from 'react';
import { buscarPrevisaoTempo } from '../utils/weatherApi';

const WeatherContext = createContext(null);

// Não busca de novo se já tiver um dado com menos de 30 minutos — evita
// chamadas repetidas toda vez que a Home ou o detalhe da praia renderiza.
const VALIDADE_CACHE_MS = 30 * 60 * 1000;

export function WeatherProvider({ children }) {
  // { [praiaId]: { dados, buscadoEm, carregando, erro } }
  const [cache, setCache] = useState({});

  const buscarClima = useCallback(
    async (praiaId, latitude, longitude) => {
      if (latitude == null || longitude == null) return;

      setCache((prev) => {
        const atual = prev[praiaId];
        const agora = Date.now();
        const temDadoFresco = atual?.dados && agora - atual.buscadoEm < VALIDADE_CACHE_MS;
        if (temDadoFresco || atual?.carregando) return prev; // nada a fazer
        return { ...prev, [praiaId]: { ...atual, carregando: true, erro: null } };
      });

      // Confere de novo fora do setState (que pode não ter disparado a busca)
      const estadoAtual = cache[praiaId];
      const agora = Date.now();
      if (estadoAtual?.dados && agora - estadoAtual.buscadoEm < VALIDADE_CACHE_MS) return;
      if (estadoAtual?.carregando) return;

      try {
        const dados = await buscarPrevisaoTempo(latitude, longitude);
        setCache((prev) => ({ ...prev, [praiaId]: { dados, buscadoEm: Date.now(), carregando: false, erro: null } }));
      } catch (e) {
        setCache((prev) => ({
          ...prev,
          [praiaId]: { dados: prev[praiaId]?.dados ?? null, buscadoEm: prev[praiaId]?.buscadoEm ?? 0, carregando: false, erro: 'Clima indisponível agora.' },
        }));
      }
    },
    [cache]
  );

  const getClima = useCallback((praiaId) => cache[praiaId] || null, [cache]);

  return <WeatherContext.Provider value={{ buscarClima, getClima }}>{children}</WeatherContext.Provider>;
}

export function useClima() {
  return useContext(WeatherContext);
}
