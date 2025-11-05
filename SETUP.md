# 📱 AstroWisdom - Setup Guide for Expo Go

This guide will help you run the AstroWisdom app on your mobile device using Expo Go.

## Prerequisites

1. **Install Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify: `node --version`

2. **Install Expo Go on your mobile device**
   - iOS: https://apps.apple.com/app/expo-go/id982107779
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent

## Quick Start

### 1. Install Dependencies

```bash
cd /home/user/newreactnative
npm install
```

This will install all required packages including:
- Expo SDK 49
- React Navigation
- Feather Icons
- Inter Font (Google Fonts)

### 2. Start the Development Server

```bash
npx expo start
```

Or simply:

```bash
npm start
```

This will:
- Start the Metro bundler
- Open Expo DevTools in your browser
- Display a QR code in the terminal

### 3. Open on Your Mobile Device

**Option A: Scan QR Code**
1. Open the Expo Go app on your phone
2. Tap "Scan QR Code"
3. Scan the QR code from your terminal or browser
4. The app will load on your device

**Option B: Enter URL Manually**
1. Note the URL shown in the terminal (e.g., `exp://192.168.x.x:8081`)
2. Open Expo Go app
3. Tap "Enter URL manually"
4. Type the URL and press "Connect"

### 4. Development Tips

**Live Reload**:
- Shake your device and tap "Reload" to refresh
- Or press `r` in the terminal where Expo is running

**Developer Menu**:
- iOS: Shake device or press Cmd+D (simulator)
- Android: Shake device or press Cmd+M (emulator)

**Fast Refresh**:
- Automatically enabled
- Saves your edits instantly without full reload

## Troubleshooting

### Can't connect to Metro bundler?

1. **Make sure you're on the same WiFi network** as your computer
2. **Check firewall settings** - allow port 8081
3. Try tunnel mode: `npx expo start --tunnel` (slower but works with any network)

### App crashes on startup?

1. Clear Expo cache: `npx expo start -c`
2. Reinstall dependencies:
   ```bash
   rm -rf node_modules
   npm install
   ```

### Fonts not loading?

The app uses Inter font from Google Fonts. On first load, it may take a moment to download. Wait for the splash screen to complete.

### QR Code not scanning?

- Make sure QR code is fully visible on screen
- Increase terminal window size if QR is cut off
- Try the "Enter URL manually" option instead

## Available Scripts

```bash
# Start development server
npm start
# or
npx expo start

# Start with cache clearing
npx expo start -c

# Start in tunnel mode (for different networks)
npx expo start --tunnel

# Start on specific platform
npm run ios          # iOS simulator
npm run android      # Android emulator
npm run web          # Web browser
```

## Network Modes

### LAN (Default)
- Fastest option
- Requires same WiFi network
- Command: `npx expo start`

### Tunnel
- Works across different networks
- Slower than LAN
- Good for testing on cellular
- Command: `npx expo start --tunnel`

### Local
- Localhost only
- For emulator/simulator
- Command: `npx expo start --localhost`

## Project Structure

```
astrowisdom/
├── App.js                 # Root component
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── assets/               # Images and assets
└── src/
    ├── components/       # Reusable UI components
    ├── screens/          # Screen components
    ├── navigation/       # Navigation setup
    ├── theme/            # Design system
    └── utils/            # Utilities
```

## Features to Test

Once the app is running, try:

1. **Onboarding Flow** - Swipe through 3 screens
2. **Login/Register** - Form validation
3. **Home Screen** - Browse horoscopes and astrologers
4. **Navigation** - Bottom tabs (Home, Explore, Consult, Profile)
5. **Astrologer List** - Search and filter
6. **Astrologer Profile** - View details and reviews
7. **Animations** - Press buttons and cards to see smooth animations

## Next Steps

- Customize the placeholder assets in `/assets` folder
- Connect to a real backend API
- Add more screens and features
- Publish to Expo: `eas build`

## Need Help?

- Expo Documentation: https://docs.expo.dev/
- React Navigation: https://reactnavigation.org/
- Project Issues: https://github.com/anthropics/claude-code/issues

---

**Happy Coding! 🌟**

The app is now ready to run on your mobile device. Just run `npx expo start` and scan the QR code!
