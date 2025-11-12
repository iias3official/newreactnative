// src/screens/ProfileScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Card, Avatar } from '../components';
import { colors, spacing, textStyles, radius } from '../theme';

const menuItems = [
  { id: '1', icon: 'user', title: 'Edit Profile', subtitle: 'Update your personal information', screen: null },
  { id: '2', icon: 'star', title: 'Birth Chart', subtitle: 'View your natal chart', screen: 'BirthChart' },
  { id: '3', icon: 'clock', title: 'Consultation History', subtitle: 'View past consultations', screen: null },
  { id: '4', icon: 'heart', title: 'Favorites', subtitle: 'Saved astrologers', screen: null },
  { id: '5', icon: 'credit-card', title: 'Wallet', subtitle: 'Manage your wallet and payments', screen: 'Wallet' },
  { id: '6', icon: 'bell', title: 'Notifications', subtitle: 'Notification preferences', screen: 'Notifications' },
  { id: '7', icon: 'help-circle', title: 'Help & Support', subtitle: 'Get help and support', screen: null },
  { id: '8', icon: 'settings', title: 'Settings', subtitle: 'App settings', screen: 'Settings' },
];

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header title="Profile" hideLeft rightIcon="edit-2" onRightPress={() => {}} />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* User Info Card */}
        <Card style={styles.userCard}>
          <View style={styles.userInfo}>
            <Avatar size={80} initials="JD" />
            <View style={styles.userDetails}>
              <Text style={styles.userName}>John Doe</Text>
              <Text style={styles.userEmail}>john.doe@example.com</Text>
              <View style={styles.userMeta}>
                <Feather name="calendar" size={14} color={colors.textMuted} />
                <Text style={styles.userMetaText}>Member since Jan 2024</Text>
              </View>
            </View>
          </View>
        </Card>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Consultations</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>$150</Text>
            <Text style={styles.statLabel}>Wallet Balance</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>5</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
        </View>

        {/* Menu Items */}
        {menuItems.map((item) => (
          <Card
            key={item.id}
            style={styles.menuCard}
            onPress={() => item.screen && navigation.navigate(item.screen)}
          >
            <View style={styles.menuItem}>
              <View style={styles.iconCircle}>
                <Feather name={item.icon} size={20} color={colors.accent} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <Feather name="chevron-right" size={20} color={colors.textMuted} />
            </View>
          </Card>
        ))}

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton}>
          <Feather name="log-out" size={20} color={colors.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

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
  userCard: {
    margin: spacing.lg,
    marginBottom: spacing.md,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userDetails: {
    flex: 1,
    marginLeft: spacing.base,
  },
  userName: {
    ...textStyles.h2,
    marginBottom: spacing.xs,
  },
  userEmail: {
    ...textStyles.body,
    color: colors.textCaption,
    marginBottom: spacing.xs,
  },
  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userMetaText: {
    ...textStyles.caption,
    color: colors.textMuted,
    marginLeft: spacing.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: spacing.base,
    borderRadius: radius.md,
    alignItems: 'center',
    marginHorizontal: spacing.xs,
  },
  statValue: {
    ...textStyles.h2,
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...textStyles.caption,
    color: colors.textMuted,
    textAlign: 'center',
  },
  menuCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.backgroundMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  menuTitle: {
    ...textStyles.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  menuSubtitle: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    paddingVertical: spacing.base,
    borderWidth: 1,
    borderColor: colors.error,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  logoutText: {
    ...textStyles.body,
    color: colors.error,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
});
