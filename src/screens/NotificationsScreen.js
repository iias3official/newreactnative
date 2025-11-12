// src/screens/NotificationsScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Card } from '../components';
import { colors, spacing, textStyles, radius } from '../theme';

const notifications = [
  {
    id: '1',
    type: 'booking',
    icon: 'calendar',
    title: 'Upcoming Consultation',
    message: 'Your session with Dr. Sarah Williams starts in 1 hour',
    time: '15 min ago',
    read: false,
  },
  {
    id: '2',
    type: 'horoscope',
    icon: 'sun',
    title: 'Daily Horoscope Ready',
    message: 'Your personalized horoscope for today is now available',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '3',
    type: 'message',
    icon: 'message-circle',
    title: 'New Message',
    message: 'Dr. Sarah Williams sent you a message',
    time: '5 hours ago',
    read: true,
  },
  {
    id: '4',
    type: 'payment',
    icon: 'credit-card',
    title: 'Payment Successful',
    message: 'Your wallet has been recharged with $100',
    time: '1 day ago',
    read: true,
  },
  {
    id: '5',
    type: 'report',
    icon: 'file-text',
    title: 'Birth Chart Ready',
    message: 'Your detailed birth chart analysis is ready to view',
    time: '2 days ago',
    read: true,
  },
  {
    id: '6',
    type: 'offer',
    icon: 'star',
    title: 'Special Offer',
    message: 'Get 20% off on your next consultation this week',
    time: '3 days ago',
    read: true,
  },
];

const iconColors = {
  booking: '#3B82F6',
  horoscope: '#F59E0B',
  message: colors.accent,
  payment: '#10B981',
  report: '#8B5CF6',
  offer: '#EC4899',
};

export default function NotificationsScreen({ navigation }) {
  const renderNotification = ({ item }) => (
    <Card
      style={[
        styles.notificationCard,
        !item.read && styles.unreadCard
      ]}
      onPress={() => {}}
    >
      <View style={styles.notificationRow}>
        <View style={[
          styles.iconContainer,
          { backgroundColor: `${iconColors[item.type]}20` }
        ]}>
          <Feather
            name={item.icon}
            size={20}
            color={iconColors[item.type]}
          />
        </View>
        <View style={styles.notificationContent}>
          <Text style={styles.notificationTitle}>{item.title}</Text>
          <Text style={styles.notificationMessage}>{item.message}</Text>
          <Text style={styles.notificationTime}>{item.time}</Text>
        </View>
        {!item.read && <View style={styles.unreadDot} />}
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Notifications"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon="check-circle"
        onRightPress={() => {}}
      />

      <FlatList
        data={notifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Feather name="bell-off" size={64} color={colors.textMuted} />
            <Text style={styles.emptyText}>No notifications yet</Text>
          </View>
        }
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
  notificationCard: {
    marginBottom: spacing.sm,
  },
  unreadCard: {
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
  },
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    ...textStyles.body,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  notificationMessage: {
    ...textStyles.body,
    color: colors.textCaption,
    lineHeight: 20,
    marginBottom: spacing.xs,
  },
  notificationTime: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
    marginTop: 6,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyText: {
    ...textStyles.body,
    color: colors.textMuted,
    marginTop: spacing.lg,
  },
});
