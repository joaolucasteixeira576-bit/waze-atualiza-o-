import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import GradientBackground from './GradientBackground';
import { colors, spacing, fontSize } from '../theme/colors';

export default function LoadingScreen() {
  return (
    <GradientBackground>
      <View style={styles.container}>
        <Text style={styles.logo}>🌊</Text>
        <Text style={styles.titulo}>Praias ES Social</Text>
        <ActivityIndicator color={colors.white} style={{ marginTop: spacing.lg }} />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { fontSize: 48, marginBottom: spacing.sm },
  titulo: { color: colors.white, fontSize: fontSize.lg, fontWeight: '800' },
});
