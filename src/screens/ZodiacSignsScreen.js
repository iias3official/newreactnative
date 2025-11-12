// src/screens/ZodiacSignsScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Header, Card, ZodiacIcon } from '../components';
import { colors, spacing, textStyles } from '../theme';

const zodiacSigns = [
  {
    id: '1',
    name: 'Aries',
    symbol: '♈',
    element: 'Fire',
    dates: 'Mar 21 - Apr 19',
    traits: ['Courageous', 'Determined', 'Confident'],
  },
  {
    id: '2',
    name: 'Taurus',
    symbol: '♉',
    element: 'Earth',
    dates: 'Apr 20 - May 20',
    traits: ['Reliable', 'Patient', 'Practical'],
  },
  {
    id: '3',
    name: 'Gemini',
    symbol: '♊',
    element: 'Air',
    dates: 'May 21 - Jun 20',
    traits: ['Adaptable', 'Outgoing', 'Intelligent'],
  },
  {
    id: '4',
    name: 'Cancer',
    symbol: '♋',
    element: 'Water',
    dates: 'Jun 21 - Jul 22',
    traits: ['Intuitive', 'Emotional', 'Protective'],
  },
  {
    id: '5',
    name: 'Leo',
    symbol: '♌',
    element: 'Fire',
    dates: 'Jul 23 - Aug 22',
    traits: ['Creative', 'Passionate', 'Generous'],
  },
  {
    id: '6',
    name: 'Virgo',
    symbol: '♍',
    element: 'Earth',
    dates: 'Aug 23 - Sep 22',
    traits: ['Analytical', 'Practical', 'Loyal'],
  },
  {
    id: '7',
    name: 'Libra',
    symbol: '♎',
    element: 'Air',
    dates: 'Sep 23 - Oct 22',
    traits: ['Diplomatic', 'Fair-minded', 'Social'],
  },
  {
    id: '8',
    name: 'Scorpio',
    symbol: '♏',
    element: 'Water',
    dates: 'Oct 23 - Nov 21',
    traits: ['Passionate', 'Resourceful', 'Brave'],
  },
  {
    id: '9',
    name: 'Sagittarius',
    symbol: '♐',
    element: 'Fire',
    dates: 'Nov 22 - Dec 21',
    traits: ['Optimistic', 'Freedom-loving', 'Philosophical'],
  },
  {
    id: '10',
    name: 'Capricorn',
    symbol: '♑',
    element: 'Earth',
    dates: 'Dec 22 - Jan 19',
    traits: ['Responsible', 'Disciplined', 'Self-controlled'],
  },
  {
    id: '11',
    name: 'Aquarius',
    symbol: '♒',
    element: 'Air',
    dates: 'Jan 20 - Feb 18',
    traits: ['Progressive', 'Original', 'Independent'],
  },
  {
    id: '12',
    name: 'Pisces',
    symbol: '♓',
    element: 'Water',
    dates: 'Feb 19 - Mar 20',
    traits: ['Compassionate', 'Artistic', 'Intuitive'],
  },
];

const elementColors = {
  Fire: '#FF6B6B',
  Earth: '#51CF66',
  Air: '#74C0FC',
  Water: '#9775FA',
};

export default function ZodiacSignsScreen({ navigation }) {
  const renderZodiacSign = ({ item }) => (
    <Card
      style={styles.signCard}
      onPress={() => navigation.navigate('ZodiacDetail', { sign: item })}
    >
      <View style={styles.signRow}>
        <ZodiacIcon sign={item.name} size={64} />
        <View style={styles.signInfo}>
          <Text style={styles.signName}>{item.name}</Text>
          <Text style={styles.signDates}>{item.dates}</Text>
          <View style={styles.elementBadge}>
            <View
              style={[
                styles.elementDot,
                { backgroundColor: elementColors[item.element] }
              ]}
            />
            <Text style={styles.elementText}>{item.element}</Text>
          </View>
        </View>
      </View>
      <View style={styles.traitsContainer}>
        {item.traits.map((trait, index) => (
          <View key={index} style={styles.traitPill}>
            <Text style={styles.traitText}>{trait}</Text>
          </View>
        ))}
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Zodiac Signs"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        hideRight
      />

      <FlatList
        data={zodiacSigns}
        renderItem={renderZodiacSign}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundMuted,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  signCard: {
    marginBottom: spacing.md,
  },
  signRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  signInfo: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  signName: {
    ...textStyles.h2,
    marginBottom: spacing.xs,
  },
  signDates: {
    ...textStyles.caption,
    color: colors.textCaption,
    marginBottom: spacing.sm,
  },
  elementBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  elementDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing.xs,
  },
  elementText: {
    ...textStyles.caption,
    fontWeight: '600',
  },
  traitsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  traitPill: {
    backgroundColor: colors.backgroundMuted,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  traitText: {
    ...textStyles.caption,
    color: colors.textBody,
  },
});
