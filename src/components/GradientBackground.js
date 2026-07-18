import React from 'react';
import { ImageBackground, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { gradientOceanDeep } from '../theme/colors';

export default function GradientBackground({ children, style, imagemFundo, overlayOpacity = 0.75 }) {
  if (!imagemFundo) {
    return (
      <LinearGradient
        colors={gradientOceanDeep}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.preenchimento, style]}
      >
        {children}
      </LinearGradient>
    );
  }

  return (
    <ImageBackground source={{ uri: imagemFundo }} style={[styles.preenchimento, style]} resizeMode="cover">
      {/* Overlay em degradê azul-profundo por cima da foto, garantindo contraste do texto */}
      <LinearGradient
        colors={[
          `rgba(3,27,51,${overlayOpacity})`,
          `rgba(4,56,94,${overlayOpacity * 0.9})`,
          `rgba(11,94,130,${overlayOpacity * 0.75})`,
        ]}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  preenchimento: { flex: 1 },
});
