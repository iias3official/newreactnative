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

## Features

### Screens Implemented

1. **Onboarding** - 3-screen carousel with pagination
2. **Login / Register** - Clean authentication flows
3. **Home** - Daily horoscope, quick actions, featured astrologers
4. **Astrologer List** - Search, filters, and browseable list
5. **Astrologer Profile** - Detailed profile with reviews and booking
6. **Profile** - User profile with menu items and settings
7. **Horoscope** - Daily horoscope details

### Reusable Components

- `PrimaryButton` - Accent-colored button with press animations
- `SecondaryButton` - Outlined button variant
- `InputField` - Text input with icon and error states
- `Card` - Container with shadow and optional press interaction
- `Header` - Navigation header with icons
- `Avatar` - Circular avatar with fallback to initials

### Navigation

- Stack navigation for screen flows
- Bottom tabs with custom styling (rounded, elevated)
- Active tab indicator with accent color

## Getting Started

### Installation

```bash
npm install
```

### Running the App

```bash
# Start Expo
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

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
