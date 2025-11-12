// src/screens/DetailedHoroscopeScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Card, ZodiacIcon } from '../components';
import { colors, spacing, textStyles, radius } from '../theme';

const periods = ['Daily', 'Weekly', 'Monthly'];

const categories = [
  { id: 'overview', name: 'Overview', icon: 'sun' },
  { id: 'love', name: 'Love', icon: 'heart' },
  { id: 'career', name: 'Career', icon: 'briefcase' },
  { id: 'health', name: 'Health', icon: 'activity' },
  { id: 'money', name: 'Money', icon: 'dollar-sign' },
  { id: 'travel', name: 'Travel', icon: 'map' },
];

export default function DetailedHoroscopeScreen({ navigation }) {
  const [selectedPeriod, setSelectedPeriod] = useState('Daily');
  const [selectedSign] = useState('Leo');

  const renderPeriodSelector = () => (
    <View style={styles.periodSelector}>
      {periods.map((period) => (
        <TouchableOpacity
          key={period}
          style={[
            styles.periodButton,
            selectedPeriod === period && styles.periodButtonActive
          ]}
          onPress={() => setSelectedPeriod(period)}
        >
          <Text style={[
            styles.periodText,
            selectedPeriod === period && styles.periodTextActive
          ]}>
            {period}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderCategory = (category) => (
    <Card key={category.id} style={styles.categoryCard}>
      <View style={styles.categoryHeader}>
        <View style={styles.categoryIcon}>
          <Feather name={category.icon} size={24} color={colors.accent} />
        </View>
        <Text style={styles.categoryName}>{category.name}</Text>
      </View>
      <Text style={styles.categoryText}>
        {category.id === 'overview' && `This ${selectedPeriod.toLowerCase()} brings new opportunities for growth and self-discovery. The cosmic energies are aligned in your favor, making it an excellent time to pursue your goals with confidence.`}
        {category.id === 'love' && `Your charm is at its peak this ${selectedPeriod.toLowerCase()}. Single? You might meet someone special. In a relationship? Plan something romantic to deepen your connection.`}
        {category.id === 'career' && `Focus on collaboration this ${selectedPeriod.toLowerCase()}. Your ideas combined with others' expertise could lead to breakthrough solutions and recognition.`}
        {category.id === 'health' && `Pay attention to your physical and mental well-being. A balanced diet, regular exercise, and meditation will boost your energy levels significantly.`}
        {category.id === 'money' && `Financial opportunities may present themselves. Be wise with investments but don't be afraid to take calculated risks. Your intuition is strong.`}
        {category.id === 'travel' && `Short trips could bring unexpected joy and new perspectives. If you've been planning a journey, this is a favorable time to go ahead.`}
      </Text>

      {category.id === 'overview' && (
        <View style={styles.luckySection}>
          <View style={styles.luckyItem}>
            <Text style={styles.luckyLabel}>Lucky Number</Text>
            <Text style={styles.luckyValue}>7</Text>
          </View>
          <View style={styles.luckyItem}>
            <Text style={styles.luckyLabel}>Lucky Color</Text>
            <Text style={styles.luckyValue}>Gold</Text>
          </View>
          <View style={styles.luckyItem}>
            <Text style={styles.luckyLabel}>Lucky Day</Text>
            <Text style={styles.luckyValue}>Sunday</Text>
          </View>
        </View>
      )}
    </Card>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Horoscope"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon="calendar"
        onRightPress={() => {}}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Sign Header */}
        <Card style={styles.signCard}>
          <View style={styles.signHeader}>
            <ZodiacIcon sign={selectedSign} size={80} />
            <View style={styles.signInfo}>
              <Text style={styles.signName}>{selectedSign}</Text>
              <Text style={styles.signDates}>Jul 23 - Aug 22</Text>
              <TouchableOpacity style={styles.changeSignButton}>
                <Text style={styles.changeSignText}>Change Sign</Text>
                <Feather name="chevron-down" size={16} color={colors.accent} />
              </TouchableOpacity>
            </View>
          </View>
        </Card>

        {/* Period Selector */}
        {renderPeriodSelector()}

        {/* Date Range */}
        <Text style={styles.dateRange}>
          {selectedPeriod === 'Daily' && 'November 5, 2025'}
          {selectedPeriod === 'Weekly' && 'Nov 4 - Nov 10, 2025'}
          {selectedPeriod === 'Monthly' && 'November 2025'}
        </Text>

        {/* Categories */}
        {categories.map(renderCategory)}

        <View style={{ height: spacing.xxxl }} />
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
    paddingHorizontal: spacing.lg,
  },
  signCard: {
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  signHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  signName: {
    ...textStyles.h1,
    marginBottom: spacing.xs,
  },
  signDates: {
    ...textStyles.body,
    color: colors.textCaption,
    marginBottom: spacing.sm,
  },
  changeSignButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeSignText: {
    ...textStyles.body,
    color: colors.accent,
    fontWeight: '600',
    marginRight: spacing.xs,
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.xs,
    marginBottom: spacing.md,
  },
  periodButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: radius.md,
  },
  periodButtonActive: {
    backgroundColor: colors.accent,
  },
  periodText: {
    ...textStyles.body,
    fontWeight: '600',
    color: colors.textMuted,
  },
  periodTextActive: {
    color: colors.secondary,
  },
  dateRange: {
    ...textStyles.caption,
    color: colors.textCaption,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  categoryCard: {
    marginBottom: spacing.md,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.backgroundMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  categoryName: {
    ...textStyles.h2,
  },
  categoryText: {
    ...textStyles.body,
    color: colors.textCaption,
    lineHeight: 24,
  },
  luckySection: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  luckyItem: {
    flex: 1,
    alignItems: 'center',
  },
  luckyLabel: {
    ...textStyles.caption,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  luckyValue: {
    ...textStyles.body,
    fontWeight: '700',
    color: colors.accent,
  },
});
