# Complete Beginner's Guide - Install App on Your Phone

## What You Need
- A Windows computer (you have this ✓)
- An Android phone
- A USB cable to connect phone to computer
- Internet connection
- About 1-2 hours for first-time setup

---

## PART 1: Install Required Software (One-Time Setup)

### Step 1: Install Node.js (15 minutes)

1. Go to: https://nodejs.org/
2. Click the big green button that says "Download Node.js (LTS)"
3. Wait for download to finish
4. Double-click the downloaded file
5. Click "Next" → "Next" → "Next" → "Install"
6. Wait for installation to complete
7. Click "Finish"

**Test if it worked:**
1. Press `Windows Key + R`
2. Type: `cmd` and press Enter
3. Type: `node --version` and press Enter
4. You should see something like `v18.17.0`

---

### Step 2: Install Android Studio (30 minutes)

1. Go to: https://developer.android.com/studio
2. Click "Download Android Studio"
3. Accept terms and click "Download"
4. Wait for download (it's big, ~1GB)
5. Double-click the downloaded file
6. Click "Next" → "Next" → "Install"
7. Wait for installation (takes 10-15 minutes)
8. Click "Finish"

**First time opening Android Studio:**
1. Android Studio will open
2. Click "Next" on welcome screen
3. Select "Standard" installation
4. Click "Next" → "Next" → "Finish"
5. Wait for it to download components (10-15 minutes)
6. Click "Finish" when done

---

### Step 3: Set Up Environment Variables (5 minutes)

1. Press `Windows Key`
2. Type: `environment variables`
3. Click "Edit the system environment variables"
4. Click "Environment Variables" button at bottom
5. Under "User variables", click "New"
6. Variable name: `ANDROID_HOME`
7. Variable value: `C:\Users\YourUsername\AppData\Local\Android\Sdk`
   - Replace `YourUsername` with your actual Windows username
8. Click "OK"

**Add to Path:**
1. Still in Environment Variables window
2. Under "User variables", find and click "Path"
3. Click "Edit"
4. Click "New" and add: `%ANDROID_HOME%\platform-tools`
5. Click "New" and add: `%ANDROID_HOME%\tools`
6. Click "OK" → "OK" → "OK"

**Close all command prompt windows and reopen them**

---

## PART 2: Prepare Your Phone (5 minutes)

### Step 1: Enable Developer Mode

1. On your Android phone, go to **Settings**
2. Scroll down to **About Phone** (or **About Device**)
3. Find **Build Number**
4. **Tap "Build Number" 7 times quickly**
5. You'll see a message: "You are now a developer!"

### Step 2: Enable USB Debugging

1. Go back to **Settings**
2. Find **Developer Options** (usually near bottom)
3. Turn on **Developer Options** (toggle at top)
4. Scroll down and turn on **USB Debugging**
5. Click "OK" when prompted

### Step 3: Connect Phone to Computer

1. Connect your phone to computer with USB cable
2. On your phone, you'll see a popup: "Allow USB debugging?"
3. Check "Always allow from this computer"
4. Tap "OK"

---

## PART 3: Install the App (10 minutes)

### Step 1: Open Command Prompt in Project Folder

1. Open File Explorer
2. Navigate to where you saved the app code
3. Click in the address bar at the top
4. Type: `cmd` and press Enter
5. A black command window will open

### Step 2: Install Dependencies

In the command window, type:
```bash
npm install
```
Press Enter and wait (5-10 minutes). You'll see lots of text scrolling.

### Step 3: Check Phone is Connected

In the command window, type:
```bash
adb devices
```
Press Enter.

You should see something like:
```
List of devices attached
ABC123XYZ    device
```

If you see "unauthorized", check your phone for the USB debugging popup.

### Step 4: Build and Install the App

In the command window, type:
```bash
cd android
gradlew assembleDebug
```
Press Enter and wait (5-10 minutes first time). This builds the app.

When it says "BUILD SUCCESSFUL", type:
```bash
cd ..
adb install android\app\build\outputs\apk\debug\app-debug.apk
```
Press Enter.

You should see: "Success"

---

## PART 4: Use the App

1. On your phone, look for "Class Silent Mode" app icon
2. Tap to open it
3. Grant permissions when asked:
   - Notifications: Tap "Allow"
   - Do Not Disturb: Tap "Allow" → Find the app → Turn on

### Add Your First Class:

1. Tap on a day (e.g., Monday)
2. Tap "+ Add Class"
3. Enter:
   - Class Name: "Math"
   - Start Time: "09:00"
   - End Time: "10:00"
4. Tap "Save"

### Enable Automatic Mode:

1. Tap "Settings" tab at bottom
2. Turn on "Enable Automatic Silent Mode"
3. Done! Your phone will now go silent during Math class on Mondays

---

## Troubleshooting

### "npm is not recognized"
- Node.js didn't install correctly
- Restart computer and try Step 1 again

### "adb is not recognized"
- Environment variables not set correctly
- Redo Step 3 of Part 1
- Make sure to close and reopen command prompt

### Phone not showing in "adb devices"
- Make sure USB debugging is enabled
- Try a different USB cable
- Try a different USB port on computer
- Check phone for popup asking to allow USB debugging

### "BUILD FAILED"
- Make sure you're in the correct folder
- Try: `cd android` then `gradlew clean` then `gradlew assembleDebug`

### App crashes on phone
- Your phone might be too old (needs Android 5.0 or higher)
- Try restarting phone and reinstalling

---

## Need Help?

If you get stuck:
1. Take a screenshot of the error message
2. Note which step you're on
3. The error message will help identify the problem

---

## Summary of Commands (Quick Reference)

```bash
# Install dependencies
npm install

# Build the app
cd android
gradlew assembleDebug

# Install on phone
cd ..
adb install android\app\build\outputs\apk\debug\app-debug.apk
```

---

## What Each Software Does

- **Node.js**: Runs JavaScript code on your computer (needed to build the app)
- **Android Studio**: Google's tool for making Android apps (includes Android SDK)
- **ADB**: Android Debug Bridge - lets your computer talk to your phone
- **Gradle**: Builds the Android app into an installable file (.apk)

You're doing great! Take it one step at a time. 🎉
