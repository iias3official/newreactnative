// src/screens/BirthChartScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Card, PrimaryButton, InputField } from '../components';
import { colors, spacing, textStyles, radius } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CHART_SIZE = SCREEN_WIDTH - spacing.lg * 2;

const planets = [
  { name: 'Sun', sign: 'Leo', degree: '15°', house: '10th', icon: 'sun' },
  { name: 'Moon', sign: 'Cancer', degree: '22°', house: '9th', icon: 'moon' },
  { name: 'Mercury', sign: 'Virgo', degree: '8°', house: '11th', icon: 'message-circle' },
  { name: 'Venus', sign: 'Libra', degree: '18°', house: '12th', icon: 'heart' },
  { name: 'Mars', sign: 'Aries', degree: '25°', house: '4th', icon: 'zap' },
  { name: 'Jupiter', sign: 'Sagittarius', degree: '12°', house: '2nd', icon: 'trending-up' },
];

export default function BirthChartScreen({ navigation }) {
  const [hasChart, setHasChart] = useState(true); // Set to false to show form
  const [birthData, setBirthData] = useState({
    date: '',
    time: '',
    location: '',
  });

  const renderChartForm = () => (
    <View style={styles.formContainer}>
      <Text style={styles.formTitle}>Enter Your Birth Details</Text>
      <Text style={styles.formSubtitle}>
        We need your birth information to calculate your natal chart
      </Text>

      <Card style={styles.formCard}>
        <InputField
          icon="calendar"
          placeholder="Birth Date (DD/MM/YYYY)"
          value={birthData.date}
          onChangeText={(text) => setBirthData({ ...birthData, date: text })}
        />
        <InputField
          icon="clock"
          placeholder="Birth Time (HH:MM)"
          value={birthData.time}
          onChangeText={(text) => setBirthData({ ...birthData, time: text })}
        />
        <InputField
          icon="map-pin"
          placeholder="Birth Location (City, Country)"
          value={birthData.location}
          onChangeText={(text) => setBirthData({ ...birthData, location: text })}
        />

        <PrimaryButton
          title="Generate Birth Chart"
          onPress={() => setHasChart(true)}
          style={styles.generateButton}
        />
      </Card>
    </View>
  );

  const renderChart = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Chart Visualization */}
      <Card style={styles.chartCard}>
        <View style={styles.chartCircle}>
          <View style={styles.chartInner}>
            <Text style={styles.chartCenterText}>Birth</Text>
            <Text style={styles.chartCenterText}>Chart</Text>
          </View>
          {/* Simplified zodiac wheel representation */}
          <View style={styles.zodiacRing} />
        </View>
        <Text style={styles.chartCaption}>
          Your Natal Chart - A snapshot of the sky at your birth
        </Text>
      </Card>

      {/* Rising Sign */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Rising Sign (Ascendant)</Text>
        <Card style={styles.risingCard}>
          <View style={styles.risingContent}>
            <View style={styles.risingIcon}>
              <Text style={styles.risingSymbol}>♌</Text>
            </View>
            <View style={styles.risingInfo}>
              <Text style={styles.risingSign}>Leo</Text>
              <Text style={styles.risingDegree}>15° 32'</Text>
            </View>
          </View>
          <Text style={styles.risingDescription}>
            Your rising sign represents how others perceive you and your outward personality.
          </Text>
        </Card>
      </View>

      {/* Planetary Positions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Planetary Positions</Text>
        {planets.map((planet, index) => (
          <Card key={index} style={styles.planetCard}>
            <View style={styles.planetRow}>
              <View style={styles.planetLeft}>
                <View style={styles.planetIconContainer}>
                  <Feather name={planet.icon} size={20} color={colors.accent} />
                </View>
                <View>
                  <Text style={styles.planetName}>{planet.name}</Text>
                  <Text style={styles.planetHouse}>{planet.house} House</Text>
                </View>
              </View>
              <View style={styles.planetRight}>
                <Text style={styles.planetSign}>{planet.sign}</Text>
                <Text style={styles.planetDegree}>{planet.degree}</Text>
              </View>
            </View>
          </Card>
        ))}
      </View>

      {/* Houses */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Houses</Text>
        <Card>
          <Text style={styles.housesDescription}>
            The 12 houses represent different life areas. Each house cusp shows the sign that governs that area of your life.
          </Text>
          <View style={styles.housesGrid}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((house) => (
              <View key={house} style={styles.houseItem}>
                <Text style={styles.houseNumber}>{house}</Text>
                <Text style={styles.houseSign}>♈</Text>
              </View>
            ))}
          </View>
        </Card>
      </View>

      <View style={{ height: spacing.xxxl }} />
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Birth Chart"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon="share-2"
        onRightPress={() => {}}
      />

      <View style={styles.content}>
        {hasChart ? renderChart() : renderChartForm()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundMuted,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  // Form Styles
  formContainer: {
    flex: 1,
  },
  formTitle: {
    ...textStyles.h1,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  formSubtitle: {
    ...textStyles.body,
    color: colors.textCaption,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  formCard: {
    marginBottom: spacing.lg,
  },
  generateButton: {
    marginTop: spacing.md,
  },
  // Chart Styles
  chartCard: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  chartCircle: {
    width: CHART_SIZE,
    height: CHART_SIZE,
    borderRadius: CHART_SIZE / 2,
    borderWidth: 3,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  chartInner: {
    alignItems: 'center',
  },
  chartCenterText: {
    ...textStyles.h2,
    color: colors.accent,
  },
  zodiacRing: {
    position: 'absolute',
    width: CHART_SIZE - 40,
    height: CHART_SIZE - 40,
    borderRadius: (CHART_SIZE - 40) / 2,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  chartCaption: {
    ...textStyles.caption,
    marginTop: spacing.md,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  // Rising Sign
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...textStyles.h2,
    marginBottom: spacing.md,
  },
  risingCard: {},
  risingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  risingIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.backgroundMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  risingSymbol: {
    fontSize: 32,
    color: colors.accent,
  },
  risingInfo: {},
  risingSign: {
    ...textStyles.h2,
    marginBottom: spacing.xs,
  },
  risingDegree: {
    ...textStyles.body,
    color: colors.textCaption,
  },
  risingDescription: {
    ...textStyles.body,
    color: colors.textCaption,
    lineHeight: 22,
  },
  // Planets
  planetCard: {
    marginBottom: spacing.sm,
  },
  planetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planetLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  planetIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.backgroundMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  planetName: {
    ...textStyles.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  planetHouse: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  planetRight: {
    alignItems: 'flex-end',
  },
  planetSign: {
    ...textStyles.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  planetDegree: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  // Houses
  housesDescription: {
    ...textStyles.body,
    color: colors.textCaption,
    marginBottom: spacing.md,
    lineHeight: 22,
  },
  housesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  houseItem: {
    width: '25%',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  houseNumber: {
    ...textStyles.body,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  houseSign: {
    fontSize: 24,
    color: colors.accent,
  },
});
