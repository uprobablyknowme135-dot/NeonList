import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { Image } from 'expo-image';
import { useNavigation } from '@react-navigation/native';
import { Theme } from '../theme/AppTheme';
import { DEFAULT_APP_NAME, useApp } from '../contexts/AppContext';
import { AppBackground } from '../components/AppBackground';
import { IconButton, Pill } from '../components/ui';

const LOGO_URI = 'https://snappai.co/api/v3/apps/1795371647546-73xm8a/icon?size=512';

function ThemeSwitch() {
  const { colors, themeMode, setThemeMode } = useApp();
  const position = useRef(new Animated.Value(themeMode === 'light' ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(position, {
      toValue: themeMode === 'light' ? 1 : 0,
      useNativeDriver: true,
      friction: 9,
      tension: 80,
    }).start();
  }, [themeMode, position]);

  const translateX = position.interpolate({ inputRange: [0, 1], outputRange: [0, 86] });

  return (
    <View
      style={[
        styles.themeTrack,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <Animated.View style={[styles.themeThumb, { transform: [{ translateX }] }]}>
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.themeThumbFill}
        />
      </Animated.View>
      <TouchableOpacity
        style={styles.themeOption}
        onPress={() => setThemeMode('dark')}
        accessibilityRole="button"
        accessibilityState={{ selected: themeMode === 'dark' }}
        accessibilityLabel="Use dark theme"
      >
        <Ionicons
          name="moon"
          size={16}
          color={themeMode === 'dark' ? '#FFFFFF' : colors.textSecondary}
        />
        <Text
          style={[
            styles.themeOptionLabel,
            { color: themeMode === 'dark' ? '#FFFFFF' : colors.textSecondary },
          ]}
        >
          Dark
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.themeOption}
        onPress={() => setThemeMode('light')}
        accessibilityRole="button"
        accessibilityState={{ selected: themeMode === 'light' }}
        accessibilityLabel="Use light theme"
      >
        <Ionicons
          name="sunny"
          size={16}
          color={themeMode === 'light' ? '#FFFFFF' : colors.textSecondary}
        />
        <Text
          style={[
            styles.themeOptionLabel,
            { color: themeMode === 'light' ? '#FFFFFF' : colors.textSecondary },
          ]}
        >
          Light
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default function SettingsPage() {
  const navigation = useNavigation<any>();
  const { width } = useWindowDimensions();
  const {
    appName,
    setAppName,
    colors,
    lists,
    storageError,
    clearAllData,
    themeMode,
  } = useApp();

  const [draftName, setDraftName] = useState(appName);
  const [nameError, setNameError] = useState('');

  const horizontalPadding = width >= 720 ? Theme.spacing.xl : Theme.spacing.lg;
  const itemCount = lists.reduce((sum, list) => sum + list.items.length, 0);

  const handleNameChange = (text: string) => {
    setDraftName(text);
    if (text.trim()) {
      setNameError('');
      setAppName(text.trim());
    } else {
      setNameError('Your app needs a name. Type one to keep the change.');
    }
  };

  const handleNameBlur = () => {
    if (!draftName.trim()) {
      setDraftName(appName);
      setNameError('');
    }
  };

  const confirmClear = () => {
    Alert.alert(
      'Clear all data?',
      `Every list, item and preference on this device will be removed, including your app name. This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear everything',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            setDraftName(DEFAULT_APP_NAME);
            setNameError('');
          },
        },
      ]
    );
  };

  return (
    <AppBackground>
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
        <View style={[styles.header, { paddingHorizontal: horizontalPadding }]}>
          <View style={styles.headerInner}>
            <IconButton icon="arrow-back" onPress={() => navigation.goBack()} label="Go back" />
            <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
          </View>
        </View>

        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.scrollContent,
              {
                paddingHorizontal: horizontalPadding,
                paddingBottom: Theme.spacing.xxl,
              },
            ]}
          >
            <View style={styles.container}>
              <View
                style={[
                  styles.card,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    shadowColor: colors.primary,
                  },
                ]}
              >
                <LinearGradient
                  pointerEvents="none"
                  colors={[`${colors.primary}20`, 'transparent', `${colors.secondary}16`]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={StyleSheet.absoluteFill}
                />
                <View style={styles.identityRow}>
                  <Image
                    source={{ uri: LOGO_URI }}
                    contentFit="cover"
                    style={[styles.logo, { borderColor: colors.border }]}
                  />
                  <View style={styles.identityText}>
                    <Text style={[styles.identityName, { color: colors.text }]} numberOfLines={2}>
                      {appName}
                    </Text>
                    <Text style={[styles.identityMeta, { color: colors.textSecondary }]}>
                      {lists.length} {lists.length === 1 ? 'list' : 'lists'} · {itemCount}{' '}
                      {itemCount === 1 ? 'item' : 'items'} saved
                    </Text>
                  </View>
                </View>

                <View style={styles.nameField}>
                  <View style={styles.nameLabelRow}>
                    <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                      App name
                    </Text>
                    <Text style={[styles.autoSaveHint, { color: colors.textMuted }]}>
                      Saves automatically
                    </Text>
                  </View>
                  <TextInput
                    value={draftName}
                    onChangeText={handleNameChange}
                    onBlur={handleNameBlur}
                    onSubmitEditing={handleNameBlur}
                    placeholder="Name your app"
                    placeholderTextColor={colors.placeholder}
                    maxLength={30}
                    returnKeyType="done"
                    accessibilityLabel="App name"
                    style={[
                      styles.nameInput,
                      {
                        color: colors.text,
                        backgroundColor: colors.surface,
                        borderColor: nameError ? colors.error : colors.border,
                      },
                    ]}
                  />
                  {nameError ? (
                    <Text style={[styles.errorText, { color: colors.error }]}>{nameError}</Text>
                  ) : (
                    <Text style={[styles.helperText, { color: colors.textMuted }]}>
                      This name shows on your home screen. You can change it whenever you like.
                    </Text>
                  )}
                </View>
              </View>

              {storageError ? (
                <View
                  style={[
                    styles.errorBanner,
                    { backgroundColor: `${colors.warning}18`, borderColor: `${colors.warning}55` },
                  ]}
                >
                  <Ionicons name="warning-outline" size={18} color={colors.warning} />
                  <Text style={[styles.errorBannerText, { color: colors.text }]}>
                    {storageError}
                  </Text>
                </View>
              ) : null}

              <View
                style={[
                  styles.card,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <View style={styles.cardHeading}>
                  <View
                    style={[
                      styles.cardIcon,
                      { backgroundColor: `${colors.primary}20`, borderColor: `${colors.primary}45` },
                    ]}
                  >
                    <Ionicons name="color-palette-outline" size={18} color={colors.primary} />
                  </View>
                  <View style={styles.cardHeadingText}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>Appearance</Text>
                    <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>
                      {themeMode === 'dark'
                        ? 'Deep violet night with electric glow.'
                        : 'Soft lavender daylight with crisp contrast.'}
                    </Text>
                  </View>
                </View>
                <ThemeSwitch />
              </View>

              <View
                style={[
                  styles.card,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <View style={styles.cardHeading}>
                  <View
                    style={[
                      styles.cardIcon,
                      {
                        backgroundColor: `${colors.secondary}20`,
                        borderColor: `${colors.secondary}45`,
                      },
                    ]}
                  >
                    <Ionicons name="people-outline" size={18} color={colors.secondary} />
                  </View>
                  <View style={styles.cardHeadingText}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>Sharing</Text>
                    <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>
                      Send any list from its detail screen.
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={[
                    styles.linkRow,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                  ]}
                  onPress={() => navigation.navigate('Collaboration')}
                  accessibilityRole="button"
                  accessibilityLabel="Collaborative sharing, coming soon"
                >
                  <Ionicons name="sync-outline" size={19} color={colors.primary} />
                  <View style={styles.linkText}>
                    <Text style={[styles.linkLabel, { color: colors.text }]}>
                      Collaborative sharing
                    </Text>
                    <Text style={[styles.linkSub, { color: colors.textMuted }]} numberOfLines={2}>
                      Edit the same list live with other people.
                    </Text>
                  </View>
                  <Pill label="Soon" />
                  <Ionicons name="chevron-forward" size={17} color={colors.textMuted} />
                </TouchableOpacity>
              </View>

              <View
                style={[
                  styles.card,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <View style={styles.cardHeading}>
                  <View
                    style={[
                      styles.cardIcon,
                      { backgroundColor: `${colors.warning}20`, borderColor: `${colors.warning}45` },
                    ]}
                  >
                    <Ionicons name="server-outline" size={18} color={colors.warning} />
                  </View>
                  <View style={styles.cardHeadingText}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>Your data</Text>
                    <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>
                      Lists are stored on this device and saved after every change.
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={[
                    styles.linkRow,
                    { backgroundColor: `${colors.error}10`, borderColor: `${colors.error}40` },
                  ]}
                  onPress={confirmClear}
                  accessibilityRole="button"
                  accessibilityLabel="Clear all data"
                >
                  <Ionicons name="trash-outline" size={19} color={colors.error} />
                  <View style={styles.linkText}>
                    <Text style={[styles.linkLabel, { color: colors.error }]}>
                      Clear all data
                    </Text>
                    <Text style={[styles.linkSub, { color: colors.textMuted }]} numberOfLines={2}>
                      Remove every list and reset your preferences.
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={17} color={colors.textMuted} />
                </TouchableOpacity>
              </View>

              <View
                style={[
                  styles.card,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <View style={styles.cardHeading}>
                  <View
                    style={[
                      styles.cardIcon,
                      { backgroundColor: `${colors.info}20`, borderColor: `${colors.info}45` },
                    ]}
                  >
                    <Ionicons name="information-circle-outline" size={18} color={colors.info} />
                  </View>
                  <View style={styles.cardHeadingText}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>About</Text>
                    <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>
                      A focused shopping companion.
                    </Text>
                  </View>
                </View>
                <View style={[styles.aboutRow, { borderColor: colors.divider }]}>
                  <Text style={[styles.aboutLabel, { color: colors.textSecondary }]}>App</Text>
                  <Text style={[styles.aboutValue, { color: colors.text }]} numberOfLines={1}>
                    {appName}
                  </Text>
                </View>
                <View style={[styles.aboutRow, { borderColor: colors.divider }]}>
                  <Text style={[styles.aboutLabel, { color: colors.textSecondary }]}>Version</Text>
                  <Text style={[styles.aboutValue, { color: colors.text }]}>1.0.0</Text>
                </View>
                <View style={[styles.aboutRow, styles.aboutRowLast]}>
                  <Text style={[styles.aboutLabel, { color: colors.textSecondary }]}>Storage</Text>
                  <Text style={[styles.aboutValue, { color: colors.text }]} numberOfLines={1}>
                    On this device
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  header: {
    paddingTop: Theme.spacing.sm,
    paddingBottom: Theme.spacing.sm,
  },
  headerInner: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  headerTitle: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: 28,
    letterSpacing: -0.3,
    flexShrink: 1,
  },
  scrollContent: {
    paddingTop: Theme.spacing.sm,
  },
  container: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    gap: Theme.spacing.md,
  },
  card: {
    borderRadius: Theme.borderRadius.xl,
    borderWidth: 1,
    padding: Theme.spacing.lg,
    overflow: 'hidden',
    gap: Theme.spacing.md,
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 18,
    borderWidth: 1,
  },
  identityText: {
    flex: 1,
    gap: 3,
  },
  identityName: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: 24,
    lineHeight: 28,
  },
  identityMeta: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.md,
    lineHeight: 19,
  },
  nameField: {
    gap: 8,
  },
  nameLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  fieldLabel: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.md,
  },
  autoSaveHint: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.sm,
  },
  nameInput: {
    borderWidth: 1,
    borderRadius: Theme.borderRadius.md,
    minHeight: 52,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.lg,
  },
  helperText: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.sm,
    lineHeight: 18,
  },
  errorText: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.sm,
    lineHeight: 18,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    padding: Theme.spacing.md,
  },
  errorBannerText: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.md,
    flex: 1,
    lineHeight: 20,
  },
  cardHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeadingText: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontFamily: Theme.typography.fontFamily.bodyBold,
    fontSize: Theme.typography.fontSize.lg,
  },
  cardSubtitle: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.md,
    lineHeight: 19,
  },
  themeTrack: {
    width: 180,
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    padding: 4,
    flexDirection: 'row',
    alignSelf: 'center',
    overflow: 'hidden',
  },
  themeThumb: {
    position: 'absolute',
    top: 4,
    left: 4,
    width: 86,
    height: 44,
    borderRadius: 12,
    overflow: 'hidden',
  },
  themeThumbFill: {
    flex: 1,
  },
  themeOption: {
    width: 86,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  themeOptionLabel: {
    fontFamily: Theme.typography.fontFamily.bodyBold,
    fontSize: Theme.typography.fontSize.md,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: Theme.borderRadius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 54,
  },
  linkText: {
    flex: 1,
    gap: 2,
  },
  linkLabel: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.lg,
  },
  linkSub: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.sm,
    lineHeight: 17,
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  aboutRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  aboutLabel: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.md,
  },
  aboutValue: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.md,
    flexShrink: 1,
    textAlign: 'right',
  },
});
