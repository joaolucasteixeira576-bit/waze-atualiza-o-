import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { colors } from '../theme/colors';
import HomeScreen from '../screens/descobrir/HomeScreen';
import PraiaDetalheScreen from '../screens/descobrir/PraiaDetalheScreen';
import CheckinAvaliacaoScreen from '../screens/checkin/CheckinAvaliacaoScreen';
import CheckinPerguntasScreen from '../screens/checkin/CheckinPerguntasScreen';

const Stack = createStackNavigator();

export default function DescobrirStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.deepSea2 },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="Descobrir" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="PraiaDetalhe" component={PraiaDetalheScreen} options={{ title: '' }} />
      <Stack.Screen name="CheckinAvaliacao" component={CheckinAvaliacaoScreen} options={{ title: 'Avaliar praia' }} />
      <Stack.Screen name="CheckinPerguntas" component={CheckinPerguntasScreen} options={{ title: 'Quase lá!' }} />
    </Stack.Navigator>
  );
}
