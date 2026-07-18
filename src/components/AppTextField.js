import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, radius, spacing, fontSize } from '../theme/colors';

export default function AppTextField({ label, error, style, ...rest }) {
  const [focado, setFocado] = useState(false);
  return (
    <View style={styles.wrapper}>
      {!!label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        placeholderTextColor={colors.inkMuted}
        onFocus={() => setFocado(true)}
        onBlur={() => setFocado(false)}
        style={[styles.input, focado && styles.inputFocado, !!error && styles.inputErro, style]}
        {...rest}
      />
      {!!error && <Text style={styles.erro}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  label: { fontSize: fontSize.sm, color: colors.inkMuted, marginBottom: spacing.xs, fontWeight: '600' },
  input: {
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSize.md,
    color: colors.ink,
    backgroundColor: colors.white,
  },
  inputFocado: { borderColor: colors.oceanAccent },
  inputErro: { borderColor: colors.ratingBad },
  erro: { color: colors.ratingBad, fontSize: fontSize.xs, marginTop: spacing.xs },
});
