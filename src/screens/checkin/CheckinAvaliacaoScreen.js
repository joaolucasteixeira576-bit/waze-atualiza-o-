import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import ChipGroup from '../../components/ChipGroup';
import AppTextField from '../../components/AppTextField';
import AppButton from '../../components/AppButton';
import { OPCOES_AGUA, OPCOES_LOTACAO, OPCOES_SEGURANCA } from '../../data/opcoesAvaliacao';
import { colors, spacing, fontSize, radius } from '../../theme/colors';

export default function CheckinAvaliacaoScreen({ route, navigation }) {
  const { praiaId } = route.params;

  const [agua, setAgua] = useState(null);
  const [lotacao, setLotacao] = useState(null);
  const [seguranca, setSeguranca] = useState(null);
  const [foto, setFoto] = useState('');
  const [comentario, setComentario] = useState('');
  const [erro, setErro] = useState('');

  function avancar() {
    if (!agua || !lotacao || !seguranca) {
      setErro('Selecione água, lotação e segurança para continuar.');
      return;
    }
    navigation.navigate('CheckinPerguntas', {
      praiaId,
      avaliacao: { agua, lotacao, seguranca, foto: foto.trim() || null, comentario: comentario.trim() },
    });
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>Como está a praia agora?</Text>

      <Text style={styles.label}>Qualidade da água</Text>
      <ChipGroup options={OPCOES_AGUA} selected={agua} onToggle={setAgua} color={colors.ratingGreat} />

      <Text style={styles.label}>Lotação</Text>
      <ChipGroup options={OPCOES_LOTACAO} selected={lotacao} onToggle={setLotacao} color={colors.deepSea2} />

      <Text style={styles.label}>Segurança</Text>
      <ChipGroup options={OPCOES_SEGURANCA} selected={seguranca} onToggle={setSeguranca} color={colors.oceanAccent} />

      <View style={styles.destaqueFoto}>
        <Text style={styles.destaqueTitulo}>📸 Adicione uma foto da praia</Text>
        <Text style={styles.destaqueTexto}>
          Check-ins com foto aparecem no topo da lista de pessoas online nesta praia — mais gente vai te ver!
        </Text>
        <AppTextField label="Link da foto (opcional)" placeholder="https://..." value={foto} onChangeText={setFoto} />
      </View>

      <AppTextField
        label="Comentário (opcional)"
        placeholder="Algo a mais que vale avisar?"
        value={comentario}
        onChangeText={setComentario}
        multiline
        style={styles.comentarioInput}
      />

      {!!erro && <Text style={styles.erro}>{erro}</Text>}

      <AppButton label="Próximo" onPress={avancar} style={{ marginTop: spacing.lg }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  conteudo: { padding: spacing.lg, paddingBottom: spacing.xxl },
  titulo: { fontSize: fontSize.lg, fontWeight: '800', color: colors.ink, marginBottom: spacing.md },
  label: { fontSize: fontSize.sm, fontWeight: '700', color: colors.ink, marginBottom: spacing.sm, marginTop: spacing.md },
  destaqueFoto: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  destaqueTitulo: { fontWeight: '700', color: colors.deepSea2, marginBottom: 4 },
  destaqueTexto: { fontSize: fontSize.xs, color: colors.inkMuted, marginBottom: spacing.sm, lineHeight: 16 },
  comentarioInput: { height: 80, textAlignVertical: 'top', paddingTop: 12 },
  erro: { color: colors.ratingBad, fontSize: fontSize.sm, marginTop: spacing.sm },
});
