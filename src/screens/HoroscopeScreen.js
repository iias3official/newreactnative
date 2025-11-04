// src/screens/HoroscopeScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Card } from '../components';
import { colors, spacing, textStyles } from '../theme';

export default function HoroscopeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header
        title="Daily Horoscope"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        hideRight
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Card style={styles.horoscopeCard}>
          <View style={styles.iconContainer}>
            <Feather name="sun" size={64} color={colors.accent} />
          </View>
          <Text style={styles.zodiacSign}>Aries</Text>
          <Text style={styles.date}>November 4, 2025</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Overview</Text>
            <Text style={styles.text}>
              Today brings new opportunities for growth and self-discovery. The cosmic energies are aligned in your favor, making it an excellent time to pursue your goals with confidence.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Love</Text>
            <Text style={styles.text}>
              Your charm is at its peak today. Single? You might meet someone special. In a relationship? Plan something romantic.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Career</Text>
            <Text style={styles.text}>
              Focus on collaboration today. Your ideas combined with others' expertise could lead to breakthrough solutions.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Health</Text>
            <Text style={styles.text}>
              Pay attention to your physical well-being. A balanced diet and regular exercise will boost your energy levels.
            </Text>
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundMuted,
  },
  scrollView: {
    flex: 1,
  },
  horoscopeCard: {
    margin: spacing.lg,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: spacing.base,
  },
  zodiacSign: {
    ...textStyles.h1,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  date: {
    ...textStyles.caption,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...textStyles.h2,
    marginBottom: spacing.sm,
  },
  text: {
    ...textStyles.body,
    lineHeight: 24,
  },
});
