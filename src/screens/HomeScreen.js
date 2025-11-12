// src/screens/HomeScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Card, Avatar, PrimaryButton } from '../components';
import { colors, spacing, textStyles, radius, layout } from '../theme';

// Mock data
const zodiacSigns = [
  { id: '1', name: 'Aries', icon: '♈' },
  { id: '2', name: 'Taurus', icon: '♉' },
  { id: '3', name: 'Gemini', icon: '♊' },
  { id: '4', name: 'Cancer', icon: '♋' },
];

const astrologers = [
  {
    id: '1',
    name: 'Dr. Sarah Williams',
    specialties: ['Vedic', 'Tarot'],
    rating: 4.8,
    reviews: 324,
    price: '$50/session',
    experience: '15 years',
  },
  {
    id: '2',
    name: 'Michael Chen',
    specialties: ['Western', 'Numerology'],
    rating: 4.9,
    reviews: 512,
    price: '$45/session',
    experience: '12 years',
  },
];

const dailyTips = [
  {
    id: '1',
    title: 'Mercury Retrograde Alert',
    description: 'Communication challenges may arise. Double-check your messages.',
    time: '2 hours ago',
  },
  {
    id: '2',
    title: 'Full Moon in Pisces',
    description: 'A time for emotional healing and spiritual growth.',
    time: '5 hours ago',
  },
];

export default function HomeScreen({ navigation }) {
  const renderQuickAction = ({ item }) => (
    <TouchableOpacity
      style={styles.quickActionCard}
      onPress={() => navigation.navigate(item.screen)}
    >
      <Feather name={item.icon} size={32} color={colors.accent} />
      <Text style={styles.quickActionText}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderAstrologer = ({ item }) => (
    <Card style={styles.astrologerCard} onPress={() => navigation.navigate('AstrologerProfile', { astrologer: item })}>
      <Avatar size={80} initials={item.name.split(' ').map(n => n[0]).join('')} />
      <View style={styles.astrologerInfo}>
        <Text style={styles.astrologerName}>{item.name}</Text>
        <Text style={styles.astrologerSpecialties}>
          {item.specialties.join(' • ')}
        </Text>
        <View style={styles.astrologerMeta}>
          <View style={styles.ratingContainer}>
            <Feather name="star" size={14} color="#FDB022" />
            <Text style={styles.rating}>{item.rating}</Text>
            <Text style={styles.reviews}>({item.reviews})</Text>
          </View>
          <Text style={styles.price}>{item.price}</Text>
        </View>
      </View>
      <View style={styles.consultButton}>
        <Text style={styles.consultButtonText}>Consult</Text>
      </View>
    </Card>
  );

  const renderDailyTip = ({ item }) => (
    <Card style={styles.tipCard}>
      <View style={styles.tipHeader}>
        <Feather name="alert-circle" size={20} color={colors.accent} />
        <Text style={styles.tipTime}>{item.time}</Text>
      </View>
      <Text style={styles.tipTitle}>{item.title}</Text>
      <Text style={styles.tipDescription}>{item.description}</Text>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Header
        title="AstroWisdom"
        onLeftPress={() => navigation.navigate('Notifications')}
        leftIcon="bell"
        onRightPress={() => navigation.navigate('Wallet')}
        rightIcon="credit-card"
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Daily Horoscope Card */}
        <Card style={styles.horoscopeCard} onPress={() => navigation.navigate('Horoscope')}>
          <View style={styles.horoscopeContent}>
            <View style={styles.horoscopeIcon}>
              <Feather name="sun" size={48} color={colors.accent} />
            </View>
            <View style={styles.horoscopeText}>
              <Text style={styles.horoscopeTitle}>Daily Horoscope</Text>
              <Text style={styles.horoscopeSnippet}>
                Today brings new opportunities for growth...
              </Text>
            </View>
            <Feather name="chevron-right" size={24} color={colors.textMuted} />
          </View>
        </Card>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <FlatList
            data={[
              { id: '1', name: 'Birth Chart', icon: 'target', screen: 'BirthChart' },
              { id: '2', name: 'Tarot', icon: 'book-open', screen: 'Tarot' },
              { id: '3', name: 'Compatibility', icon: 'heart', screen: 'Compatibility' },
              { id: '4', name: 'Zodiac Signs', icon: 'star', screen: 'ZodiacSigns' },
              { id: '5', name: 'Horoscope', icon: 'sun', screen: 'DetailedHoroscope' },
            ]}
            renderItem={renderQuickAction}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickActionsList}
          />
        </View>

        {/* Featured Astrologers */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Astrologers</Text>
            <TouchableOpacity onPress={() => navigation.navigate('AstrologerList')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          {astrologers.map((astrologer) => (
            <View key={astrologer.id}>
              {renderAstrologer({ item: astrologer })}
            </View>
          ))}
        </View>

        {/* Daily Tips & Insights */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Tips & Insights</Text>
          {dailyTips.map((tip) => (
            <View key={tip.id}>
              {renderDailyTip({ item: tip })}
            </View>
          ))}
        </View>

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
  horoscopeCard: {
    margin: spacing.lg,
    marginBottom: spacing.md,
  },
  horoscopeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  horoscopeIcon: {
    marginRight: spacing.base,
  },
  horoscopeText: {
    flex: 1,
  },
  horoscopeTitle: {
    ...textStyles.h2,
    marginBottom: spacing.xs,
  },
  horoscopeSnippet: {
    ...textStyles.caption,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...textStyles.h2,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  viewAllText: {
    ...textStyles.body,
    color: colors.accent,
    fontWeight: '600',
  },
  quickActionsList: {
    paddingHorizontal: spacing.lg,
  },
  quickActionCard: {
    width: 100,
    height: 100,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickActionText: {
    ...textStyles.caption,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  astrologerCard: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    padding: spacing.base,
  },
  astrologerInfo: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  astrologerName: {
    ...textStyles.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  astrologerSpecialties: {
    ...textStyles.caption,
    marginBottom: spacing.xs,
  },
  astrologerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  rating: {
    ...textStyles.caption,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  reviews: {
    ...textStyles.caption,
    color: colors.textMuted,
    marginLeft: spacing.xs,
  },
  price: {
    ...textStyles.caption,
    fontWeight: '600',
    color: colors.accent,
  },
  consultButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  consultButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.secondary,
  },
  tipCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  tipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  tipTime: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  tipTitle: {
    ...textStyles.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  tipDescription: {
    ...textStyles.caption,
  },
});
