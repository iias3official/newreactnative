// src/screens/BookingScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Card, PrimaryButton, Avatar } from '../components';
import { colors, spacing, textStyles, radius } from '../theme';

const dates = [
  { id: '1', date: '5', day: 'Mon', available: true },
  { id: '2', date: '6', day: 'Tue', available: true },
  { id: '3', date: '7', day: 'Wed', available: false },
  { id: '4', date: '8', day: 'Thu', available: true },
  { id: '5', date: '9', day: 'Fri', available: true },
  { id: '6', date: '10', day: 'Sat', available: true },
  { id: '7', date: '11', day: 'Sun', available: true },
];

const timeSlots = [
  { id: '1', time: '09:00 AM', available: true },
  { id: '2', time: '10:00 AM', available: true },
  { id: '3', time: '11:00 AM', available: false },
  { id: '4', time: '02:00 PM', available: true },
  { id: '5', time: '03:00 PM', available: true },
  { id: '6', time: '04:00 PM', available: true },
  { id: '7', time: '05:00 PM', available: false },
  { id: '8', time: '06:00 PM', available: true },
];

const consultationTypes = [
  { id: 'call', name: 'Voice Call', icon: 'phone', duration: '30 min', price: 50 },
  { id: 'video', name: 'Video Call', icon: 'video', duration: '30 min', price: 60 },
  { id: 'chat', name: 'Chat', icon: 'message-circle', duration: '45 min', price: 40 },
];

export default function BookingScreen({ route, navigation }) {
  const { astrologer } = route.params || {
    astrologer: {
      name: 'Dr. Sarah Williams',
      specialties: ['Vedic', 'Tarot'],
      rating: 4.8,
    }
  };

  const [selectedDate, setSelectedDate] = useState('1');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedType, setSelectedType] = useState('call');

  const handleBooking = () => {
    navigation.navigate('BookingConfirmation', {
      astrologer,
      date: dates.find(d => d.id === selectedDate),
      time: timeSlots.find(t => t.id === selectedTime),
      type: consultationTypes.find(t => t.id === selectedType),
    });
  };

  const selectedTypeData = consultationTypes.find(t => t.id === selectedType);
  const canBook = selectedDate && selectedTime;

  return (
    <View style={styles.container}>
      <Header
        title="Book Consultation"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        hideRight
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Astrologer Info */}
        <Card style={styles.astrologerCard}>
          <View style={styles.astrologerRow}>
            <Avatar size={64} initials={astrologer.name.split(' ').map(n => n[0]).join('')} />
            <View style={styles.astrologerInfo}>
              <Text style={styles.astrologerName}>{astrologer.name}</Text>
              <Text style={styles.astrologerSpecialties}>
                {astrologer.specialties.join(' • ')}
              </Text>
              <View style={styles.ratingRow}>
                <Feather name="star" size={14} color="#FDB022" />
                <Text style={styles.rating}>{astrologer.rating}</Text>
              </View>
            </View>
          </View>
        </Card>

        {/* Consultation Type */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Consultation Type</Text>
          <View style={styles.typesGrid}>
            {consultationTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.typeCard,
                  selectedType === type.id && styles.typeCardActive
                ]}
                onPress={() => setSelectedType(type.id)}
              >
                <Feather
                  name={type.icon}
                  size={24}
                  color={selectedType === type.id ? colors.accent : colors.textMuted}
                />
                <Text style={[
                  styles.typeName,
                  selectedType === type.id && styles.typeNameActive
                ]}>
                  {type.name}
                </Text>
                <Text style={styles.typeDuration}>{type.duration}</Text>
                <Text style={styles.typePrice}>${type.price}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Date Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.datesRow}>
              {dates.map((date) => (
                <TouchableOpacity
                  key={date.id}
                  style={[
                    styles.dateCard,
                    selectedDate === date.id && styles.dateCardActive,
                    !date.available && styles.dateCardDisabled
                  ]}
                  onPress={() => date.available && setSelectedDate(date.id)}
                  disabled={!date.available}
                >
                  <Text style={[
                    styles.dateDay,
                    selectedDate === date.id && styles.dateDayActive
                  ]}>
                    {date.day}
                  </Text>
                  <Text style={[
                    styles.dateNumber,
                    selectedDate === date.id && styles.dateNumberActive
                  ]}>
                    {date.date}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Time Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Time</Text>
          <View style={styles.timesGrid}>
            {timeSlots.map((slot) => (
              <TouchableOpacity
                key={slot.id}
                style={[
                  styles.timeSlot,
                  selectedTime === slot.id && styles.timeSlotActive,
                  !slot.available && styles.timeSlotDisabled
                ]}
                onPress={() => slot.available && setSelectedTime(slot.id)}
                disabled={!slot.available}
              >
                <Text style={[
                  styles.timeText,
                  selectedTime === slot.id && styles.timeTextActive,
                  !slot.available && styles.timeTextDisabled
                ]}>
                  {slot.time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Summary */}
        {canBook && (
          <Card style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Booking Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Date & Time</Text>
              <Text style={styles.summaryValue}>
                {dates.find(d => d.id === selectedDate)?.day}, {dates.find(d => d.id === selectedDate)?.date} Nov at {timeSlots.find(t => t.id === selectedTime)?.time}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Type</Text>
              <Text style={styles.summaryValue}>{selectedTypeData.name}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Duration</Text>
              <Text style={styles.summaryValue}>{selectedTypeData.duration}</Text>
            </View>
            <View style={[styles.summaryRow, styles.summaryTotal]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${selectedTypeData.price}</Text>
            </View>
          </Card>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Fixed Bottom Button */}
      <View style={styles.bottomBar}>
        <PrimaryButton
          title={`Confirm Booking - $${selectedTypeData.price}`}
          onPress={handleBooking}
          disabled={!canBook}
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
    paddingHorizontal: spacing.lg,
  },
  astrologerCard: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  astrologerRow: {
    flexDirection: 'row',
  },
  astrologerInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  astrologerName: {
    ...textStyles.body,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  astrologerSpecialties: {
    ...textStyles.caption,
    color: colors.textCaption,
    marginBottom: spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    ...textStyles.caption,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...textStyles.h2,
    marginBottom: spacing.md,
  },
  typesGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  typeCard: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
  },
  typeCardActive: {
    borderColor: colors.accent,
    backgroundColor: colors.backgroundMuted,
  },
  typeName: {
    ...textStyles.body,
    fontWeight: '600',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  typeNameActive: {
    color: colors.accent,
  },
  typeDuration: {
    ...textStyles.caption,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  typePrice: {
    ...textStyles.body,
    fontWeight: '700',
    color: colors.accent,
  },
  datesRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dateCard: {
    width: 70,
    paddingVertical: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
  },
  dateCardActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  dateCardDisabled: {
    opacity: 0.4,
  },
  dateDay: {
    ...textStyles.caption,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  dateDayActive: {
    color: colors.secondary,
  },
  dateNumber: {
    ...textStyles.h2,
  },
  dateNumberActive: {
    color: colors.secondary,
  },
  timesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  timeSlot: {
    width: '48%',
    paddingVertical: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  timeSlotActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  timeSlotDisabled: {
    opacity: 0.4,
  },
  timeText: {
    ...textStyles.body,
    fontWeight: '600',
  },
  timeTextActive: {
    color: colors.secondary,
  },
  timeTextDisabled: {
    color: colors.textDisabled,
  },
  summaryCard: {
    marginBottom: spacing.lg,
  },
  summaryTitle: {
    ...textStyles.h2,
    marginBottom: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  summaryLabel: {
    ...textStyles.body,
    color: colors.textCaption,
  },
  summaryValue: {
    ...textStyles.body,
    fontWeight: '600',
  },
  summaryTotal: {
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalLabel: {
    ...textStyles.h2,
  },
  totalValue: {
    ...textStyles.h2,
    color: colors.accent,
  },
  bottomBar: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.base,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
});
