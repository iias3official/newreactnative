// src/navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';

// Screens
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import HoroscopeScreen from '../screens/HoroscopeScreen';
import DetailedHoroscopeScreen from '../screens/DetailedHoroscopeScreen';
import AstrologerListScreen from '../screens/AstrologerListScreen';
import AstrologerProfileScreen from '../screens/AstrologerProfileScreen';
import ProfileScreen from '../screens/ProfileScreen';
import BirthChartScreen from '../screens/BirthChartScreen';
import ZodiacSignsScreen from '../screens/ZodiacSignsScreen';
import CompatibilityScreen from '../screens/CompatibilityScreen';
import TarotScreen from '../screens/TarotScreen';
import BookingScreen from '../screens/BookingScreen';
import ChatScreen from '../screens/ChatScreen';
import WalletScreen from '../screens/WalletScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import SettingsScreen from '../screens/SettingsScreen';

// Theme
import { colors, radius, spacing, layout } from '../theme';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          height: layout.tabBarHeight,
          backgroundColor: colors.primary,
          borderTopLeftRadius: radius.lg,
          borderTopRightRadius: radius.lg,
          paddingHorizontal: spacing.lg,
          paddingTop: spacing.md,
          paddingBottom: spacing.base,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -6 },
          shadowOpacity: 0.06,
          shadowRadius: 12,
          elevation: 6,
          borderTopWidth: 0,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.iconInactive,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4,
        },
        tabBarIconStyle: {
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Explore"
        component={AstrologerListScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="compass" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Consult"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="message-circle" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: colors.primary },
        }}
        initialRouteName="Onboarding"
      >
        {/* Auth Screens */}
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />

        {/* Main App */}
        <Stack.Screen name="Main" component={TabNavigator} />

        {/* Horoscope Screens */}
        <Stack.Screen name="Horoscope" component={HoroscopeScreen} />
        <Stack.Screen name="DetailedHoroscope" component={DetailedHoroscopeScreen} />

        {/* Astrologer Screens */}
        <Stack.Screen name="AstrologerList" component={AstrologerListScreen} />
        <Stack.Screen name="AstrologerProfile" component={AstrologerProfileScreen} />

        {/* Astrology Features */}
        <Stack.Screen name="BirthChart" component={BirthChartScreen} />
        <Stack.Screen name="ZodiacSigns" component={ZodiacSignsScreen} />
        <Stack.Screen name="Compatibility" component={CompatibilityScreen} />
        <Stack.Screen name="Tarot" component={TarotScreen} />

        {/* Consultation Screens */}
        <Stack.Screen name="Booking" component={BookingScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />

        {/* User Screens */}
        <Stack.Screen name="Wallet" component={WalletScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
