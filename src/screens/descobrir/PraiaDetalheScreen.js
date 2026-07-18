import React, { useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { usePraias } from '../../context/PraiasContext';
import RatingBadge from '../../components/RatingBadge';
import OnlineUserCard from '../../components/OnlineUserCard';
import WeatherPanel from '../../components/WeatherPanel';
import AppButton from '../../components/AppButton';
import { colors, spacing, fontSize, radius } from '../../theme/colors';
import { corDaAgua, corDaLotacao, corDaSeguranca, notaMediaPraia, scoreParaCor } from '../../utils/ratingColor';

export default function PraiaDetalheScreen({ route, navigation }) {
  const { praiaId } = route.params;
  const { getAvaliacoesDaPraia, getPessoasOnlineDaPraia, getPontoPorId } = usePraias();
  const praia = getPontoPorId(praiaId);
  const [abaAtiva, setAbaAtiva] = useState('avaliacoes');

  if (!praia) {
    return (
      <View style={styles.container}>
        <Text style={{ padding: spacing.lg }}>Praia não encontrada.</Text>
      </View>
    );
  }

  const avaliacoes = getAvaliacoesDaPraia(praia.id);
  const pessoasOnline = getPessoasOnlineDaPraia(praia.id);
  const nota = notaMediaPraia(avaliacoes.map((a) => a.avaliacao));
  const corNota = nota ? scoreParaCor(nota) : colors.border;

  return (
    <ScrollView style={styles.container}>
      {praia.imagem ? (
        <Image source={{ uri: praia.imagem }} style={styles.imagemTopo} />
      ) : (
        <View style={[styles.imagemTopo, styles.imagemTopoVazia]}>
          <Text style={styles.imagemTopoVaziaTexto}>📍 Ponto sem foto ainda</Text>
        </View>
      )}
      {!praia.oficial && (
        <View style={styles.seloComunidade}>
          <Text style={styles.seloComunidadeTexto}>🤝 Ponto da comunidade</Text>
        </View>
      )}

      <View style={styles.corpo}>
        <Text style={styles.nome}>{praia.nome}</Text>
        <Text style={styles.cidade}>
          {praia.cidade} · {praia.regiao}
        </Text>

        <View style={styles.notaRow}>
          <RatingBadge nota={nota} cor={corNota} size={14} />
          <Text style={styles.notaTexto}>
            {nota ? nota.toFixed(1) : 'Sem avaliações ainda'} {avaliacoes.length ? `· ${avaliacoes.length} check-ins avaliados` : ''}
          </Text>
        </View>

        <View style={styles.tagsWrap}>
          {praia.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagTexto}>{tag}</Text>
            </View>
          ))}
        </View>

        <WeatherPanel praiaId={praia.id} latitude={praia.latitude} longitude={praia.longitude} />

        <AppButton
          label="📍 Fazer check-in nesta praia"
          onPress={() => navigation.navigate('CheckinAvaliacao', { praiaId: praia.id })}
          style={{ marginVertical: spacing.lg }}
        />

        <View style={styles.abasRow}>
          <TouchableOpacity onPress={() => setAbaAtiva('avaliacoes')} style={[styles.aba, abaAtiva === 'avaliacoes' && styles.abaAtiva]}>
            <Text style={[styles.abaTexto, abaAtiva === 'avaliacoes' && styles.abaTextoAtivo]}>⭐ Avaliações</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setAbaAtiva('online')} style={[styles.aba, abaAtiva === 'online' && styles.abaAtiva]}>
            <Text style={[styles.abaTexto, abaAtiva === 'online' && styles.abaTextoAtivo]}>
              🟢 Pessoas online ({pessoasOnline.length})
            </Text>
          </TouchableOpacity>
        </View>

        {abaAtiva === 'avaliacoes' ? (
          avaliacoes.length === 0 ? (
            <Text style={styles.vazio}>Ainda não há avaliações. Seja o primeiro a fazer check-in!</Text>
          ) : (
            avaliacoes.map((c) => (
              <View key={c.id} style={styles.reviewCard}>
                {!!c.avaliacao.foto && <Image source={{ uri: c.avaliacao.foto }} style={styles.reviewFoto} />}
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewNome}>{c.usuarioNome}</Text>
                  <Text style={styles.reviewData}>{formatarData(c.criadoEm)}</Text>
                </View>
                <View style={styles.pillsRow}>
                  <Text style={[styles.pill, { backgroundColor: corDaAgua(c.avaliacao.agua) }]}>💧 {c.avaliacao.agua}</Text>
                  <Text style={[styles.pill, { backgroundColor: corDaLotacao(c.avaliacao.lotacao) }]}>👥 {c.avaliacao.lotacao}</Text>
                  <Text style={[styles.pill, { backgroundColor: corDaSeguranca(c.avaliacao.seguranca) }]}>🛟 {c.avaliacao.seguranca}</Text>
                </View>
                {!!c.avaliacao.comentario && <Text style={styles.reviewComentario}>"{c.avaliacao.comentario}"</Text>}
              </View>
            ))
          )
        ) : pessoasOnline.length === 0 ? (
          <Text style={styles.vazio}>Ninguém apareceu online nesta praia ainda.</Text>
        ) : (
          pessoasOnline.map((c) => <OnlineUserCard key={c.id} checkin={c} />)
        )}
      </View>
    </ScrollView>
  );
}

function formatarData(timestamp) {
  const horas = Math.floor((Date.now() - timestamp) / (1000 * 60 * 60));
  if (horas < 1) return 'agora há pouco';
  if (horas < 24) return `há ${horas}h`;
  return `há ${Math.floor(horas / 24)}d`;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  imagemTopo: { width: '100%', height: 220, backgroundColor: colors.surfaceMuted },
  imagemTopoVazia: { alignItems: 'center', justifyContent: 'center' },
  imagemTopoVaziaTexto: { color: colors.inkMuted, fontWeight: '600' },
  seloComunidade: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    backgroundColor: colors.ratingGreat,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  seloComunidadeTexto: { color: colors.white, fontWeight: '700', fontSize: fontSize.xs },
  corpo: { padding: spacing.lg },
  nome: { fontSize: fontSize.xl, fontWeight: '800', color: colors.ink },
  cidade: { fontSize: fontSize.sm, color: colors.inkMuted, marginTop: 2, marginBottom: spacing.sm },
  notaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  notaTexto: { fontSize: fontSize.xs, color: colors.inkMuted, fontWeight: '600' },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tag: { backgroundColor: colors.surfaceMuted, borderRadius: radius.pill, paddingHorizontal: spacing.sm, paddingVertical: 4 },
  tagTexto: { fontSize: fontSize.xs, color: colors.deepSea2, fontWeight: '600' },
  abasRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.border, marginBottom: spacing.md },
  aba: { flex: 1, paddingVertical: spacing.sm, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  abaAtiva: { borderBottomColor: colors.deepSea2 },
  abaTexto: { color: colors.inkMuted, fontWeight: '600', fontSize: fontSize.sm },
  abaTextoAtivo: { color: colors.deepSea2 },
  vazio: { textAlign: 'center', color: colors.inkMuted, marginTop: spacing.lg },
  reviewCard: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.sm },
  reviewFoto: { width: '100%', height: 160, borderRadius: radius.sm, marginBottom: spacing.sm },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xs },
  reviewNome: { fontWeight: '700', color: colors.ink },
  reviewData: { color: colors.inkMuted, fontSize: fontSize.xs },
  pillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: spacing.xs },
  pill: { color: colors.white, fontSize: 11, fontWeight: '700', borderRadius: radius.pill, paddingHorizontal: spacing.sm, paddingVertical: 3, overflow: 'hidden' },
  reviewComentario: { color: colors.ink, fontSize: fontSize.sm, fontStyle: 'italic' },
});
