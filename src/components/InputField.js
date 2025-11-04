// src/components/InputField.js
import React from 'react';
import { View, TextInput, StyleSheet, Text } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';

export default function InputField({
  icon = 'user',
  placeholder,
  value,
  onChangeText,
  secure = false,
  error,
  keyboardType = 'default',
  autoCapitalize = 'none'
}) {
  return (
    <View style={styles.wrap}>
      <View style={[styles.container, error && { borderColor: colors.error }]}>
        <Feather name={icon} size={20} color={colors.iconInactive} style={{ marginRight: 12 }} />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.iconInactive}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          underlineColorAndroid="transparent"
        />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    marginBottom: spacing.md,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.textBody,
  },
  error: {
    color: colors.error,
    fontSize: 13,
    marginTop: 8,
  }
});
