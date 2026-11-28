import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppFonts } from './theme/fonts';
import { AppProvider, useApp } from './contexts/AppContext';
import ListsHomePage from './screens/ListsHomePage';
import ListDetailPage from './screens/ListDetailPage';
import SettingsPage from './screens/SettingsPage';
import CollaborationPage from './screens/CollaborationPage';

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const { colors, themeMode } = useApp();
  const navTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.backgroundSecondary,
      text: colors.text,
      border: colors.border,
      notification: colors.secondary,
    },
  };

  return (
    <>
      <StatusBar
        barStyle={themeMode === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <NavigationContainer theme={navTheme}>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="Home" component={ListsHomePage} />
          <Stack.Screen name="ListDetail" component={ListDetailPage} />
          <Stack.Screen name="Settings" component={SettingsPage} />
          <Stack.Screen name="Collaboration" component={CollaborationPage} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppFonts>
        <AppProvider>
          <RootNavigator />
        </AppProvider>
      </AppFonts>
    </SafeAreaProvider>
  );
}
