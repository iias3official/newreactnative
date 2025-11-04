// src/screens/AstrologerListScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Card, Avatar } from '../components';
import { colors, spacing, textStyles, radius, layout } from '../theme';

// Mock data - expanded list
const astrologersData = [
  {
    id: '1',
    name: 'Dr. Sarah Williams',
    specialties: ['Vedic', 'Tarot', 'Palmistry'],
    languages: ['English', 'Hindi'],
    rating: 4.8,
    reviews: 324,
    price: 50,
    experience: '15 years',
    available: true,
  },
  {
    id: '2',
    name: 'Michael Chen',
    specialties: ['Western', 'Numerology'],
    languages: ['English', 'Mandarin'],
    rating: 4.9,
    reviews: 512,
    price: 45,
    experience: '12 years',
    available: true,
  },
  {
    id: '3',
    name: 'Priya Sharma',
    specialties: ['Vedic', 'KP System', 'Horary'],
    languages: ['English', 'Hindi', 'Tamil'],
    rating: 4.7,
    reviews: 289,
    price: 40,
    experience: '10 years',
    available: false,
  },
  {
    id: '4',
    name: 'David Martinez',
    specialties: ['Western', 'Evolutionary'],
    languages: ['English', 'Spanish'],
    rating: 4.9,
    reviews: 445,
    price: 55,
    experience: '18 years',
    available: true,
  },
];

const filters = [
  { id: 'all', label: 'All' },
  { id: 'vedic', label: 'Vedic' },
  { id: 'western', label: 'Western' },
  { id: 'tarot', label: 'Tarot' },
  { id: 'numerology', label: 'Numerology' },
];

export default function AstrologerListScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const renderFilter = (filter) => {
    const isSelected = selectedFilter === filter.id;
    return (
      <TouchableOpacity
        key={filter.id}
        style={[
          styles.filterChip,
          isSelected && styles.filterChipSelected
        ]}
        onPress={() => setSelectedFilter(filter.id)}
      >
        <Text style={[
          styles.filterChipText,
          isSelected && styles.filterChipTextSelected
        ]}>
          {filter.label}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderAstrologer = ({ item }) => (
    <Card
      style={styles.astrologerCard}
      onPress={() => navigation.navigate('AstrologerProfile', { astrologer: item })}
    >
      <View style={styles.astrologerRow}>
        <Avatar size={64} initials={item.name.split(' ').map(n => n[0]).join('')} />

        <View style={styles.astrologerInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{item.name}</Text>
            {item.available && (
              <View style={styles.availableBadge}>
                <View style={styles.availableDot} />
              </View>
            )}
          </View>

          <Text style={styles.specialties} numberOfLines={1}>
            {item.specialties.join(' • ')}
          </Text>

          <Text style={styles.languages} numberOfLines={1}>
            {item.languages.join(', ')}
          </Text>

          <View style={styles.metaRow}>
            <View style={styles.ratingContainer}>
              <Feather name="star" size={14} color="#FDB022" />
              <Text style={styles.rating}>{item.rating}</Text>
              <Text style={styles.reviews}>({item.reviews})</Text>
            </View>

            <Text style={styles.price}>${item.price}/session</Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.consultButton}>
          <Text style={styles.consultButtonText}>Consult Now</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Astrologers"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon="filter"
        onRightPress={() => {}}
      />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Feather name="search" size={20} color={colors.iconInactive} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search astrologers..."
            placeholderTextColor={colors.iconInactive}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Feather name="x" size={20} color={colors.iconInactive} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <FlatList
          data={filters}
          renderItem={({ item }) => renderFilter(item)}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersList}
        />
      </View>

      {/* Astrologer List */}
      <FlatList
        data={astrologersData}
        renderItem={renderAstrologer}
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
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundMuted,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    height: 48,
  },
  searchInput: {
    flex: 1,
    marginLeft: spacing.md,
    fontSize: 16,
    color: colors.textBody,
  },
  filtersContainer: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filtersList: {
    paddingHorizontal: spacing.lg,
  },
  filterChip: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    backgroundColor: colors.backgroundMuted,
    borderRadius: radius.md,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipSelected: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  filterChipText: {
    ...textStyles.caption,
    fontWeight: '600',
    color: colors.textBody,
  },
  filterChipTextSelected: {
    color: colors.secondary,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  astrologerCard: {
    marginBottom: spacing.md,
  },
  astrologerRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  astrologerInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  name: {
    ...textStyles.body,
    fontWeight: '700',
    flex: 1,
  },
  availableBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  availableDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  specialties: {
    ...textStyles.caption,
    color: colors.textCaption,
    marginBottom: spacing.xs,
  },
  languages: {
    ...textStyles.caption,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
    fontWeight: '700',
    color: colors.accent,
  },
  buttonRow: {
    flexDirection: 'row',
  },
  consultButton: {
    flex: 1,
    backgroundColor: colors.accent,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  consultButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
  },
});
