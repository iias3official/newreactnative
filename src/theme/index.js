// AstroWisdom Design System Theme
// Central source of truth for all design tokens

export const colors = {
  // Primary
  primary: '#FFFFFF',
  background: '#FFFFFF',

  // Secondary
  secondary: '#000000',
  text: '#000000',

  // Accent
  accent: '#FECACA',
  accentLight: '#FED7D7',

  // Backgrounds
  backgroundMuted: '#F7F7F7',

  // Borders
  border: '#E5E5E5',
  borderLight: '#F1F1F1',

  // Status
  error: '#E84A3C',
  success: '#10B981',
  warning: '#F59E0B',

  // Text variations
  textPrimary: '#000000',
  textSecondary: '#222222',
  textBody: '#222222',
  textCaption: '#555555',
  textMuted: '#9E9E9E',
  textDisabled: '#9E9E9E',

  // Icon colors
  iconActive: '#FECACA',
  iconInactive: '#9E9EA2',
  iconDisabled: '#E5E5E5',
};

export const typography = {
  // Font families
  fontFamily: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semibold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
  },

  // Font sizes
  fontSize: {
    h1: 28,
    h2: 20,
    body: 16,
    caption: 13,
    small: 12,
  },

  // Font weights
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },

  // Line heights
  lineHeight: {
    tight: 1.25,
    normal: 1.4,
    relaxed: 1.5,
  },

  // Letter spacing
  letterSpacing: {
    normal: 0,
    wide: 0.2,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

export const shadows = {
  // iOS shadows
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  button: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  header: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
  },

  // Android elevation
  elevation: {
    card: 3,
    button: 2,
    header: 1,
    modal: 6,
  },
};

export const animations = {
  duration: {
    fast: 200,
    normal: 250,
    slow: 300,
  },
  easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  scale: {
    press: 0.98,
    normal: 1.0,
  },
};

export const layout = {
  // Standard padding/margin
  horizontalPadding: 24,
  cardPadding: 16,

  // Component sizes
  buttonHeight: 52,
  buttonHeightSmall: 48,
  inputHeight: 48,
  headerHeight: 64,
  tabBarHeight: 76,

  // Tap targets
  minTapSize: 44,

  // Icon sizes
  iconSm: 20,
  iconMd: 24,
  iconLg: 32,
  iconXl: 48,
};

// Pre-composed text styles
export const textStyles = {
  h1: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    lineHeight: typography.fontSize.h1 * typography.lineHeight.tight,
  },
  h2: {
    fontSize: typography.fontSize.h2,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    lineHeight: typography.fontSize.h2 * typography.lineHeight.normal,
  },
  body: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.regular,
    color: colors.textBody,
    lineHeight: typography.fontSize.body * typography.lineHeight.relaxed,
  },
  caption: {
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.regular,
    color: colors.textCaption,
    lineHeight: typography.fontSize.caption * typography.lineHeight.normal,
  },
};

export default {
  colors,
  typography,
  spacing,
  radius,
  shadows,
  animations,
  layout,
  textStyles,
};
