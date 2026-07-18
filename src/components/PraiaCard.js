import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, radius, spacing, fontSize } from '../theme/colors';
import RatingBadge from './RatingBadge';
import WeatherBadge from './WeatherBadge';
import { scoreParaCor } from '../utils/ratingColor';

export default function PraiaCard({ praia, notaMedia, totalAvaliacoes, onPress }) {
  const cor = notaMedia ? scoreParaCor(notaMedia) : colors.border;
  const tags = praia.tags ?? [];

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      {praia.imagem ? (
        <Image source={{ uri: praia.imagem }} style={styles.imagem} />
      ) : (
        <View style={[styles.imagem, styles.imagemVazia]}>
          <Text style={styles.imagemVaziaTexto}>📍 Sem foto ainda</Text>
        </View>
      )}

      {!praia.oficial && (
        <View style={styles.seloComunidade}>
          <Text style={styles.seloComunidadeTexto}>🤝 Comunidade</Text>
        </View>
      )}

      <View style={styles.climaWrapper}>
        <WeatherBadge praiaId={praia.id} latitude={praia.latitude} longitude={praia.longitude} />
      </View>

      <View style={styles.corpo}>
        <Text style={styles.nome}>{praia.nome}</Text>
        <Text style={styles.cidade}>
          {praia.cidade} · {praia.regiao}
        </Text>

        <View style={styles.notaRow}>
          <RatingBadge nota={notaMedia} cor={cor} />
          <Text style={styles.notaTexto}>
            {notaMedia ? notaMedia.toFixed(1) : 'Sem notas'} {totalAvaliacoes ? `· ${totalAvaliacoes} avaliações` : ''}
          </Text>
        </View>

        {tags.length > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {tags.slice(0, 6).map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagTexto}>{tag}</Text>
              </View>
            ))}
          </ScrollView>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  imagem: { width: '100%', height: 160, backgroundColor: colors.surfaceMuted },
  imagemVazia: { alignItems: 'center', justifyContent: 'center' },
  imagemVaziaTexto: { color: colors.inkMuted, fontWeight: '600', fontSize: fontSize.sm },
  seloComunidade: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.ratingGreat,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  seloComunidadeTexto: { color: colors.white, fontWeight: '700', fontSize: 11 },
  climaWrapper: { position: 'absolute', top: spacing.sm, right: spacing.sm },
  corpo: { padding: spacing.md },
  nome: { fontSize: fontSize.lg, fontWeight: '700', color: colors.ink },
  cidade: { fontSize: fontSize.sm, color: colors.inkMuted, marginTop: 2, marginBottom: spacing.sm },
  notaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  notaTexto: { fontSize: fontSize.xs, color: colors.inkMuted, fontWeight: '600' },
  tag: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    marginRight: spacing.xs,
  },
  tagTexto: { fontSize: fontSize.xs, color: colors.deepSea2, fontWeight: '600' },
});
