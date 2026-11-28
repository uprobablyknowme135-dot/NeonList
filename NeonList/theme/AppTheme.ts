// This file contains ONLY theme definitions - no imports, no logic

export const Theme = {
  colors: {
    // TODO: Customize based on app purpose
    //
    // ⚠️ SEMANTIC PALETTE — these MUST stay flat color STRINGS (never nested objects).
    // Generated code frequently writes `color: AppTheme.colors.text` directly, so if
    // `text` were an object the app would crash with "Failed to load app component".
    // Customize the hex values for your app, but keep every key below a string.
    primary: '#3B82F6',
    primaryDark: '#6A5AF0',
    primaryLight: '#B7ADFF',
    secondary: '#A855F7',
    accent: '#FF7AB8',
    // Backgrounds & surfaces
    background: '#0D0B1E',
    backgroundSecondary: '#15122B',
    surface: '#1B1735',
    card: 'rgba(255,255,255,0.06)',
    overlay: 'rgba(0,0,0,0.5)',
    // Text (flat strings — also expose *Secondary/*Muted variants the AI commonly uses)
    text: '#F5F3FF',
    textSecondary: '#BDB6E0',
    textMuted: '#8079A8',
    textInverse: '#0D0B1E',
    // Lines & states
    border: 'rgba(255,255,255,0.12)',
    divider: 'rgba(255,255,255,0.08)',
    disabled: '#3A3560',
    placeholder: '#8079A8',
    // Status colors
    success: '#22C55E',
    error: '#EF4444',
    danger: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
    // Neutrals
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
    // Modern gradient presets for premium look
    gradient: {
      // Must be a 2+ color ARRAY — LinearGradient calls colors.map(), so an empty
      // string crashed apps with "Cannot read property 'map' of undefined".
      primary: ['#667eea', '#764ba2'],
      secondary: ['#f093fb', '#f5576c'],
      success: ['#11998e', '#38ef7d'],
      info: ['#4facfe', '#00f2fe'],
      warning: ['#fa709a', '#fee140'],
      danger: ['#ee0979', '#ff6a00'],
      dark: ['#232526', '#414345'],
    },
    // Glassmorphism colors
    glass: {
      light: 'rgba(255, 255, 255, 0.1)',
      medium: 'rgba(255, 255, 255, 0.2)',
      dark: 'rgba(0, 0, 0, 0.1)',
      border: 'rgba(255, 255, 255, 0.18)',
    },
    // Tab bar / selection states (for navigation)
    selection: {
      active: '#B7ADFF', // iOS default blue
      inactive: '#8079A8', // iOS default gray
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  borderRadius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    full: 9999,
  },
  // Modern elevation system (shadows & depth)
  elevation: {
    none: {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    xs: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 6,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 12,
    },
    xl: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.25,
      shadowRadius: 24,
      elevation: 18,
    },
  },
  typography: {
    // The app's own fonts (theme/fonts.tsx loads them). The weight is in the family: never add fontWeight to them.
    fontFamily: {
      heading: 'snapp-Outfit-700',
      body: 'snapp-Outfit-400',
      bodyMedium: 'snapp-Outfit-500',
      bodyBold: 'snapp-Outfit-700',
    },
    fontSize: {
      xs: 10,
      sm: 12,
      md: 14,
      regular: 14,
      lg: 16,
      xl: 18,
      xxl: 20,
      title: 20,
      heading: 24,
      display: 28,
    },
    fontWeight: {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  // Alias for backward compatibility with generated code
  fontSizes: {
    small: 12,
    regular: 14,
    medium: 16,
    large: 18,
    xlarge: 20,
  },
  // Animation timing constants
  animation: {
    fast: 150,
    normal: 300,
    slow: 500,
    verySlow: 800,
  },
  // Opacity levels for consistent alpha values
  opacity: {
    disabled: 0.4,
    hover: 0.8,
    pressed: 0.6,
    overlay: 0.5,
  },
};

export const AppTheme = Theme;
