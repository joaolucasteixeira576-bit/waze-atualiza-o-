import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, radius, spacing, fontSize } from '../theme/colors';

export default function ChipGroup({ options, selected, onToggle, multi = false, color = colors.oceanAccent }) {
  function estaSelecionado(opt) {
    return multi ? selected.includes(opt) : selected === opt;
  }

  return (
    <View style={styles.row}>
      {options.map((opt) => {
        const ativo = estaSelecionado(opt);
        return (
          <TouchableOpacity
            key={opt}
            style={[styles.chip, ativo && { backgroundColor: color, borderColor: color }]}
            onPress={() => onToggle(opt)}
          >
            <Text style={[styles.texto, ativo && styles.textoAtivo]}>{opt}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  chip: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.white,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  texto: { fontSize: fontSize.sm, color: colors.ink, fontWeight: '600' },
  textoAtivo: { color: colors.white },
});
