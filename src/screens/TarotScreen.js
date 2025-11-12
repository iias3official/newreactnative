// src/screens/TarotScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Card, PrimaryButton } from '../components';
import { colors, spacing, textStyles, radius } from '../theme';

const tarotCards = [
  { id: 1, name: 'The Fool', meaning: 'New beginnings, innocence, spontaneity' },
  { id: 2, name: 'The Magician', meaning: 'Manifestation, resourcefulness, power' },
  { id: 3, name: 'The High Priestess', meaning: 'Intuition, mystery, subconscious' },
  { id: 4, name: 'The Empress', meaning: 'Femininity, beauty, nature, abundance' },
  { id: 5, name: 'The Emperor', meaning: 'Authority, structure, control, father figure' },
];

const spreads = [
  { id: 'single', name: 'Single Card', description: 'Get a quick answer', cards: 1 },
  { id: 'three', name: 'Three Card', description: 'Past, Present, Future', cards: 3 },
  { id: 'celtic', name: 'Celtic Cross', description: 'Deep insight (10 cards)', cards: 10 },
];

export default function TarotScreen({ navigation }) {
  const [selectedSpread, setSelectedSpread] = useState('single');
  const [stage, setStage] = useState('select'); // select, draw, result
  const [drawnCards, setDrawnCards] = useState([]);

  const selectedSpreadData = spreads.find(s => s.id === selectedSpread);

  const handleDrawCards = () => {
    // Randomly select cards
    const drawn = [];
    const cardCount = selectedSpreadData.cards;
    for (let i = 0; i < cardCount; i++) {
      const randomCard = tarotCards[Math.floor(Math.random() * tarotCards.length)];
      drawn.push(randomCard);
    }
    setDrawnCards(drawn);
    setStage('result');
  };

  const renderSpreadSelection = () => (
    <View>
      <View style={styles.header}>
        <Feather name="star" size={48} color={colors.accent} />
        <Text style={styles.headerTitle}>Choose Your Spread</Text>
        <Text style={styles.headerSubtitle}>
          Select a tarot spread to receive guidance
        </Text>
      </View>

      {spreads.map((spread) => (
        <Card
          key={spread.id}
          style={[
            styles.spreadCard,
            selectedSpread === spread.id && styles.spreadCardActive
          ]}
          onPress={() => setSelectedSpread(spread.id)}
        >
          <View style={styles.spreadRow}>
            <View style={styles.spreadInfo}>
              <Text style={styles.spreadName}>{spread.name}</Text>
              <Text style={styles.spreadDescription}>{spread.description}</Text>
            </View>
            <View style={[
              styles.radioCircle,
              selectedSpread === spread.id && styles.radioCircleActive
            ]}>
              {selectedSpread === spread.id && (
                <View style={styles.radioDot} />
              )}
            </View>
          </View>
        </Card>
      ))}

      <PrimaryButton
        title="Draw Cards"
        onPress={handleDrawCards}
        style={styles.drawButton}
      />
    </View>
  );

  const renderResult = () => (
    <View>
      <Text style={styles.resultTitle}>Your Reading</Text>
      <Text style={styles.resultSubtitle}>{selectedSpreadData.name} Spread</Text>

      {drawnCards.map((card, index) => (
        <Card key={index} style={styles.cardResult}>
          <View style={styles.cardFront}>
            <View style={styles.cardIcon}>
              <Feather name="star" size={32} color={colors.accent} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardPosition}>
                {selectedSpreadData.cards === 3
                  ? ['Past', 'Present', 'Future'][index]
                  : `Card ${index + 1}`
                }
              </Text>
              <Text style={styles.cardName}>{card.name}</Text>
              <Text style={styles.cardMeaning}>{card.meaning}</Text>
            </View>
          </View>

          <View style={styles.cardInterpretation}>
            <Text style={styles.interpretationTitle}>Interpretation</Text>
            <Text style={styles.interpretationText}>
              This card suggests that you are entering a phase of {card.meaning.toLowerCase()}.
              Pay attention to the opportunities that present themselves, and trust your intuition
              as you move forward.
            </Text>
          </View>
        </Card>
      ))}

      <View style={styles.actionButtons}>
        <PrimaryButton
          title="New Reading"
          onPress={() => {
            setStage('select');
            setDrawnCards([]);
          }}
          style={styles.actionButton}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Tarot Reading"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon="help-circle"
        onRightPress={() => {}}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {stage === 'select' && renderSpreadSelection()}
        {stage === 'result' && renderResult()}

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
  spreadCard: {
    marginBottom: spacing.md,
  },
  spreadCardActive: {
    borderColor: colors.accent,
    borderWidth: 2,
  },
  spreadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  spreadInfo: {
    flex: 1,
  },
  spreadName: {
    ...textStyles.body,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  spreadDescription: {
    ...textStyles.caption,
    color: colors.textCaption,
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleActive: {
    borderColor: colors.accent,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.accent,
  },
  drawButton: {
    marginTop: spacing.lg,
  },
  // Result Styles
  resultTitle: {
    ...textStyles.h1,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  resultSubtitle: {
    ...textStyles.body,
    color: colors.textCaption,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  cardResult: {
    marginBottom: spacing.lg,
  },
  cardFront: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  cardIcon: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.backgroundMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  cardContent: {
    flex: 1,
  },
  cardPosition: {
    ...textStyles.caption,
    color: colors.accent,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  cardName: {
    ...textStyles.h2,
    marginBottom: spacing.xs,
  },
  cardMeaning: {
    ...textStyles.caption,
    color: colors.textCaption,
  },
  cardInterpretation: {
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  interpretationTitle: {
    ...textStyles.body,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  interpretationText: {
    ...textStyles.body,
    color: colors.textCaption,
    lineHeight: 24,
  },
  actionButtons: {
    marginTop: spacing.lg,
  },
  actionButton: {
    marginBottom: spacing.md,
  },
});
