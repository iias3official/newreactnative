// src/components/ZodiacIcon.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';

const zodiacSymbols = {
  aries: '♈',
  taurus: '♉',
  gemini: '♊',
  cancer: '♋',
  leo: '♌',
  virgo: '♍',
  libra: '♎',
  scorpio: '♏',
  sagittarius: '♐',
  capricorn: '♑',
  aquarius: '♒',
  pisces: '♓',
};

export default function ZodiacIcon({
  sign,
  size = 48,
  color = colors.accent,
  backgroundColor = colors.backgroundMuted,
  style
}) {
  const signLower = sign.toLowerCase();
  const symbol = zodiacSymbols[signLower] || '★';

  return (
    <View style={[
      styles.container,
      {
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor
      },
      style
    ]}>
      <Text style={[styles.symbol, { fontSize: size * 0.5, color }]}>
        {symbol}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: {
    fontWeight: 'bold',
  },
});
