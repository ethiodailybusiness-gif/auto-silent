# Class Silent Mode App

A mobile automation app that automatically silences or lowers phone volume during scheduled classes.

## Features
- Weekly class schedule management
- Automatic silent mode during classes
- Volume restoration after classes
- Multiple classes per day support
- Safe mode (doesn't interrupt phone calls)
- Clean calendar UI
- Enable/disable toggle
- Notifications for mode changes

## Tech Stack
- React Native
- React Navigation
- AsyncStorage for data persistence
- Native modules for volume control
- Background services for automation

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- Android Studio
- JDK 11 or higher
- React Native CLI

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install iOS dependencies (Mac only):
```bash
cd ios && pod install && cd ..
```

3. Run on Android:
```bash
npx react-native run-android
```

4. Run on iOS (Mac only):
```bash
npx react-native run-ios
```

## Testing

1. Add a class schedule with current time
2. Enable automatic silent mode
3. Wait for the scheduled time
4. Verify phone goes silent
5. Verify notification appears
6. Wait for class end time
7. Verify volume restores

## Building APK

### Debug APK:
```bash
cd android
./gradlew assembleDebug
```
APK location: `android/app/build/outputs/apk/debug/app-debug.apk`

### Release APK:
```bash
cd android
./gradlew assembleRelease
```
APK location: `android/app/build/outputs/apk/release/app-release.apk`

## Permissions Required
- MODIFY_AUDIO_SETTINGS
- ACCESS_NOTIFICATION_POLICY
- POST_NOTIFICATIONS
- FOREGROUND_SERVICE
- SCHEDULE_EXACT_ALARM
