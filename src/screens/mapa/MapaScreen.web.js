import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePraias } from '../../context/PraiasContext';
import { useAuth } from '../../context/AuthContext';
import NovoPontoModal from '../../components/NovoPontoModal';
import { gerarHtmlMapa } from './mapaHtml';
import { colors, spacing, fontSize, radius } from '../../theme/colors';

// Versão WEB do mapa — usa um <iframe> comum em vez de react-native-webview
// (que não funciona no navegador). O Expo carrega este arquivo automaticamente
// no lugar de MapaScreen.js quando o app roda na Web, por causa do ".web.js".
export default function MapaScreen({ navigation }) {
  const { user } = useAuth();
  const { getTodosOsPontos, adicionarPontoComunitario } = usePraias();
  const iframeRef = useRef(null);
  const [modoAdicionar, setModoAdicionar] = useState(false);
  const [coordenadaEscolhida, setCoordenadaEscolhida] = useState(null);
  const [modalVisivel, setModalVisivel] = useState(false);

  const pontos = getTodosOsPontos();
  const html = gerarHtmlMapa(pontos);

  useEffect(() => {
    function handleMensagem(evento) {
      let data;
      try {
        data = JSON.parse(evento.data);
      } catch (e) {
        return;
      }
      if (data.type === 'marker-tap') {
        navigation.navigate('PraiaDetalhe', { praiaId: data.id });
      } else if (data.type === 'map-tap') {
        setModoAdicionar((atual) => {
          if (atual) {
            setCoordenadaEscolhida({ latitude: data.lat, longitude: data.lng });
            iframeRef.current?.contentWindow?.mostrarMarcadorTemp?.(data.lat, data.lng);
            setModalVisivel(true);
          }
          return atual;
        });
      }
    }
    window.addEventListener('message', handleMensagem);
    return () => window.removeEventListener('message', handleMensagem);
  }, [navigation]);

  function alternarModoAdicionar(valor) {
    setModoAdicionar(valor);
    iframeRef.current?.contentWindow?.definirModoAdicionar?.(valor);
    if (!valor) {
      iframeRef.current?.contentWindow?.limparMarcadorTemp?.();
      setCoordenadaEscolhida(null);
    }
  }

  function handleConfirmarPonto({ nome, cidade, foto, categorias }) {
    adicionarPontoComunitario({
      nome,
      cidade,
      latitude: coordenadaEscolhida.latitude,
      longitude: coordenadaEscolhida.longitude,
      categorias,
      imagem: foto,
      criadoPor: user?.nome ?? 'Comunidade',
    });
    setModalVisivel(false);
    alternarModoAdicionar(false);
    Alert.alert('Ponto cadastrado! 🎉', `"${nome}" já aparece no mapa pra todo mundo.`);
  }

  function handleCancelarPonto() {
    setModalVisivel(false);
    iframeRef.current?.contentWindow?.limparMarcadorTemp?.();
    setCoordenadaEscolhida(null);
  }

  return (
    <View style={styles.container}>
      <iframe ref={iframeRef} srcDoc={html} style={estiloIframe} title="Mapa das praias" />

      <SafeAreaView style={styles.overlayTopo} edges={['top']} pointerEvents="box-none">
        <View style={styles.legenda}>
          <LegendaItem cor={colors.coral} texto="Oficial" />
          <LegendaItem cor={colors.ratingGreat} texto="Comunidade" />
        </View>
      </SafeAreaView>

      <View style={styles.overlayBase} pointerEvents="box-none">
        {modoAdicionar ? (
          <View style={styles.avisoModo}>
            <Text style={styles.avisoModoTexto}>👆 Toque em qualquer lugar do mapa pra marcar o novo ponto</Text>
            <Pressable style={styles.botaoCancelarModo} onPress={() => alternarModoAdicionar(false)}>
              <Text style={styles.botaoCancelarModoTexto}>Cancelar</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable style={styles.fab} onPress={() => alternarModoAdicionar(true)}>
            <Text style={styles.fabTexto}>+ Marcar novo ponto</Text>
          </Pressable>
        )}
      </View>

      <NovoPontoModal
        visivel={modalVisivel}
        coordenada={coordenadaEscolhida}
        onCancelar={handleCancelarPonto}
        onConfirmar={handleConfirmarPonto}
      />
    </View>
  );
}

function LegendaItem({ cor, texto }) {
  return (
    <View style={styles.legendaItem}>
      <View style={[styles.legendaBolinha, { backgroundColor: cor }]} />
      <Text style={styles.legendaTexto}>{texto}</Text>
    </View>
  );
}

const estiloIframe = { border: 0, width: '100%', height: '100%', flex: 1 };

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.deepSea1 },
  overlayTopo: { position: 'absolute', top: 0, left: 0, right: 0 },
  legenda: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
    marginLeft: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  legendaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendaBolinha: { width: 10, height: 10, borderRadius: 5 },
  legendaTexto: { fontSize: fontSize.xs, color: colors.ink, fontWeight: '600' },
  overlayBase: { position: 'absolute', left: 0, right: 0, bottom: spacing.xl, alignItems: 'center' },
  fab: {
    backgroundColor: colors.coral,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  fabTexto: { color: colors.white, fontWeight: '700', fontSize: fontSize.sm },
  avisoModo: {
    backgroundColor: colors.deepSea2,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginHorizontal: spacing.lg,
  },
  avisoModoTexto: { color: colors.white, fontWeight: '600', textAlign: 'center', marginBottom: spacing.sm, fontSize: fontSize.sm },
  botaoCancelarModo: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  botaoCancelarModoTexto: { color: colors.oceanAccent, fontWeight: '700', fontSize: fontSize.sm },
});
