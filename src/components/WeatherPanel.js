import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { useClima } from '../context/WeatherContext';
import { colors, spacing, fontSize, radius } from '../theme/colors';

// Painel completo pra tela de detalhe: clima atual, temperatura da água
// (aproximada) e previsão dos próximos dias.
export default function WeatherPanel({ praiaId, latitude, longitude }) {
  const { buscarClima, getClima } = useClima();

  useEffect(() => {
    buscarClima(praiaId, latitude, longitude);
  }, [praiaId, latitude, longitude]);

  const estado = getClima(praiaId);

  if (latitude == null || longitude == null) return null;

  if (!estado || (estado.carregando && !estado.dados)) {
    return (
      <View style={styles.container}>
        <View style={styles.carregando}>
          <ActivityIndicator color={colors.oceanAccent} />
          <Text style={styles.carregandoTexto}>Carregando clima...</Text>
        </View>
      </View>
    );
  }

  if (estado.erro && !estado.dados) {
    return (
      <View style={styles.container}>
        <Text style={styles.erroTexto}>🌊 {estado.erro}</Text>
      </View>
    );
  }

  const { atual, proximosDias, temperaturaAgua } = estado.dados;

  return (
    <View style={styles.container}>
      <View style={styles.linhaAtual}>
        <View style={styles.blocoAtual}>
          <Text style={styles.emojiGrande}>{atual.emoji}</Text>
          <View>
            <Text style={styles.temperaturaGrande}>{atual.temperatura}°C</Text>
            <Text style={styles.condicaoTexto}>{atual.texto}</Text>
          </View>
        </View>

        <View style={styles.blocoAgua}>
          <Text style={styles.aguaEmoji}>💧</Text>
          <Text style={styles.aguaTemperatura}>
            {temperaturaAgua != null ? `${temperaturaAgua}°C` : '—'}
          </Text>
          <Text style={styles.aguaLabel}>água (aprox.)</Text>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.previsaoScroll}>
        {proximosDias.map((dia, i) => (
          <View key={i} style={styles.diaCard}>
            <Text style={styles.diaLabel}>{dia.dia}</Text>
            <Text style={styles.diaEmoji}>{dia.emoji}</Text>
            <Text style={styles.diaTemps}>
              {dia.tempMax}° <Text style={styles.diaTempMin}>{dia.tempMin}°</Text>
            </Text>
          </View>
        ))}
      </ScrollView>

      <Text style={styles.avisoTexto}>
        Previsão via Open-Meteo. Temperatura da água é uma estimativa e pode variar do real.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  carregando: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm },
  carregandoTexto: { color: colors.inkMuted, fontSize: fontSize.sm },
  erroTexto: { color: colors.inkMuted, fontSize: fontSize.sm, textAlign: 'center', paddingVertical: spacing.sm },
  linhaAtual: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  blocoAtual: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  emojiGrande: { fontSize: 36 },
  temperaturaGrande: { fontSize: fontSize.xl, fontWeight: '800', color: colors.ink },
  condicaoTexto: { fontSize: fontSize.xs, color: colors.inkMuted },
  blocoAgua: { alignItems: 'center', backgroundColor: colors.white, borderRadius: radius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  aguaEmoji: { fontSize: fontSize.md },
  aguaTemperatura: { fontSize: fontSize.md, fontWeight: '800', color: colors.deepSea2 },
  aguaLabel: { fontSize: 10, color: colors.inkMuted },
  previsaoScroll: { marginBottom: spacing.sm },
  diaCard: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginRight: spacing.xs,
    minWidth: 66,
  },
  diaLabel: { fontSize: 11, fontWeight: '700', color: colors.ink, marginBottom: 2 },
  diaEmoji: { fontSize: fontSize.md, marginBottom: 2 },
  diaTemps: { fontSize: fontSize.xs, fontWeight: '700', color: colors.ink },
  diaTempMin: { color: colors.inkMuted, fontWeight: '600' },
  avisoTexto: { fontSize: 10, color: colors.inkMuted, lineHeight: 14 },
});
