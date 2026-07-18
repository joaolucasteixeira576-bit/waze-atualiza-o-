import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getRegioes } from '../../data/praias';
import { usePraias } from '../../context/PraiasContext';
import { useAuth } from '../../context/AuthContext';
import { notaMediaPraia } from '../../utils/ratingColor';
import GradientBackground from '../../components/GradientBackground';
import PraiaCard from '../../components/PraiaCard';
import { colors, spacing, fontSize, radius } from '../../theme/colors';

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { getAvaliacoesDaPraia, getTodosOsPontos, pontosComunitarios } = usePraias();
  const [busca, setBusca] = useState('');
  const [regiaoAtiva, setRegiaoAtiva] = useState('Todas');

  const regioes = ['Todas', ...getRegioes(), ...(pontosComunitarios.length ? ['Comunidade'] : [])];

  const praiasFiltradas = useMemo(() => {
    return getTodosOsPontos().filter((p) => {
      const combinaBusca =
        !busca.trim() ||
        p.nome.toLowerCase().includes(busca.toLowerCase()) ||
        p.cidade.toLowerCase().includes(busca.toLowerCase());
      const combinaRegiao = regiaoAtiva === 'Todas' || p.regiao === regiaoAtiva;
      return combinaBusca && combinaRegiao;
    });
  }, [busca, regiaoAtiva, getTodosOsPontos]);

  return (
    <View style={styles.container}>
      <GradientBackground imagemFundo="https://picsum.photos/seed/topobannersocial/1200/700" overlayOpacity={0.55} style={styles.header}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerTopo}>
            <View style={{ flex: 1 }}>
              <Text style={styles.saudacao}>Boa praia, {user?.nome?.split(' ')[0] ?? '🌊'}!</Text>
              <Text style={styles.titulo}>Descubra as praias do ES</Text>
            </View>
            <Pressable style={styles.botaoMapa} onPress={() => navigation.navigate('MapaTab')}>
              <Text style={styles.botaoMapaTexto}>🗺️ Mapa</Text>
            </Pressable>
          </View>

          <TextInput
            style={styles.busca}
            placeholder="Buscar praia ou cidade..."
            placeholderTextColor={colors.inkMuted}
            value={busca}
            onChangeText={setBusca}
          />
        </SafeAreaView>
      </GradientBackground>

      <FlatList
        horizontal
        data={regioes}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        style={styles.filtroLista}
        contentContainerStyle={styles.filtroConteudo}
        renderItem={({ item }) => {
          const ativo = item === regiaoAtiva;
          return (
            <Text onPress={() => setRegiaoAtiva(item)} style={[styles.filtroChip, ativo && styles.filtroChipAtivo]}>
              {item}
            </Text>
          );
        }}
      />

      <FlatList
        data={praiasFiltradas}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => {
          const avaliacoes = getAvaliacoesDaPraia(item.id);
          const nota = notaMediaPraia(avaliacoes.map((a) => a.avaliacao));
          return (
            <PraiaCard
              praia={item}
              notaMedia={nota}
              totalAvaliacoes={avaliacoes.length}
              onPress={() => navigation.navigate('PraiaDetalhe', { praiaId: item.id })}
            />
          );
        }}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhuma praia encontrada.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surfaceMuted },
  header: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  headerTopo: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, marginTop: spacing.sm },
  botaoMapa: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  botaoMapaTexto: { color: colors.white, fontWeight: '700', fontSize: fontSize.sm },
  saudacao: { color: colors.oceanAccent, fontWeight: '700' },
  titulo: { color: colors.white, fontSize: fontSize.xl, fontWeight: '800', marginTop: 4, marginBottom: spacing.md },
  busca: { height: 46, borderRadius: radius.pill, backgroundColor: colors.white, paddingHorizontal: spacing.md, color: colors.ink },
  filtroLista: { flexGrow: 0, backgroundColor: colors.surfaceMuted },
  filtroConteudo: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  filtroChip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    marginRight: spacing.xs,
    fontSize: fontSize.xs,
    fontWeight: '600',
    color: colors.ink,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  filtroChipAtivo: { backgroundColor: colors.deepSea2, color: colors.white, borderColor: colors.deepSea2 },
  lista: { padding: spacing.lg, paddingTop: spacing.sm },
  vazio: { textAlign: 'center', color: colors.inkMuted, marginTop: spacing.xl },
});
