import React from 'react';
import { StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useApp } from '../contexts/AppContext';

const DARK_GRADIENT = ['#191138', '#0D0B1E', '#160C30'];
const LIGHT_GRADIENT = ['#FCFBFF', '#ECE8FE', '#F4F1FF'];

export function AppBackground({ children }: { children: React.ReactNode }) {
  const { colors, themeMode } = useApp();
  const dark = themeMode === 'dark';
  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={dark ? DARK_GRADIENT : LIGHT_GRADIENT}
        style={StyleSheet.absoluteFill}
      />
      <View
        pointerEvents="none"
        style={[
          styles.blob,
          {
            backgroundColor: colors.primary,
            opacity: dark ? 0.2 : 0.14,
            top: -120,
            right: -90,
          },
        ]}
      />
      <View
        pointerEvents="none"
        style={[
          styles.blob,
          {
            backgroundColor: colors.secondary,
            opacity: dark ? 0.17 : 0.12,
            bottom: -140,
            left: -110,
          },
        ]}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
  },
});

export default AppBackground;
