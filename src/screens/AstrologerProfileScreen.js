// src/screens/AstrologerProfileScreen.js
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

// Mock review data
const reviews = [
  {
    id: '1',
    name: 'John Doe',
    rating: 5,
    comment: 'Excellent reading! Very accurate and insightful.',
    date: '2 days ago',
  },
  {
    id: '2',
    name: 'Jane Smith',
    rating: 4,
    comment: 'Great experience. Helped me understand my path better.',
    date: '1 week ago',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    rating: 5,
    comment: 'Highly recommended! Professional and knowledgeable.',
    date: '2 weeks ago',
  },
];

const availableSlots = [
  { id: '1', time: '10:00 AM', available: true },
  { id: '2', time: '11:30 AM', available: true },
  { id: '3', time: '02:00 PM', available: false },
  { id: '4', time: '04:30 PM', available: true },
  { id: '5', time: '06:00 PM', available: true },
];

export default function AstrologerProfileScreen({ route, navigation }) {
  const { astrologer } = route.params || {
    astrologer: {
      name: 'Dr. Sarah Williams',
      specialties: ['Vedic', 'Tarot', 'Palmistry'],
      languages: ['English', 'Hindi'],
      rating: 4.8,
      reviews: 324,
      price: 50,
      experience: '15 years',
      consultations: 1250,
    }
  };

  const renderReview = ({ item }) => (
    <Card style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <Avatar size={40} initials={item.name.split(' ').map(n => n[0]).join('')} />
        <View style={styles.reviewInfo}>
          <Text style={styles.reviewName}>{item.name}</Text>
          <View style={styles.reviewRating}>
            {[...Array(5)].map((_, i) => (
              <Feather
                key={i}
                name="star"
                size={12}
                color={i < item.rating ? '#FDB022' : colors.border}
                style={{ marginRight: 2 }}
              />
            ))}
          </View>
        </View>
        <Text style={styles.reviewDate}>{item.date}</Text>
      </View>
      <Text style={styles.reviewComment}>{item.comment}</Text>
    </Card>
  );

  const renderSlot = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.slotChip,
        !item.available && styles.slotChipDisabled
      ]}
      disabled={!item.available}
    >
      <Text style={[
        styles.slotText,
        !item.available && styles.slotTextDisabled
      ]}>
        {item.time}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Astrologer Profile"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon="heart"
        onRightPress={() => {}}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.hero}>
          <View style={styles.avatarContainer}>
            <Avatar
              size={120}
              initials={astrologer.name.split(' ').map(n => n[0]).join('')}
              style={styles.heroAvatar}
            />
          </View>

          <Text style={styles.heroName}>{astrologer.name}</Text>

          <View style={styles.specialtiesContainer}>
            {astrologer.specialties.map((specialty, index) => (
              <View key={index} style={styles.specialtyTag}>
                <Text style={styles.specialtyText}>{specialty}</Text>
              </View>
            ))}
          </View>

          <View style={styles.languagesContainer}>
            <Feather name="globe" size={16} color={colors.textCaption} />
            <Text style={styles.languagesText}>
              {astrologer.languages.join(', ')}
            </Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Feather name="users" size={24} color={colors.accent} />
            <Text style={styles.statValue}>{astrologer.consultations || 1250}</Text>
            <Text style={styles.statLabel}>Consultations</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Feather name="award" size={24} color={colors.accent} />
            <Text style={styles.statValue}>{astrologer.experience}</Text>
            <Text style={styles.statLabel}>Experience</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Feather name="star" size={24} color={colors.accent} />
            <Text style={styles.statValue}>{astrologer.rating}</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Card style={styles.aboutCard}>
            <Text style={styles.aboutText}>
              {astrologer.name} is a renowned astrologer with {astrologer.experience} of experience in {astrologer.specialties.join(', ')}.
              They have helped thousands of clients find clarity and direction in their lives through personalized astrological guidance.
            </Text>
          </Card>
        </View>

        {/* Available Slots */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Slots - Today</Text>
          <FlatList
            data={availableSlots}
            renderItem={renderSlot}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.slotsList}
          />
        </View>

        {/* Reviews */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Reviews ({astrologer.reviews})</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          {reviews.map((review) => (
            <View key={review.id}>
              {renderReview({ item: review })}
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Fixed Bottom CTA */}
      <View style={styles.bottomBar}>
        <View style={styles.walletPill}>
          <Feather name="dollar-sign" size={16} color={colors.secondary} />
          <Text style={styles.walletText}>Balance: $200</Text>
        </View>
        <PrimaryButton
          title={`Consult Now - $${astrologer.price}`}
          onPress={() => {}}
          style={styles.consultButton}
        />
      </View>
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
  hero: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  avatarContainer: {
    marginBottom: spacing.base,
  },
  heroAvatar: {
    borderWidth: 4,
    borderColor: colors.accent,
  },
  heroName: {
    ...textStyles.h1,
    marginBottom: spacing.md,
  },
  specialtiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  specialtyTag: {
    backgroundColor: colors.backgroundMuted,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
    margin: spacing.xs,
  },
  specialtyText: {
    ...textStyles.caption,
    fontWeight: '600',
  },
  languagesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  languagesText: {
    ...textStyles.caption,
    marginLeft: spacing.sm,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    marginHorizontal: spacing.lg,
    marginTop: -spacing.lg,
    marginBottom: spacing.lg,
    borderRadius: radius.md,
    padding: spacing.base,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    ...textStyles.body,
    fontWeight: '700',
    marginTop: spacing.sm,
  },
  statLabel: {
    ...textStyles.caption,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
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
  aboutCard: {
    marginHorizontal: spacing.lg,
  },
  aboutText: {
    ...textStyles.body,
    lineHeight: 24,
  },
  slotsList: {
    paddingHorizontal: spacing.lg,
  },
  slotChip: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    marginRight: spacing.sm,
    minWidth: 100,
    alignItems: 'center',
  },
  slotChipDisabled: {
    backgroundColor: colors.backgroundMuted,
  },
  slotText: {
    ...textStyles.body,
    fontWeight: '600',
    color: colors.secondary,
  },
  slotTextDisabled: {
    color: colors.textDisabled,
  },
  reviewCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  reviewInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  reviewName: {
    ...textStyles.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  reviewRating: {
    flexDirection: 'row',
  },
  reviewDate: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  reviewComment: {
    ...textStyles.body,
    lineHeight: 22,
  },
  bottomBar: {
    backgroundColor: colors.primary,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  walletPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    marginRight: spacing.md,
  },
  walletText: {
    ...textStyles.caption,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  consultButton: {
    flex: 1,
  },
});
