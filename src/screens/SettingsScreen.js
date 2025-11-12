// src/screens/SettingsScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Card } from '../components';
import { colors, spacing, textStyles, radius } from '../theme';

const settingsSections = [
  {
    id: 'account',
    title: 'Account',
    items: [
      { id: 'profile', icon: 'user', title: 'Edit Profile', type: 'link' },
      { id: 'birthInfo', icon: 'calendar', title: 'Birth Information', type: 'link' },
      { id: 'password', icon: 'lock', title: 'Change Password', type: 'link' },
    ]
  },
  {
    id: 'notifications',
    title: 'Notifications',
    items: [
      { id: 'pushNotifications', icon: 'bell', title: 'Push Notifications', type: 'toggle', value: true },
      { id: 'emailNotifications', icon: 'mail', title: 'Email Notifications', type: 'toggle', value: true },
      { id: 'horoscopeReminder', icon: 'sun', title: 'Daily Horoscope Reminder', type: 'toggle', value: false },
      { id: 'consultationReminder', icon: 'calendar', title: 'Consultation Reminders', type: 'toggle', value: true },
    ]
  },
  {
    id: 'preferences',
    title: 'Preferences',
    items: [
      { id: 'language', icon: 'globe', title: 'Language', type: 'link', value: 'English' },
      { id: 'timezone', icon: 'clock', title: 'Time Zone', type: 'link', value: 'EST' },
      { id: 'theme', icon: 'moon', title: 'Dark Mode', type: 'toggle', value: false },
    ]
  },
  {
    id: 'support',
    title: 'Support',
    items: [
      { id: 'help', icon: 'help-circle', title: 'Help Center', type: 'link' },
      { id: 'contact', icon: 'message-circle', title: 'Contact Support', type: 'link' },
      { id: 'privacy', icon: 'shield', title: 'Privacy Policy', type: 'link' },
      { id: 'terms', icon: 'file-text', title: 'Terms of Service', type: 'link' },
      { id: 'about', icon: 'info', title: 'About AstroWisdom', type: 'link' },
    ]
  },
];

export default function SettingsScreen({ navigation }) {
  const [toggleStates, setToggleStates] = useState({
    pushNotifications: true,
    emailNotifications: true,
    horoscopeReminder: false,
    consultationReminder: true,
    theme: false,
  });

  const handleToggle = (itemId) => {
    setToggleStates(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const renderItem = (item) => (
    <TouchableOpacity
      key={item.id}
      style={styles.settingItem}
      onPress={() => item.type === 'link' && console.log('Navigate to', item.id)}
    >
      <View style={styles.settingLeft}>
        <View style={styles.settingIcon}>
          <Feather name={item.icon} size={20} color={colors.accent} />
        </View>
        <Text style={styles.settingTitle}>{item.title}</Text>
      </View>
      <View style={styles.settingRight}>
        {item.type === 'toggle' ? (
          <Switch
            value={toggleStates[item.id]}
            onValueChange={() => handleToggle(item.id)}
            trackColor={{ false: colors.border, true: colors.accent }}
            thumbColor={colors.primary}
          />
        ) : (
          <>
            {item.value && (
              <Text style={styles.settingValue}>{item.value}</Text>
            )}
            <Feather name="chevron-right" size={20} color={colors.textMuted} />
          </>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Settings"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        hideRight
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {settingsSections.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Card style={styles.sectionCard}>
              {section.items.map((item, index) => (
                <View key={item.id}>
                  {renderItem(item)}
                  {index < section.items.length - 1 && (
                    <View style={styles.divider} />
                  )}
                </View>
              ))}
            </Card>
          </View>
        ))}

        {/* App Version */}
        <Text style={styles.version}>Version 1.0.0</Text>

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
    paddingHorizontal: spacing.lg,
  },
  section: {
    marginTop: spacing.lg,
  },
  sectionTitle: {
    ...textStyles.h2,
    marginBottom: spacing.md,
  },
  sectionCard: {
    padding: 0,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.backgroundMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  settingTitle: {
    ...textStyles.body,
    flex: 1,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValue: {
    ...textStyles.body,
    color: colors.textMuted,
    marginRight: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: spacing.base + 40 + spacing.md,
  },
  version: {
    ...textStyles.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
