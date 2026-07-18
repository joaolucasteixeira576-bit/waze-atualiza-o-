import React, { useState } from 'react';
import { View, Text, Modal, StyleSheet, Pressable, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import AppTextField from './AppTextField';
import AppButton from './AppButton';
import ChipGroup from './ChipGroup';
import { OPCOES_CATEGORIAS_PONTO } from '../data/opcoesAvaliacao';
import { colors, spacing, fontSize, radius } from '../theme/colors';

export default function NovoPontoModal({ visivel, coordenada, onCancelar, onConfirmar }) {
  const [nome, setNome] = useState('');
  const [cidade, setCidade] = useState('');
  const [foto, setFoto] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [erro, setErro] = useState('');

  function alternarCategoria(cat) {
    setCategorias((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  }

  function limparEFechar(callback) {
    setNome('');
    setCidade('');
    setFoto('');
    setCategorias([]);
    setErro('');
    callback?.();
  }

  function confirmar() {
    if (!nome.trim() || categorias.length === 0) {
      setErro('Dê um nome ao ponto e selecione ao menos uma categoria.');
      return;
    }
    onConfirmar({
      nome: nome.trim(),
      cidade: cidade.trim(),
      foto: foto.trim() || null,
      categorias,
    });
    limparEFechar();
  }

  return (
    <Modal visible={visivel} animationType="slide" transparent onRequestClose={() => limparEFechar(onCancelar)}>
      <View style={styles.fundo}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
          <View style={styles.folha}>
            <View style={styles.puxador} />
            <Text style={styles.titulo}>📍 Novo ponto no mapa</Text>
            {!!coordenada && (
              <Text style={styles.coordenadas}>
                {coordenada.latitude.toFixed(5)}, {coordenada.longitude.toFixed(5)}
              </Text>
            )}

            <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: spacing.sm }}>
              <AppTextField label="Nome do ponto" placeholder="Ex: Pesqueiro da Pedra Funda" value={nome} onChangeText={setNome} />
              <AppTextField label="Cidade (opcional)" placeholder="Ex: Anchieta" value={cidade} onChangeText={setCidade} />
              <AppTextField label="Foto (opcional, link)" placeholder="https://..." value={foto} onChangeText={setFoto} />

              <Text style={styles.label}>Categorias</Text>
              <ChipGroup options={OPCOES_CATEGORIAS_PONTO} selected={categorias} onToggle={alternarCategoria} multi color={colors.deepSea2} />

              {!!erro && <Text style={styles.erro}>{erro}</Text>}
            </ScrollView>

            <View style={styles.botoesRow}>
              <Pressable style={styles.botaoCancelar} onPress={() => limparEFechar(onCancelar)}>
                <Text style={styles.botaoCancelarTexto}>Cancelar</Text>
              </Pressable>
              <View style={{ flex: 2 }}>
                <AppButton label="Cadastrar ponto" onPress={confirmar} />
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, justifyContent: 'flex-end' },
  fundo: { flex: 1, backgroundColor: 'rgba(3,27,51,0.55)', justifyContent: 'flex-end' },
  folha: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: spacing.lg,
    maxHeight: '85%',
  },
  puxador: { width: 40, height: 4, borderRadius: 2, backgroundColor: colors.border, alignSelf: 'center', marginBottom: spacing.md },
  titulo: { fontSize: fontSize.lg, fontWeight: '800', color: colors.ink, textAlign: 'center' },
  coordenadas: { fontSize: fontSize.xs, color: colors.inkMuted, textAlign: 'center', marginTop: 2, marginBottom: spacing.sm },
  label: { fontSize: fontSize.sm, fontWeight: '700', color: colors.ink, marginBottom: spacing.sm },
  erro: { color: colors.ratingBad, fontSize: fontSize.sm, marginTop: spacing.sm },
  botoesRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md, alignItems: 'stretch' },
  botaoCancelar: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border },
  botaoCancelarTexto: { color: colors.inkMuted, fontWeight: '700' },
});
