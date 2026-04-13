# Bacoor Flood Alert - Mobile App

A mobile application for residents of Bacoor City to receive real-time flood alerts and monitoring updates.

## Features

- 🌊 Real-time water level monitoring
- 🚨 Push notifications for flood alerts
- 📍 Nearby sensor location status
- 📱 Emergency contacts with one-tap calling
- 🗺️ Area status overview
- 📊 Water level and rainfall data

## Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or bun
- Expo CLI
- Expo Go app on your phone (for testing)

### Setup

1. **Navigate to the mobile app directory:**
   ```bash
   cd mobile-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Configure the API URL:**
   
   Edit `lib/store.ts` and change `YOUR_SERVER_IP` to your laptop's IP address:
   ```typescript
   const API_BASE_URL = 'http://192.168.1.100:3000/api';
   ```

4. **Start the development server:**
   ```bash
   npm start
   # or
   npx expo start
   ```

5. **Run on your phone:**
   - Install **Expo Go** from App Store (iOS) or Play Store (Android)
   - Scan the QR code with your phone camera

## Building APK for Android

### Using EAS Build (Recommended)

1. **Install EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo:**
   ```bash
   eas login
   ```
   (Create an account at expo.dev if you don't have one)

3. **Build the APK:**
   ```bash
   eas build --platform android --profile preview
   ```

4. **Download and install the APK on your phone**

### Local Build (Alternative)

1. **Generate native project:**
   ```bash
   npx expo prebuild
   ```

2. **Build APK:**
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

## Project Structure

```
mobile-app/
├── app/                 # App screens (Expo Router)
│   ├── (tabs)/         # Tab-based navigation
│   │   ├── home.tsx    # Home screen
│   │   ├── areas.tsx   # Area status list
│   │   ├── alerts.tsx  # Alerts list
│   │   └── profile.tsx # User profile
│   ├── alert/[id].tsx  # Alert detail screen
│   ├── settings.tsx    # Settings screen
│   ├── _layout.tsx     # Root layout
│   └── index.tsx       # Splash screen
├── components/         # Reusable components
├── lib/               # Store and utilities
│   └── store.ts       # Zustand state management
├── assets/            # Images and icons
├── app.json           # Expo configuration
└── package.json       # Dependencies
```

## Connecting to Admin Server

1. **Run the admin web dashboard:**
   ```bash
   cd ..  # Go back to main project
   npm run dev
   ```

2. **Find your laptop's IP address:**
   - Windows: `ipconfig`
   - Mac/Linux: `ipconfig getifaddr en0`

3. **Update the API URL in `lib/store.ts`**

4. **Make sure both devices are on the same WiFi network**

## Troubleshooting

### App won't connect to server
- Check that both devices are on the same WiFi
- Verify the IP address is correct
- Make sure Windows Firewall allows port 3000

### Push notifications not working
- Grant notification permissions in app settings
- Check that Expo Notifications is configured

### Location not working
- Grant location permissions in app settings
- Enable location services on your phone

## Tech Stack

- **React Native** with Expo
- **Expo Router** for navigation
- **Zustand** for state management
- **Lucide React Native** for icons
- **TypeScript** for type safety
