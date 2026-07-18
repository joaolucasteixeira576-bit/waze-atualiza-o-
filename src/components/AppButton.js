import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, radius, spacing, fontSize } from '../theme/colors';

export default function AppButton({ label, onPress, variant = 'primary', loading, disabled, style }) {
  const desativado = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={desativado}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        variant === 'ghost' && styles.ghost,
        desativado && styles.desativado,
        pressed && !desativado && styles.pressionado,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? colors.white : colors.deepSea2} />
      ) : (
        <Text
          style={[
            styles.texto,
            variant === 'primary' && styles.textoPrimary,
            variant === 'secondary' && styles.textoSecondary,
            variant === 'ghost' && styles.textoGhost,
          ]}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { height: 52, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.lg },
  primary: { backgroundColor: colors.coral },
  secondary: { backgroundColor: colors.surfaceMuted, borderWidth: 1, borderColor: colors.border },
  ghost: { backgroundColor: 'transparent' },
  desativado: { opacity: 0.5 },
  pressionado: { opacity: 0.85 },
  texto: { fontSize: fontSize.md, fontWeight: '700' },
  textoPrimary: { color: colors.white },
  textoSecondary: { color: colors.deepSea2 },
  textoGhost: { color: colors.oceanAccent },
});
