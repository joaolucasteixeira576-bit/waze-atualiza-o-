import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePraias } from '../../context/PraiasContext';
import { useAuth } from '../../context/AuthContext';
import NovoPontoModal from '../../components/NovoPontoModal';
import { gerarHtmlMapa } from './mapaHtml';
import { colors, spacing, fontSize, radius } from '../../theme/colors';

// Versão NATIVA (iOS/Android) do mapa — usa react-native-webview.
// A versão Web fica em MapaScreen.web.js (o Expo escolhe o arquivo certo sozinho).
export default function MapaScreen({ navigation }) {
  const { user } = useAuth();
  const { getTodosOsPontos, adicionarPontoComunitario } = usePraias();
  const webviewRef = useRef(null);
  const [modoAdicionar, setModoAdicionar] = useState(false);
  const [coordenadaEscolhida, setCoordenadaEscolhida] = useState(null);
  const [modalVisivel, setModalVisivel] = useState(false);

  const pontos = getTodosOsPontos();
  const html = gerarHtmlMapa(pontos);

  function alternarModoAdicionar(valor) {
    setModoAdicionar(valor);
    webviewRef.current?.injectJavaScript(`window.definirModoAdicionar(${valor}); true;`);
    if (!valor) {
      webviewRef.current?.injectJavaScript('window.limparMarcadorTemp(); true;');
      setCoordenadaEscolhida(null);
    }
  }

  function handleMensagem(evento) {
    try {
      const data = JSON.parse(evento.nativeEvent.data);
      if (data.type === 'marker-tap') {
        navigation.navigate('PraiaDetalhe', { praiaId: data.id });
      } else if (data.type === 'map-tap' && modoAdicionar) {
        setCoordenadaEscolhida({ latitude: data.lat, longitude: data.lng });
        webviewRef.current?.injectJavaScript(`window.mostrarMarcadorTemp(${data.lat}, ${data.lng}); true;`);
        setModalVisivel(true);
      }
    } catch (e) {
      // mensagem em formato inesperado — ignora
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
    webviewRef.current?.injectJavaScript('window.limparMarcadorTemp(); true;');
    setCoordenadaEscolhida(null);
  }

  return (
    <View style={styles.container}>
      <WebView
        ref={webviewRef}
        originWhitelist={['*']}
        source={{ html, baseUrl: 'https://praiases.app/' }}
        style={styles.webview}
        onMessage={handleMensagem}
        javaScriptEnabled
        domStorageEnabled
        mixedContentMode="always"
        onError={(e) => console.warn('Erro no WebView do mapa:', e.nativeEvent)}
        onHttpError={(e) => console.warn('Erro HTTP no WebView do mapa:', e.nativeEvent)}
      />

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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.deepSea1 },
  webview: { flex: 1 },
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
