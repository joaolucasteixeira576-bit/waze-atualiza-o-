import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PRAIAS, getPraiaPorId as getPraiaOficialPorId } from '../data/praias';

const STORAGE_KEY_CHECKINS = '@praiassocial:checkins';
const STORAGE_KEY_PONTOS = '@praiassocial:pontoscomunitarios';
const JANELA_ONLINE_MS = 6 * 60 * 60 * 1000; // considera "online" quem fez check-in nas últimas 6h

const PraiasContext = createContext(null);

export function PraiasProvider({ children }) {
  const [checkins, setCheckins] = useState([]);
  const [pontosComunitarios, setPontosComunitarios] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    Promise.all([AsyncStorage.getItem(STORAGE_KEY_CHECKINS), AsyncStorage.getItem(STORAGE_KEY_PONTOS)])
      .then(([rawCheckins, rawPontos]) => {
        if (rawCheckins) setCheckins(JSON.parse(rawCheckins));
        if (rawPontos) setPontosComunitarios(JSON.parse(rawPontos));
      })
      .finally(() => setCarregando(false));
  }, []);

  function persistirCheckins(lista) {
    setCheckins(lista);
    AsyncStorage.setItem(STORAGE_KEY_CHECKINS, JSON.stringify(lista));
  }

  function persistirPontos(lista) {
    setPontosComunitarios(lista);
    AsyncStorage.setItem(STORAGE_KEY_PONTOS, JSON.stringify(lista));
  }

  // Cria um novo ponto comunitário no mapa (marcado pelo usuário, com coordenadas reais)
  function adicionarPontoComunitario({ nome, cidade, latitude, longitude, categorias, imagem, criadoPor }) {
    const novo = {
      id: `comunidade-${Date.now()}`,
      nome,
      cidade: cidade || 'Não informado',
      regiao: 'Comunidade',
      latitude,
      longitude,
      categorias: categorias || [],
      tags: categorias || [],
      imagem: imagem || null,
      oficial: false,
      criadoPor,
      criadoEm: Date.now(),
    };
    persistirPontos([novo, ...pontosComunitarios]);
    return novo;
  }

  // Une o catálogo oficial (data/praias.js) com os pontos criados pela comunidade,
  // pra tudo aparecer junto no mapa e funcionar igual nas telas de detalhe/check-in.
  function getTodosOsPontos() {
    return [...PRAIAS, ...pontosComunitarios];
  }

  function getPontoPorId(id) {
    return getPraiaOficialPorId(id) || pontosComunitarios.find((p) => p.id === id);
  }

  function fazerCheckin({ praiaId, usuario, avaliacao, social }) {
    const novo = {
      id: `checkin-${Date.now()}`,
      praiaId,
      usuarioId: usuario.id,
      usuarioNome: usuario.nome,
      usuarioFoto: usuario.fotos?.[0] ?? null,
      avaliacao, // { agua, lotacao, seguranca, foto, comentario }
      social, // { socializar, aproximar, aparecerOnline }
      criadoEm: Date.now(),
    };
    persistirCheckins([novo, ...checkins]);
    return novo;
  }

  function getAvaliacoesDaPraia(praiaId) {
    return checkins.filter((c) => c.praiaId === praiaId).sort((a, b) => b.criadoEm - a.criadoEm);
  }

  // Lista de "pessoas online" na praia: só quem marcou aparecerOnline = true
  // e fez check-in dentro da janela de tempo considerada "presença atual".
  // Quem avaliou COM foto sobe pro topo — é esse o estímulo pra postar foto.
  function getPessoasOnlineDaPraia(praiaId) {
    const agora = Date.now();
    return checkins
      .filter(
        (c) => c.praiaId === praiaId && c.social?.aparecerOnline && agora - c.criadoEm <= JANELA_ONLINE_MS
      )
      .sort((a, b) => {
        const temFotoA = a.avaliacao?.foto ? 1 : 0;
        const temFotoB = b.avaliacao?.foto ? 1 : 0;
        if (temFotoA !== temFotoB) return temFotoB - temFotoA;
        return b.criadoEm - a.criadoEm;
      });
  }

  return (
    <PraiasContext.Provider
      value={{
        checkins,
        pontosComunitarios,
        carregando,
        fazerCheckin,
        getAvaliacoesDaPraia,
        getPessoasOnlineDaPraia,
        adicionarPontoComunitario,
        getTodosOsPontos,
        getPontoPorId,
      }}
    >
      {children}
    </PraiasContext.Provider>
  );
}

export function usePraias() {
  return useContext(PraiasContext);
}
