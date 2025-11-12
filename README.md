# AstroWisdom - React Native App

A beautifully designed astrology consultation app built with React Native and Expo.

## Design System

This app follows a comprehensive design system with:

- **Color System**: White primary background, black text, soft blush pink accents (#FECACA)
- **Typography**: Inter font family with clear hierarchy (H1: 28px, H2: 20px, Body: 16px)
- **Iconography**: Feather icon set (no emojis)
- **Spacing**: Consistent 12, 16, 24, 32px increments
- **Border Radius**: 12px standard, 16px for special elements
- **Shadows**: Subtle elevation with iOS and Android support
- **Animations**: 200-300ms duration with smooth easing

## ✨ Features

### 🎯 Complete Astrology Platform

**Authentication & Onboarding**
- 3-screen onboarding carousel with smooth animations
- Login & Registration with form validation
- Password recovery flow

**Core Astrology Features**
- 📊 **Birth Chart** - Interactive natal chart with planetary positions and houses
- ⭐ **Zodiac Signs** - Complete zodiac encyclopedia with traits and characteristics
- 💕 **Compatibility Checker** - Love match calculator with detailed analysis
- 🎴 **Tarot Reading** - Single card, 3-card, and Celtic Cross spreads
- 🌙 **Detailed Horoscope** - Daily, Weekly, and Monthly readings for all categories

**Astrologer Consultation**
- Search and filter certified astrologers
- View detailed profiles with reviews and ratings
- Book consultations (Voice, Video, or Chat)
- Real-time chat interface with astrologers
- Consultation history

**User Dashboard**
- Home screen with daily horoscope and quick actions
- Personal profile management
- Birth information storage
- Wallet & payment management
- Transaction history
- Notifications center
- Comprehensive settings

### 📱 Screens (20+ Total)

**Authentication**
- Onboarding, Login, Register

**Astrology Tools**
- Birth Chart, Zodiac Signs, Compatibility, Tarot Reading, Detailed Horoscope (Daily/Weekly/Monthly)

**Consultation**
- Astrologer List, Astrologer Profile, Booking, Chat

**User Management**
- Home, Profile, Wallet, Notifications, Settings

### 🎨 Reusable Components

- `PrimaryButton` - Accent-colored button with press animations
- `SecondaryButton` - Outlined button variant
- `InputField` - Text input with icon and error states
- `Card` - Container with shadow and optional press interaction
- `Header` - Navigation header with icons
- `Avatar` - Circular avatar with fallback to initials
- `Badge` - Status badges with multiple variants
- `ProgressBar` - Animated progress indicator
- `ZodiacIcon` - Zodiac symbol icons with customizable colors

### Navigation

- Stack navigation for screen flows
- Bottom tabs with custom styling (rounded, elevated)
- Active tab indicator with accent color

## 🚀 Quick Start - View on Your Mobile Device

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Expo Development Server

```bash
npx expo start
```

### 3. View on Your Phone with Expo Go

**Install Expo Go App:**
- 📱 **iOS**: [Download from App Store](https://apps.apple.com/app/expo-go/id982107779)
- 🤖 **Android**: [Download from Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

**Connect to Your App:**
1. Make sure your phone and computer are on the same WiFi network
2. Open Expo Go app on your phone
3. Scan the QR code displayed in your terminal
4. The app will load on your device!

**Alternative - Run on Emulator/Simulator:**

```bash
# iOS Simulator (Mac only)
npm run ios

# Android Emulator
npm run android
```

📖 **Need detailed setup help?** See [SETUP.md](./SETUP.md) for complete instructions and troubleshooting.

## Project Structure

```
/
├── src/
│   ├── components/        # Reusable UI components
│   ├── screens/          # Screen components
│   ├── navigation/       # Navigation configuration
│   ├── theme/            # Design tokens and theme
│   └── utils/            # Utility functions (animations, etc.)
├── assets/               # Images, fonts, etc.
├── App.js               # Root component
└── package.json         # Dependencies
```

## Design Principles

1. **Minimalist Aesthetic** - Clean white backgrounds with accent highlights
2. **Consistent Spacing** - Predictable layout rhythm
3. **Accessible** - WCAG AA compliant contrast ratios
4. **Micro-interactions** - Smooth animations on press, scale, and transitions
5. **Mobile-First** - Optimized for touch with 44x44 minimum tap targets

## Theme Configuration

All design tokens are centralized in `src/theme/index.js`:
- Colors
- Typography (sizes, weights, line heights)
- Spacing
- Border radius
- Shadows
- Animations

Import and use throughout the app for consistency:

```javascript
import { colors, spacing, textStyles } from '../theme';
```

## Technologies

- **React Native** - Cross-platform mobile framework
- **Expo** - Development and build toolchain
- **React Navigation** - Navigation library
- **Feather Icons** - Icon set via @expo/vector-icons
- **Inter Font** - Typography via @expo-google-fonts

## Next Steps

- [ ] Connect to backend API
- [ ] Implement real authentication
- [ ] Add payment integration
- [ ] Implement real-time chat for consultations
- [ ] Add push notifications
- [ ] Implement analytics

## License

MIT
