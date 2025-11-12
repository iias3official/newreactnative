// src/components/Badge.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius, textStyles } from '../theme';

export default function Badge({
  children,
  variant = 'primary',
  size = 'md',
  style
}) {
  const variantStyles = {
    primary: styles.primary,
    success: styles.success,
    warning: styles.warning,
    error: styles.error,
    info: styles.info,
  };

  const sizeStyles = {
    sm: styles.sm,
    md: styles.md,
    lg: styles.lg,
  };

  return (
    <View style={[
      styles.badge,
      variantStyles[variant],
      sizeStyles[size],
      style
    ]}>
      <Text style={[styles.text, sizeStyles[`${size}Text`]]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '600',
  },
  // Variants
  primary: {
    backgroundColor: colors.accent,
  },
  success: {
    backgroundColor: '#D1FAE5',
  },
  warning: {
    backgroundColor: '#FEF3C7',
  },
  error: {
    backgroundColor: '#FEE2E2',
  },
  info: {
    backgroundColor: '#DBEAFE',
  },
  // Sizes
  sm: {
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  md: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  lg: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  smText: {
    fontSize: 10,
    color: colors.textBody,
  },
  mdText: {
    fontSize: 12,
    color: colors.textBody,
  },
  lgText: {
    fontSize: 14,
    color: colors.textBody,
  },
});
