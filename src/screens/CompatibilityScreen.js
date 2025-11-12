// src/screens/CompatibilityScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Card, PrimaryButton, ZodiacIcon, ProgressBar } from '../components';
import { colors, spacing, textStyles, radius } from '../theme';

const zodiacSigns = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

export default function CompatibilityScreen({ navigation }) {
  const [yourSign, setYourSign] = useState('Leo');
  const [partnerSign, setPartnerSign] = useState('');
  const [showResult, setShowResult] = useState(false);

  const compatibilityScore = 85; // Mock score

  const renderSignSelector = (title, selectedSign, setSelectedSign) => (
    <View style={styles.selectorSection}>
      <Text style={styles.selectorTitle}>{title}</Text>
      <View style={styles.signsGrid}>
        {zodiacSigns.map((sign) => (
          <TouchableOpacity
            key={sign}
            style={[
              styles.signButton,
              selectedSign === sign && styles.signButtonActive
            ]}
            onPress={() => setSelectedSign(sign)}
          >
            <ZodiacIcon
              sign={sign}
              size={40}
              color={selectedSign === sign ? colors.accent : colors.textMuted}
            />
            <Text style={[
              styles.signButtonText,
              selectedSign === sign && styles.signButtonTextActive
            ]}>
              {sign}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderResult = () => (
    <View style={styles.resultContainer}>
      <Card style={styles.scoreCard}>
        <View style={styles.scoreHeader}>
          <ZodiacIcon sign={yourSign} size={64} />
          <Feather name="heart" size={32} color={colors.accent} style={{ marginHorizontal: spacing.lg }} />
          <ZodiacIcon sign={partnerSign} size={64} />
        </View>

        <Text style={styles.scoreTitle}>Compatibility Score</Text>
        <Text style={styles.scoreValue}>{compatibilityScore}%</Text>
        <ProgressBar progress={compatibilityScore} height={12} style={styles.scoreBar} />

        <Text style={styles.scoreRating}>Excellent Match!</Text>
      </Card>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Overview</Text>
        <Card>
          <Text style={styles.sectionText}>
            {yourSign} and {partnerSign} create a dynamic and passionate partnership. Your energies complement each other beautifully, leading to a relationship full of excitement and mutual growth.
          </Text>
        </Card>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Strengths</Text>
        <Card>
          {[
            'Strong emotional connection',
            'Mutual respect and admiration',
            'Shared values and goals',
            'Great communication'
          ].map((strength, index) => (
            <View key={index} style={styles.listItem}>
              <Feather name="check-circle" size={20} color="#10B981" />
              <Text style={styles.listText}>{strength}</Text>
            </View>
          ))}
        </Card>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Challenges</Text>
        <Card>
          {[
            'Different communication styles',
            'Need for personal space'
          ].map((challenge, index) => (
            <View key={index} style={styles.listItem}>
              <Feather name="alert-circle" size={20} color="#F59E0B" />
              <Text style={styles.listText}>{challenge}</Text>
            </View>
          ))}
        </Card>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Advice</Text>
        <Card>
          <Text style={styles.sectionText}>
            Focus on open communication and give each other space when needed. Your relationship thrives when you both feel free to be yourselves.
          </Text>
        </Card>
      </View>

      <PrimaryButton
        title="Check Another Compatibility"
        onPress={() => {
          setShowResult(false);
          setPartnerSign('');
        }}
        style={styles.resetButton}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Love Compatibility"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        hideRight
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {!showResult ? (
          <>
            <View style={styles.header}>
              <Feather name="heart" size={48} color={colors.accent} />
              <Text style={styles.headerTitle}>Check Your Compatibility</Text>
              <Text style={styles.headerSubtitle}>
                Discover how well you match with your partner based on your zodiac signs
              </Text>
            </View>

            {renderSignSelector('Your Sign', yourSign, setYourSign)}
            {renderSignSelector("Partner's Sign", partnerSign, setPartnerSign)}

            <PrimaryButton
              title="Check Compatibility"
              onPress={() => setShowResult(true)}
              disabled={!partnerSign}
              style={styles.checkButton}
            />
          </>
        ) : (
          renderResult()
        )}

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
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  headerTitle: {
    ...textStyles.h1,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  headerSubtitle: {
    ...textStyles.body,
    color: colors.textCaption,
    textAlign: 'center',
  },
  selectorSection: {
    marginBottom: spacing.xl,
  },
  selectorTitle: {
    ...textStyles.h2,
    marginBottom: spacing.md,
  },
  signsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  signButton: {
    width: '23%',
    aspectRatio: 1,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.sm,
    borderWidth: 2,
    borderColor: colors.border,
  },
  signButtonActive: {
    borderColor: colors.accent,
    backgroundColor: colors.backgroundMuted,
  },
  signButtonText: {
    ...textStyles.caption,
    marginTop: spacing.xs,
    fontSize: 10,
  },
  signButtonTextActive: {
    fontWeight: '700',
    color: colors.textBody,
  },
  checkButton: {
    marginTop: spacing.lg,
  },
  // Result Styles
  resultContainer: {},
  scoreCard: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  scoreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  scoreTitle: {
    ...textStyles.body,
    color: colors.textCaption,
    marginBottom: spacing.xs,
  },
  scoreValue: {
    ...textStyles.h1,
    fontSize: 48,
    color: colors.accent,
    marginBottom: spacing.md,
  },
  scoreBar: {
    width: '100%',
    marginBottom: spacing.md,
  },
  scoreRating: {
    ...textStyles.h2,
    color: '#10B981',
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...textStyles.h2,
    marginBottom: spacing.md,
  },
  sectionText: {
    ...textStyles.body,
    lineHeight: 24,
    color: colors.textCaption,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  listText: {
    ...textStyles.body,
    flex: 1,
    marginLeft: spacing.md,
    lineHeight: 22,
  },
  resetButton: {
    marginTop: spacing.md,
  },
});
