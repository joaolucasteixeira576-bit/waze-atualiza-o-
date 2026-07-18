import React, { useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { usePraias } from '../../context/PraiasContext';
import { getPraiaPorId } from '../../data/praias';
import AppButton from '../../components/AppButton';
import AppTextField from '../../components/AppTextField';
import ChipGroup from '../../components/ChipGroup';
import { OPCOES_INTERESSES } from '../../data/opcoesAvaliacao';
import { colors, spacing, fontSize, radius } from '../../theme/colors';

export default function PerfilScreen() {
  const { user, atualizarPerfil, sair } = useAuth();
  const { checkins } = usePraias();
  const [editando, setEditando] = useState(false);

  const [nome, setNome] = useState(user?.nome ?? '');
  const [idade, setIdade] = useState(user?.idade ? String(user.idade) : '');
  const [cidade, setCidade] = useState(user?.cidade ?? '');
  const [bio, setBio] = useState(user?.bio ?? '');
  const [interesses, setInteresses] = useState(user?.interesses ?? []);

  function alternarInteresse(tag) {
    setInteresses((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  async function salvar() {
    await atualizarPerfil({
      nome: nome.trim(),
      idade: idade ? Number(idade) : null,
      cidade: cidade.trim(),
      bio: bio.trim(),
      interesses,
    });
    setEditando(false);
  }

  if (!user) return null;

  const meusCheckins = checkins.filter((c) => c.usuarioId === user.id).slice(0, 5);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: spacing.xxl }}>
      <View style={styles.capa}>
        {user.fotos?.[0] ? (
          <Image source={{ uri: user.fotos[0] }} style={styles.capaFoto} />
        ) : (
          <View style={styles.capaFallback}>
            <Text style={styles.capaFallbackTexto}>{user.nome?.[0] ?? '?'}</Text>
          </View>
        )}
      </View>

      <View style={styles.corpo}>
        {!editando ? (
          <>
            <Text style={styles.nome}>
              {user.nome}
              {user.idade ? `, ${user.idade}` : ''}
            </Text>
            {!!user.cidade && <Text style={styles.cidade}>📍 {user.cidade}</Text>}
            {!!user.bio && <Text style={styles.bio}>{user.bio}</Text>}

            {user.interesses?.length > 0 && (
              <View style={styles.tagsWrap}>
                {user.interesses.map((tag) => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagTexto}>{tag}</Text>
                  </View>
                ))}
              </View>
            )}

            {user.fotos?.length > 1 && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: spacing.md }}>
                {user.fotos.slice(1).map((url) => (
                  <Image key={url} source={{ uri: url }} style={styles.fotoMini} />
                ))}
              </ScrollView>
            )}

            <AppButton label="Editar perfil" variant="secondary" onPress={() => setEditando(true)} style={{ marginTop: spacing.lg }} />
          </>
        ) : (
          <>
            <AppTextField label="Nome" value={nome} onChangeText={setNome} />
            <AppTextField label="Idade" keyboardType="numeric" value={idade} onChangeText={setIdade} />
            <AppTextField label="Cidade" value={cidade} onChangeText={setCidade} />
            <AppTextField label="Bio" value={bio} onChangeText={setBio} multiline style={{ height: 80, textAlignVertical: 'top' }} />
            <Text style={styles.label}>Interesses</Text>
            <ChipGroup options={OPCOES_INTERESSES} selected={interesses} onToggle={alternarInteresse} multi color={colors.oceanAccent} />
            <View style={styles.editButtonsRow}>
              <AppButton label="Cancelar" variant="ghost" onPress={() => setEditando(false)} style={{ flex: 1 }} />
              <AppButton label="Salvar" onPress={salvar} style={{ flex: 2 }} />
            </View>
          </>
        )}

        {meusCheckins.length > 0 && (
          <View style={{ marginTop: spacing.xl }}>
            <Text style={styles.label}>Seus últimos check-ins</Text>
            {meusCheckins.map((c) => {
              const praia = getPraiaPorId(c.praiaId);
              return (
                <View key={c.id} style={styles.checkinItem}>
                  <Text style={styles.checkinPraia}>{praia?.nome ?? 'Praia'}</Text>
                  <Text style={styles.checkinDetalhe}>
                    💧 {c.avaliacao.agua} · 👥 {c.avaliacao.lotacao}
                  </Text>
                </View>
              );
            })}
          </View>
        )}

        <AppButton label="Sair da conta" variant="secondary" onPress={sair} style={{ marginTop: spacing.xl }} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  capa: { height: 220, backgroundColor: colors.deepSea2 },
  capaFoto: { width: '100%', height: '100%' },
  capaFallback: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  capaFallbackTexto: { color: colors.white, fontSize: 48, fontWeight: '800' },
  corpo: { padding: spacing.lg },
  nome: { fontSize: fontSize.xl, fontWeight: '800', color: colors.ink },
  cidade: { color: colors.inkMuted, marginTop: 4 },
  bio: { color: colors.ink, marginTop: spacing.sm, lineHeight: 20 },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: spacing.md },
  tag: { backgroundColor: colors.surfaceMuted, borderRadius: radius.pill, paddingHorizontal: spacing.sm, paddingVertical: 4 },
  tagTexto: { fontSize: fontSize.xs, color: colors.deepSea2, fontWeight: '600' },
  fotoMini: { width: 80, height: 80, borderRadius: radius.sm, marginRight: spacing.sm },
  label: { fontSize: fontSize.sm, fontWeight: '700', color: colors.ink, marginBottom: spacing.sm },
  editButtonsRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  checkinItem: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm, padding: spacing.sm, marginBottom: spacing.xs },
  checkinPraia: { fontWeight: '700', color: colors.ink, fontSize: fontSize.sm },
  checkinDetalhe: { color: colors.inkMuted, fontSize: fontSize.xs, marginTop: 2 },
});
