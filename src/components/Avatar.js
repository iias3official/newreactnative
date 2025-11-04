// src/components/Avatar.js
import React from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';
import { colors, radius } from '../theme';

export default function Avatar({
  source,
  size = 64,
  initials,
  style
}) {
  const avatarStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  return (
    <View style={[styles.container, avatarStyle, style]}>
      {source ? (
        <Image source={source} style={[styles.image, avatarStyle]} />
      ) : (
        <View style={[styles.placeholder, avatarStyle]}>
          <Text style={[styles.initials, { fontSize: size / 2.5 }]}>
            {initials || '?'}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: colors.backgroundMuted,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: colors.secondary,
    fontWeight: '600',
  }
});
