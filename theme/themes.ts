import { AppTheme } from './AppTheme';

export type AppColors = typeof AppTheme.colors;
export type ThemeMode = 'dark' | 'light';

export const darkColors: AppColors = AppTheme.colors;

// Light mode: soft lavender daylight with electric blue and violet accents.
export const lightColors: AppColors = {
  primary: '#2563EB',
  primaryDark: '#4F46E5',
  primaryLight: '#93C5FD',
  secondary: '#7C3AED',
  accent: '#DB2777',
  background: '#F4F2FF',
  backgroundSecondary: '#ECE9FD',
  surface: '#FFFFFF',
  card: 'rgba(255,255,255,0.86)',
  overlay: 'rgba(24,18,54,0.42)',
  text: '#171233',
  textSecondary: '#4B4570',
  textMuted: '#726D93',
  textInverse: '#FFFFFF',
  border: 'rgba(91,80,170,0.18)',
  divider: 'rgba(91,80,170,0.12)',
  disabled: '#C9C5DE',
  placeholder: '#8A85A8',
  success: '#059669',
  error: '#DC2626',
  danger: '#DC2626',
  warning: '#B45309',
  info: '#2563EB',
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
  gradient: {
    primary: ['#2563EB', '#7C3AED'],
    secondary: ['#7C3AED', '#DB2777'],
    success: ['#059669', '#10B981'],
    info: ['#2563EB', '#22D3EE'],
    warning: ['#D97706', '#FBBF24'],
    danger: ['#DC2626', '#F97316'],
    dark: ['#2E2650', '#4C4478'],
  },
  glass: {
    light: 'rgba(255, 255, 255, 0.7)',
    medium: 'rgba(255, 255, 255, 0.85)',
    dark: 'rgba(23, 18, 51, 0.06)',
    border: 'rgba(91, 80, 170, 0.2)',
  },
  selection: {
    active: '#7C3AED',
    inactive: '#8A85A8',
  },
};

export function getColors(mode: ThemeMode): AppColors {
  return mode === 'light' ? lightColors : darkColors;
}
