import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, radius, spacing, fontSize } from '../theme/colors';

export default function YesNoQuestion({ pergunta, valor, onChange }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.pergunta}>{pergunta}</Text>
      <View style={styles.row}>
        <TouchableOpacity style={[styles.botao, valor === true && styles.botaoSimAtivo]} onPress={() => onChange(true)}>
          <Text style={[styles.texto, valor === true && styles.textoAtivo]}>✅ Sim</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.botao, valor === false && styles.botaoNaoAtivo]} onPress={() => onChange(false)}>
          <Text style={[styles.texto, valor === false && styles.textoAtivo]}>❌ Não</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.lg },
  pergunta: { fontSize: fontSize.md, fontWeight: '600', color: colors.ink, marginBottom: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.sm },
  botao: {
    flex: 1,
    height: 48,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  botaoSimAtivo: { backgroundColor: colors.ratingGreat, borderColor: colors.ratingGreat },
  botaoNaoAtivo: { backgroundColor: colors.ratingBad, borderColor: colors.ratingBad },
  texto: { fontWeight: '700', color: colors.ink },
  textoAtivo: { color: colors.white },
});
