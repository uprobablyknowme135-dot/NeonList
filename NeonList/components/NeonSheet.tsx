import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Theme } from '../theme/AppTheme';
import { useApp } from '../contexts/AppContext';
import { IconButton } from './ui';

export function NeonSheet({
  visible,
  onClose,
  title,
  subtitle,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const { colors } = useApp();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [mounted, setMounted] = useState(visible);
  const y = useRef(new Animated.Value(420)).current;

  useEffect(() => {
    if (visible) {
      setMounted(true);
      y.setValue(420);
      Animated.spring(y, {
        toValue: 0,
        useNativeDriver: true,
        friction: 11,
        tension: 70,
      }).start();
    } else {
      Keyboard.dismiss();
      Animated.timing(y, {
        toValue: 420,
        duration: 200,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) setMounted(false);
      });
    }
  }, [visible, y]);

  if (!mounted) return null;

  return (
    <View style={StyleSheet.absoluteFill}>
      <TouchableWithoutFeedback onPress={onClose} accessibilityLabel="Close panel">
        <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.overlay }]} />
      </TouchableWithoutFeedback>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.fill}
        pointerEvents="box-none"
      >
        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.backgroundSecondary,
              borderColor: colors.border,
              maxHeight: height * 0.88,
              paddingBottom: Math.max(insets.bottom, 16),
              transform: [{ translateY: y }],
            },
          ]}
        >
          <View style={[styles.handle, { backgroundColor: colors.textMuted }]} />
          <View style={styles.headerRow}>
            <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
              {title}
            </Text>
            <IconButton icon="close" onPress={onClose} label="Close" size={40} />
          </View>
          {subtitle ? (
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
          ) : null}
          <ScrollView
            style={styles.scroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {children}
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1,
    borderBottomWidth: 0,
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: -6 },
    elevation: 24,
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 4,
    borderRadius: 2,
    opacity: 0.6,
    marginBottom: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 4,
  },
  title: {
    flex: 1,
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: Theme.typography.fontSize.heading,
  },
  subtitle: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.md,
    lineHeight: 21,
    marginTop: 4,
    marginBottom: 8,
  },
  scroll: {
    flexGrow: 0,
    flexShrink: 1,
    marginTop: 10,
  },
  scrollContent: {
    gap: 14,
    paddingBottom: 12,
  },
});

export default NeonSheet;
