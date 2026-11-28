import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { Theme } from '../theme/AppTheme';
import { useApp } from '../contexts/AppContext';

type IconName = keyof typeof Ionicons.glyphMap;

export function IconButton({
  icon,
  onPress,
  label,
  size = 44,
  tint,
}: {
  icon: IconName;
  onPress: () => void;
  label: string;
  size?: number;
  tint?: string;
}) {
  const { colors } = useApp();
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
      style={[
        styles.iconButton,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <Ionicons name={icon} size={Math.round(size * 0.48)} color={tint ?? colors.text} />
    </TouchableOpacity>
  );
}

export function GlowButton({
  label,
  onPress,
  icon,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}: {
  label: string;
  onPress: () => void;
  icon?: IconName;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
}) {
  const { colors } = useApp();
  const isPrimary = variant === 'primary';
  const isDanger = variant === 'danger';
  const textColor = isPrimary ? '#FFFFFF' : isDanger ? colors.error : colors.text;
  const content = (
    <>
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : icon ? (
        <Ionicons name={icon} size={19} color={textColor} />
      ) : null}
      <Text style={[styles.buttonLabel, { color: textColor }]} numberOfLines={2}>
        {label}
      </Text>
    </>
  );

  if (isPrimary) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={[
          styles.buttonShell,
          {
            opacity: disabled ? 0.5 : 1,
            shadowColor: colors.secondary,
          },
          style,
        ]}
      >
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.buttonInner}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[
        styles.buttonShell,
        styles.buttonInner,
        {
          backgroundColor: isDanger ? `${colors.error}18` : colors.surface,
          borderColor: isDanger ? `${colors.error}55` : colors.border,
          borderWidth: 1,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {content}
    </TouchableOpacity>
  );
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  autoFocus,
  maxLength,
  prefix,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: TextInputProps['keyboardType'];
  autoFocus?: boolean;
  maxLength?: number;
  prefix?: string;
}) {
  const { colors } = useApp();
  return (
    <View style={styles.field}>
      <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>{label}</Text>
      <View
        style={[
          styles.inputWrap,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        {prefix ? (
          <Text style={[styles.prefix, { color: colors.textMuted }]}>{prefix}</Text>
        ) : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.placeholder}
          keyboardType={keyboardType}
          autoFocus={autoFocus}
          maxLength={maxLength}
          accessibilityLabel={label}
          style={[styles.input, { color: colors.text }]}
        />
      </View>
    </View>
  );
}

export function ProgressBar({
  progress,
  height = 8,
  muted = false,
}: {
  progress: number;
  height?: number;
  muted?: boolean;
}) {
  const { colors } = useApp();
  const pct = Math.max(0, Math.min(1, progress));
  return (
    <View
      style={[
        styles.progressTrack,
        { height, borderRadius: height / 2, backgroundColor: colors.divider },
      ]}
    >
      {pct > 0 ? (
        <View style={{ width: `${pct * 100}%`, height, borderRadius: height / 2, overflow: 'hidden' }}>
          <LinearGradient
            colors={muted ? [colors.success, colors.info] : [colors.primary, colors.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ flex: 1 }}
          />
        </View>
      ) : null}
    </View>
  );
}

export function Pill({
  label,
  icon,
  tone = 'neutral',
}: {
  label: string;
  icon?: IconName;
  tone?: 'neutral' | 'success' | 'danger';
}) {
  const { colors } = useApp();
  const tint =
    tone === 'success' ? colors.success : tone === 'danger' ? colors.error : colors.textSecondary;
  return (
    <View
      style={[
        styles.pill,
        {
          backgroundColor: tone === 'neutral' ? colors.card : `${tint}1A`,
          borderColor: tone === 'neutral' ? colors.border : `${tint}44`,
        },
      ]}
    >
      {icon ? <Ionicons name={icon} size={13} color={tint} /> : null}
      <Text style={[styles.pillLabel, { color: tint }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

export const ui = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionLabel: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.sm,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
});

const styles = StyleSheet.create({
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  buttonShell: {
    borderRadius: Theme.borderRadius.lg,
    shadowOpacity: 0.36,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  buttonInner: {
    minHeight: 52,
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: 14,
    borderRadius: Theme.borderRadius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonLabel: {
    fontFamily: Theme.typography.fontFamily.bodyBold,
    fontSize: Theme.typography.fontSize.lg,
    flexShrink: 1,
    textAlign: 'center',
  },
  field: {
    gap: 8,
  },
  fieldLabel: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.md,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: Theme.borderRadius.md,
    paddingHorizontal: 14,
    minHeight: 52,
  },
  prefix: {
    fontFamily: Theme.typography.fontFamily.bodyBold,
    fontSize: Theme.typography.fontSize.lg,
    marginRight: 6,
  },
  input: {
    flex: 1,
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.lg,
    paddingVertical: 12,
  },
  progressTrack: {
    width: '100%',
    overflow: 'hidden',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: Theme.borderRadius.full,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    flexShrink: 1,
  },
  pillLabel: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.sm,
    flexShrink: 1,
  },
});
