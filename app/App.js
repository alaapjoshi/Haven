import React from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CommunityMap from './CommunityMap';
import HomeScreen from './HomeScreen';
import { colors, type } from './theme';

const Tab = createMaterialBottomTabNavigator();
const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.accent,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
  },
};

export default function App() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Tab.Navigator
        activeColor={colors.accent}
        inactiveColor={colors.muted}
        activeIndicatorStyle={{ backgroundColor: colors.accentSoft }}
        barStyle={{ backgroundColor: colors.surface }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="home" color={color} size={type.icon} />
            ),
          }}
        />
        <Tab.Screen
          name="Community"
          component={CommunityMap}
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="account-multiple" color={color} size={type.icon} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
