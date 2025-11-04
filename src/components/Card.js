// src/components/Card.js
import React from 'react';
import { View, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { colors, radius, shadows, spacing } from '../theme';

export default function Card({ children, style, onPress }) {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (onPress) {
      Animated.spring(scaleAnim, {
        toValue: 0.98,
        useNativeDriver: true,
      }).start();
    }
  };

  const handlePressOut = () => {
    if (onPress) {
      Animated.spring(scaleAnim, {
        toValue: 1.0,
        useNativeDriver: true,
      }).start();
    }
  };

  const Container = onPress ? TouchableOpacity : View;

  const content = (
    <Container
      style={[styles.card, style]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
    >
      {children}
    </Container>
  );

  if (onPress) {
    return (
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        {content}
      </Animated.View>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.primary,
    ...shadows.card,
    elevation: shadows.elevation.card,
  }
});
