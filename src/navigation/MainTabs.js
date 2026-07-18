import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { colors } from '../theme/colors';
import DescobrirStack from './DescobrirStack';
import MapaStack from './MapaStack';
import PerfilStack from './PerfilStack';

const Tab = createBottomTabNavigator();

function TabIcon({ emoji, focused }) {
  return <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>{emoji}</Text>;
}

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.oceanAccent,
        tabBarInactiveTintColor: colors.inkMuted,
        tabBarStyle: { backgroundColor: colors.deepSea1, borderTopColor: colors.deepSea2 },
      }}
    >
      <Tab.Screen
        name="DescobrirTab"
        component={DescobrirStack}
        options={{ title: 'Descobrir', tabBarIcon: ({ focused }) => <TabIcon emoji="🌊" focused={focused} /> }}
      />
      <Tab.Screen
        name="MapaTab"
        component={MapaStack}
        options={{ title: 'Mapa', tabBarIcon: ({ focused }) => <TabIcon emoji="🗺️" focused={focused} /> }}
      />
      <Tab.Screen
        name="PerfilTab"
        component={PerfilStack}
        options={{ title: 'Perfil', tabBarIcon: ({ focused }) => <TabIcon emoji="👤" focused={focused} /> }}
      />
    </Tab.Navigator>
  );
}
