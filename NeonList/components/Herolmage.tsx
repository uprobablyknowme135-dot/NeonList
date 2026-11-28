import React from 'react';
import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { Theme } from '../theme/AppTheme';

/**
 * A picture with text on it. Dark layers sit under the text, so it stays readable on any photo
 * (white text straight on a pale photo disappears). Plain views, not a gradient: they look the same
 * on the phone, in the web preview and in the built app.
 */
export default function HeroImage({
  uri,
  title,
  subtitle,
  height = 200,
  radius = 20,
  style,
  children,
}: {
  uri: string;
  title?: string;
  subtitle?: string;
  height?: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}) {
  const fonts = (Theme.typography as any).fontFamily || {};
  const hasText = !!(title || subtitle || children);
  return (
    <View style={[{ height, borderRadius: radius, overflow: 'hidden', backgroundColor: Theme.colors.backgroundSecondary }, style]}>
      <Image source={{ uri }} contentFit="cover" style={StyleSheet.absoluteFill} />
      {hasText ? (
        <>
          <View style={[StyleSheet.absoluteFill, styles.shade]} />
          <View style={styles.textArea}>
            {title ? <Text style={[styles.title, fonts.heading ? { fontFamily: fonts.heading } : { fontWeight: '700' }]} numberOfLines={2}>{title}</Text> : null}
            {subtitle ? <Text style={[styles.subtitle, fonts.body ? { fontFamily: fonts.body } : null]} numberOfLines={2}>{subtitle}</Text> : null}
            {children}
          </View>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  shade: { backgroundColor: 'rgba(0,0,0,0.22)' },
  textArea: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 16, backgroundColor: 'rgba(0,0,0,0.38)' },
  title: { color: '#FFFFFF', fontSize: 24 },
  subtitle: { color: 'rgba(255,255,255,0.92)', fontSize: 15, marginTop: 4 },
});
