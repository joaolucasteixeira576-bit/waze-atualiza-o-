import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import GradientBackground from '../../components/GradientBackground';
import AppButton from '../../components/AppButton';
import AppTextField from '../../components/AppTextField';
import { colors, spacing, fontSize, radius } from '../../theme/colors';

export default function LoginScreen({ navigation }) {
  const { entrar } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleEntrar() {
    if (!email || !senha) return;
    setCarregando(true);
    try {
      await entrar(email.trim(), senha);
      // O RootNavigator troca de tela sozinho ao detectar o login.
    } finally {
      setCarregando(false);
    }
  }

  return (
    <GradientBackground imagemFundo="https://picsum.photos/seed/loginpraiabg/900/1600">
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <Text style={styles.eyebrow}>🌊 PRAIAS ES SOCIAL</Text>
          <Text style={styles.title}>Ache sua praia.{'\n'}Conheça gente por lá.</Text>

          <View style={styles.card}>
            <AppTextField
              label="E-mail"
              placeholder="voce@exemplo.com"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <AppTextField
              label="Senha"
              placeholder="qualquer coisa serve no protótipo"
              secureTextEntry
              value={senha}
              onChangeText={setSenha}
            />
            <AppButton label="Entrar" onPress={handleEntrar} loading={carregando} style={{ marginTop: spacing.sm }} />
          </View>

          <TouchableOpacity onPress={() => navigation.navigate('Cadastro')} style={styles.linkWrapper}>
            <Text style={styles.link}>Ainda não tem perfil? Criar conta</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg },
  eyebrow: { color: colors.oceanAccent, fontWeight: '700', letterSpacing: 1.5, marginBottom: spacing.sm, fontSize: fontSize.sm },
  title: { color: colors.white, fontSize: fontSize.xxl, fontWeight: '800', marginBottom: spacing.xl, lineHeight: 36 },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg },
  linkWrapper: { marginTop: spacing.xl },
  link: { color: colors.white, textAlign: 'center', fontWeight: '600' },
});
