import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { colors, radius, spacing, fontSize } from '../theme/colors';

export default function OnlineUserCard({ checkin }) {
  const temFoto = !!checkin.avaliacao?.foto;

  return (
    <View style={[styles.card, temFoto && styles.cardDestaque]}>
      {checkin.usuarioFoto ? (
        <Image source={{ uri: checkin.usuarioFoto }} style={styles.avatar} />
      ) : (
        <View style={styles.avatarFallback}>
          <Text style={styles.avatarInitials}>{checkin.usuarioNome?.[0] ?? '?'}</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.nome}>{checkin.usuarioNome}</Text>
        <View style={styles.badgesRow}>
          {checkin.social?.socializar && <Text style={styles.badge}>💬 Aberto(a) a socializar</Text>}
          {checkin.social?.aproximar && <Text style={styles.badge}>👋 Pode se aproximar</Text>}
        </View>
      </View>

      {temFoto && (
        <View style={styles.destaqueTag}>
          <Text style={styles.destaqueTexto}>📸 Top</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardDestaque: { borderColor: colors.oceanAccent, borderWidth: 1.5 },
  avatar: { width: 44, height: 44, borderRadius: 22, marginRight: spacing.sm },
  avatarFallback: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: spacing.sm,
    backgroundColor: colors.deepSea2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: { color: colors.white, fontWeight: '700' },
  info: { flex: 1 },
  nome: { fontWeight: '700', color: colors.ink, fontSize: fontSize.sm },
  badgesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 2 },
  badge: { fontSize: 10, color: colors.inkMuted },
  destaqueTag: { backgroundColor: colors.coral, borderRadius: radius.pill, paddingHorizontal: spacing.sm, paddingVertical: 4 },
  destaqueTexto: { color: colors.white, fontSize: 10, fontWeight: '700' },
});
