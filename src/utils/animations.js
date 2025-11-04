// src/utils/animations.js
// Animation utilities for consistent motion across the app
import { Animated, Easing } from 'react-native';
import { animations } from '../theme';

/**
 * Press scale animation helper
 * Scale down to 0.98 on press, return to 1.0 on release
 */
export const scalePress = (animatedValue) => {
  return {
    pressIn: () => {
      Animated.spring(animatedValue, {
        toValue: animations.scale.press,
        useNativeDriver: true,
        friction: 5,
      }).start();
    },
    pressOut: () => {
      Animated.spring(animatedValue, {
        toValue: animations.scale.normal,
        useNativeDriver: true,
        friction: 5,
      }).start();
    },
  };
};

/**
 * Fade in animation
 */
export const fadeIn = (animatedValue, duration = animations.duration.normal, delay = 0) => {
  return Animated.timing(animatedValue, {
    toValue: 1,
    duration,
    delay,
    easing: Easing.bezier(0.2, 0.8, 0.2, 1),
    useNativeDriver: true,
  });
};

/**
 * Fade out animation
 */
export const fadeOut = (animatedValue, duration = animations.duration.normal, delay = 0) => {
  return Animated.timing(animatedValue, {
    toValue: 0,
    duration,
    delay,
    easing: Easing.bezier(0.2, 0.8, 0.2, 1),
    useNativeDriver: true,
  });
};

/**
 * Slide in from right (for screen transitions)
 */
export const slideInFromRight = (animatedValue, duration = animations.duration.normal) => {
  return Animated.timing(animatedValue, {
    toValue: 0,
    duration,
    easing: Easing.bezier(0.2, 0.8, 0.2, 1),
    useNativeDriver: true,
  });
};

/**
 * Scale animation (for micro-interactions)
 */
export const scale = (animatedValue, toValue = 1.05, duration = animations.duration.fast) => {
  return Animated.spring(animatedValue, {
    toValue,
    duration,
    friction: 5,
    useNativeDriver: true,
  });
};

/**
 * Pulse animation (for notifications, badges)
 */
export const pulse = (animatedValue, fromValue = 1, toValue = 1.1) => {
  return Animated.sequence([
    Animated.timing(animatedValue, {
      toValue,
      duration: animations.duration.fast,
      easing: Easing.ease,
      useNativeDriver: true,
    }),
    Animated.timing(animatedValue, {
      toValue: fromValue,
      duration: animations.duration.fast,
      easing: Easing.ease,
      useNativeDriver: true,
    }),
  ]);
};

/**
 * Create a looping pulse animation
 */
export const loopPulse = (animatedValue) => {
  return Animated.loop(pulse(animatedValue));
};

export default {
  scalePress,
  fadeIn,
  fadeOut,
  slideInFromRight,
  scale,
  pulse,
  loopPulse,
};
