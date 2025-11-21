# Testing Guide for Class Silent Mode App

## Prerequisites
- Android device or emulator running Android 5.0 (API 21) or higher
- USB debugging enabled (for physical device)
- Permissions granted for Do Not Disturb access

## Setup Steps

1. **Install Dependencies**
```bash
npm install
```

2. **Start Metro Bundler**
```bash
npm start
```

3. **Run on Android Device/Emulator**
```bash
npm run android
```

## Testing Scenarios

### Test 1: Add Class Schedule
1. Open the app
2. Navigate to "Schedule" tab
3. Select a day (e.g., Monday)
4. Tap "+ Add Class"
5. Enter:
   - Class Name: "Mathematics"
   - Start Time: "09:00"
   - End Time: "10:00"
6. Tap "Save"
7. Verify class appears in the schedule

### Test 2: Multiple Classes Per Day
1. Add another class for the same day
2. Enter different time slots
3. Verify both classes appear
4. Verify they're sorted by time

### Test 3: Enable Automatic Mode
1. Navigate to "Settings" tab
2. Toggle "Enable Automatic Silent Mode" ON
3. Verify toggle turns purple
4. Check notification permission is granted

### Test 4: Silent Mode Activation (Real-time Test)
1. Add a class starting in 2 minutes from current time
2. Enable automatic mode
3. Wait for the start time
4. Verify:
   - Phone goes silent
   - Notification appears: "🔇 Silent Mode Activated"
   - Notification shows class name

### Test 5: Volume Restoration
1. Wait for class end time
2. Verify:
   - Volume is restored
   - Notification appears: "🔔 Normal Mode Restored"
   - Previous notification is dismissed

### Test 6: Phone Call Protection
1. Schedule a class for current time
2. Make a phone call
3. Verify volume doesn't change during call
4. End call
5. Verify silent mode activates after call ends

### Test 7: Different Silent Modes
1. Go to Settings
2. Test each mode:
   - **Complete Silent**: No sound, no vibration
   - **Vibrate Only**: Silent with vibration
   - **Reduce Volume**: Lower volume to set percentage
3. Schedule a test class for each mode
4. Verify behavior matches selection

### Test 8: Delete Class
1. Go to Schedule tab
2. Tap "✕" on a class
3. Verify class is removed
4. Verify schedule updates immediately

### Test 9: Disable Automatic Mode
1. Go to Settings
2. Toggle "Enable Automatic Silent Mode" OFF
3. Wait for scheduled class time
4. Verify phone volume doesn't change

### Test 10: App Restart Persistence
1. Add several classes
2. Configure settings
3. Close app completely
4. Reopen app
5. Verify all data is preserved

## Permission Testing

### Grant Do Not Disturb Access
1. When app requests permission, tap "Allow"
2. In system settings, enable "Do Not Disturb access" for the app
3. Verify app can control volume

### Notification Permission
1. Grant notification permission when prompted
2. Verify notifications appear during mode changes

## Edge Cases to Test

1. **Overlapping Classes**: Add two classes with overlapping times
2. **Midnight Crossing**: Add class from 23:30 to 00:30
3. **Same Start/End Time**: Try adding invalid time ranges
4. **Empty Fields**: Try saving class without filling all fields
5. **Invalid Time Format**: Enter "25:00" or "12:70"

## Performance Testing

1. Add 20+ classes across different days
2. Verify app remains responsive
3. Check memory usage
4. Test background monitoring doesn't drain battery

## Build and Export APK

### Debug APK (for testing)
```bash
cd android
./gradlew assembleDebug
```
APK location: `android/app/build/outputs/apk/debug/app-debug.apk`

### Release APK (for distribution)
```bash
cd android
./gradlew assembleRelease
```
APK location: `android/app/build/outputs/apk/release/app-release.apk`

### Install APK on Device
```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

## Troubleshooting

### Volume Not Changing
- Check Do Not Disturb permission is granted
- Verify automatic mode is enabled
- Check device is not in a phone call
- Restart the app

### Notifications Not Appearing
- Grant notification permission
- Check notification settings for the app
- Verify channel is not muted

### App Crashes
- Check logcat: `adb logcat | grep ClassSilentMode`
- Verify all dependencies are installed
- Clear app data and reinstall

### Background Monitoring Not Working
- Check battery optimization settings
- Disable battery saver for the app
- Verify app has background execution permission

## Expected Results Summary

✅ Classes can be added, viewed, and deleted
✅ Multiple classes per day are supported
✅ Automatic mode can be toggled on/off
✅ Phone goes silent during scheduled classes
✅ Volume restores after class ends
✅ Notifications appear for mode changes
✅ Phone calls are not interrupted
✅ Different silent modes work correctly
✅ Data persists after app restart
✅ APK builds successfully
