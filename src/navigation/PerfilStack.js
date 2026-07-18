import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { colors } from '../theme/colors';
import PerfilScreen from '../screens/perfil/PerfilScreen';

const Stack = createStackNavigator();

export default function PerfilStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.deepSea2 },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="Perfil" component={PerfilScreen} options={{ title: 'Meu perfil' }} />
    </Stack.Navigator>
  );
}
