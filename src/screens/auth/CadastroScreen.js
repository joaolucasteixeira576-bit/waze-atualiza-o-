import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import GradientBackground from '../../components/GradientBackground';
import AppButton from '../../components/AppButton';
import AppTextField from '../../components/AppTextField';
import ChipGroup from '../../components/ChipGroup';
import { OPCOES_INTERESSES } from '../../data/opcoesAvaliacao';
import { colors, spacing, fontSize, radius } from '../../theme/colors';

const TOTAL_ETAPAS = 3;

export default function CadastroScreen({ navigation }) {
  const { cadastrar } = useAuth();
  const [etapa, setEtapa] = useState(1);
  const [carregando, setCarregando] = useState(false);

  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [cidade, setCidade] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [bio, setBio] = useState('');
  const [novaFotoUrl, setNovaFotoUrl] = useState('');
  const [fotos, setFotos] = useState([]);
  const [interesses, setInteresses] = useState([]);

  function adicionarFoto() {
    if (!novaFotoUrl.trim()) return;
    setFotos((prev) => [...prev, novaFotoUrl.trim()]);
    setNovaFotoUrl('');
  }

  function removerFoto(url) {
    setFotos((prev) => prev.filter((f) => f !== url));
  }

  function alternarInteresse(tag) {
    setInteresses((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  function validarEtapa1() {
    if (!nome.trim() || !email.trim() || !senha.trim()) {
      Alert.alert('Quase lá', 'Preencha nome, e-mail e senha para continuar.');
      return false;
    }
    return true;
  }

  function avancar() {
    if (etapa === 1 && !validarEtapa1()) return;
    setEtapa((e) => Math.min(e + 1, TOTAL_ETAPAS));
  }

  function voltar() {
    if (etapa === 1) {
      navigation.goBack();
      return;
    }
    setEtapa((e) => e - 1);
  }

  async function concluir() {
    setCarregando(true);
    try {
      await cadastrar({
        nome: nome.trim(),
        idade: idade ? Number(idade) : null,
        cidade: cidade.trim(),
        email: email.trim(),
        bio: bio.trim(),
        fotos,
        interesses,
      });
      // O RootNavigator troca de tela sozinho ao detectar o cadastro concluído.
    } finally {
      setCarregando(false);
    }
  }

  return (
    <GradientBackground imagemFundo="https://picsum.photos/seed/cadastropraiabg/900/1600">
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={voltar}>
            <Text style={styles.backLink}>← Voltar</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Criar perfil</Text>
          <Text style={styles.progresso}>
            Etapa {etapa} de {TOTAL_ETAPAS}
          </Text>

          <View style={styles.card}>
            {etapa === 1 && (
              <>
                <Text style={styles.stepTitle}>Seus dados</Text>
                <AppTextField label="Nome" placeholder="Como quer ser chamado(a)" value={nome} onChangeText={setNome} />
                <AppTextField label="Idade" placeholder="Ex: 27" keyboardType="numeric" value={idade} onChangeText={setIdade} />
                <AppTextField label="Cidade" placeholder="Ex: Vitória" value={cidade} onChangeText={setCidade} />
                <AppTextField
                  label="E-mail"
                  placeholder="voce@exemplo.com"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                />
                <AppTextField label="Senha" placeholder="Mínimo 6 caracteres" secureTextEntry value={senha} onChangeText={setSenha} />
              </>
            )}

            {etapa === 2 && (
              <>
                <Text style={styles.stepTitle}>Fotos e bio</Text>
                <Text style={styles.helperText}>
                  Cole o link de uma foto (URL). Perfis com foto se destacam mais no app.
                </Text>
                <View style={styles.fotoInputRow}>
                  <View style={{ flex: 1 }}>
                    <AppTextField placeholder="https://..." value={novaFotoUrl} onChangeText={setNovaFotoUrl} />
                  </View>
                  <TouchableOpacity style={styles.addFotoButton} onPress={adicionarFoto}>
                    <Text style={styles.addFotoButtonText}>+ Add</Text>
                  </TouchableOpacity>
                </View>

                {fotos.length > 0 && (
                  <View style={styles.fotosLista}>
                    {fotos.map((url) => (
                      <TouchableOpacity key={url} style={styles.fotoChip} onPress={() => removerFoto(url)}>
                        <Text style={styles.fotoChipText} numberOfLines={1}>
                          🖼️ {url}
                        </Text>
                        <Text style={styles.fotoChipRemover}>remover</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                <AppTextField
                  label="Bio (opcional)"
                  placeholder="Conte um pouco sobre você..."
                  value={bio}
                  onChangeText={setBio}
                  multiline
                  style={styles.bioInput}
                />
              </>
            )}

            {etapa === 3 && (
              <>
                <Text style={styles.stepTitle}>O que você curte na praia?</Text>
                <Text style={styles.helperText}>
                  Selecione quantos quiser — isso ajuda a combinar você com o clima de cada praia.
                </Text>
                <ChipGroup options={OPCOES_INTERESSES} selected={interesses} onToggle={alternarInteresse} multi color={colors.oceanAccent} />
              </>
            )}
          </View>

          {etapa < TOTAL_ETAPAS ? (
            <AppButton label="Avançar" onPress={avancar} style={styles.actionButton} />
          ) : (
            <AppButton label="Concluir cadastro" onPress={concluir} loading={carregando} style={styles.actionButton} />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flexGrow: 1, padding: spacing.lg, paddingBottom: spacing.xxl },
  backLink: { color: colors.white, fontWeight: '600', marginBottom: spacing.md },
  title: { color: colors.white, fontSize: fontSize.xxl, fontWeight: '800' },
  progresso: { color: colors.oceanAccent, fontWeight: '700', marginBottom: spacing.lg, marginTop: 4 },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg },
  stepTitle: { fontSize: fontSize.lg, fontWeight: '700', color: colors.ink, marginBottom: spacing.sm },
  helperText: { fontSize: fontSize.sm, color: colors.inkMuted, marginBottom: spacing.md, lineHeight: 18 },
  fotoInputRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
  addFotoButton: {
    height: 52,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.deepSea2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addFotoButtonText: { color: colors.white, fontWeight: '700' },
  fotosLista: { marginBottom: spacing.md },
  fotoChip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.sm,
    padding: spacing.sm,
    marginBottom: spacing.xs,
  },
  fotoChipText: { flex: 1, fontSize: fontSize.xs, color: colors.ink, marginRight: spacing.sm },
  fotoChipRemover: { fontSize: fontSize.xs, color: colors.coral, fontWeight: '700' },
  bioInput: { height: 90, textAlignVertical: 'top', paddingTop: 12 },
  actionButton: { marginTop: spacing.lg },
});
