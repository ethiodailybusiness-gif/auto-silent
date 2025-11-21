# Quick Start Guide

## Prerequisites Installation

### 1. Install Node.js
Download from: https://nodejs.org/ (v16 or higher)

### 2. Install Android Studio
Download from: https://developer.android.com/studio

During installation, make sure to install:
- Android SDK
- Android SDK Platform
- Android Virtual Device

### 3. Set Environment Variables (Windows)

Add to System Environment Variables:
```
ANDROID_HOME = C:\Users\YourUsername\AppData\Local\Android\Sdk
```

Add to Path:
```
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\emulator
%ANDROID_HOME%\tools
%ANDROID_HOME%\tools\bin
```

## Setup Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Create Android Emulator

1. Open Android Studio
2. Click "More Actions" → "Virtual Device Manager"
3. Click "Create Device"
4. Select "Pixel 5" or any phone
5. Click "Next"
6. Download "Android 11" (API 30) or higher
7. Click "Next" → "Finish"
8. Click ▶️ to start the emulator

### Step 3: Run the App
```bash
npx react-native start
```

In a new terminal:
```bash
npx react-native run-android
```

## What You'll See

The app will install on the emulator and launch automatically. You'll see:

1. **Schedule Tab** - Add your class schedule
2. **Settings Tab** - Configure silent mode options

## First Time Setup in App

1. Grant notification permission when prompted
2. Grant "Do Not Disturb" access in system settings
3. Add a test class:
   - Select today's day
   - Set start time 2 minutes from now
   - Set end time 5 minutes from now
4. Go to Settings → Enable automatic mode
5. Wait and watch it work!

## Troubleshooting

### "SDK location not found"
- Set ANDROID_HOME environment variable
- Restart terminal/IDE

### "No connected devices"
- Make sure emulator is running
- Run: `adb devices` to verify

### "Command not found: adb"
- Add Android SDK to PATH
- Restart terminal

### Metro bundler issues
```bash
npx react-native start --reset-cache
```

### Build errors
```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

## Alternative: Build APK and Install

If you just want to test on a physical device:

```bash
cd android
./gradlew assembleDebug
```

Then install the APK:
```bash
adb install app/build/outputs/apk/debug/app-debug.apk
```

Or transfer the APK file to your phone and install manually.
