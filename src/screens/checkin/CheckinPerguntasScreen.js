import React, { useState } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { usePraias } from '../../context/PraiasContext';
import YesNoQuestion from '../../components/YesNoQuestion';
import AppButton from '../../components/AppButton';
import { colors, spacing, fontSize } from '../../theme/colors';

export default function CheckinPerguntasScreen({ route, navigation }) {
  const { praiaId, avaliacao } = route.params;
  const { user } = useAuth();
  const { fazerCheckin } = usePraias();

  const [socializar, setSocializar] = useState(null);
  const [aproximar, setAproximar] = useState(null);
  const [aparecerOnline, setAparecerOnline] = useState(null);

  const podeConcluir = socializar !== null && aproximar !== null && aparecerOnline !== null;

  function concluir() {
    fazerCheckin({
      praiaId,
      usuario: user,
      avaliacao,
      social: { socializar, aproximar, aparecerOnline },
    });
    // Navega de volta pro detalhe da praia (o React Navigation reaproveita
    // a tela já existente na pilha, então funciona como um "voltar").
    navigation.navigate('PraiaDetalhe', { praiaId });
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>Só mais um passo 👋</Text>
      <Text style={styles.subtitulo}>Isso ajuda a conectar você com outras pessoas na praia.</Text>

      <YesNoQuestion pergunta="Você está afim de socializar hoje?" valor={socializar} onChange={setSocializar} />
      <YesNoQuestion pergunta="Alguém que te veja pode se aproximar pra puxar papo?" valor={aproximar} onChange={setAproximar} />
      <YesNoQuestion pergunta="Quer aparecer online para outras pessoas nesta praia?" valor={aparecerOnline} onChange={setAparecerOnline} />

      <AppButton label="Concluir check-in" onPress={concluir} disabled={!podeConcluir} style={{ marginTop: spacing.md }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  conteudo: { padding: spacing.lg, paddingBottom: spacing.xxl },
  titulo: { fontSize: fontSize.lg, fontWeight: '800', color: colors.ink, marginBottom: 4 },
  subtitulo: { fontSize: fontSize.sm, color: colors.inkMuted, marginBottom: spacing.lg },
});
