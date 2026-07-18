import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useClima } from '../context/WeatherContext';
import { colors, spacing, fontSize, radius } from '../theme/colors';

// Badge compacto pro card da lista: emoji do clima + temperatura do ar.
export default function WeatherBadge({ praiaId, latitude, longitude }) {
  const { buscarClima, getClima } = useClima();

  useEffect(() => {
    buscarClima(praiaId, latitude, longitude);
  }, [praiaId, latitude, longitude]);

  const estado = getClima(praiaId);

  if (!estado || (estado.carregando && !estado.dados)) {
    return (
      <View style={styles.badge}>
        <ActivityIndicator size="small" color={colors.inkMuted} />
      </View>
    );
  }

  if (estado.erro && !estado.dados) {
    return null; // não polui o card com erro — só some o badge
  }

  const { atual } = estado.dados;

  return (
    <View style={styles.badge}>
      <Text style={styles.emoji}>{atual.emoji}</Text>
      <Text style={styles.temperatura}>{atual.temperatura}°C</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    minWidth: 44,
    justifyContent: 'center',
  },
  emoji: { fontSize: fontSize.sm },
  temperatura: { fontSize: fontSize.xs, fontWeight: '700', color: colors.ink },
});
