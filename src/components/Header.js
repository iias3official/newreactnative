// src/components/Header.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, layout, spacing } from '../theme';

export default function Header({
  title,
  onLeftPress,
  leftIcon = 'menu',
  rightIcon = 'bell',
  onRightPress,
  hideLeft = false,
  hideRight = false,
}) {
  return (
    <View style={styles.container}>
      {!hideLeft ? (
        <TouchableOpacity onPress={onLeftPress} style={styles.iconBtn}>
          <Feather name={leftIcon} size={24} color={colors.secondary} />
        </TouchableOpacity>
      ) : (
        <View style={styles.iconBtn} />
      )}
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      {!hideRight ? (
        <TouchableOpacity onPress={onRightPress} style={styles.iconBtn}>
          <Feather name={rightIcon} size={24} color={colors.secondary} />
        </TouchableOpacity>
      ) : (
        <View style={styles.iconBtn} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: layout.headerHeight,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.secondary,
    flex: 1,
    textAlign: 'center',
  },
  iconBtn: {
    width: layout.minTapSize,
    height: layout.minTapSize,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
