# GitHub Actions - Complete Step-by-Step Guide

## What This Does
GitHub will automatically build your Android APK file in the cloud. No software installation needed on your computer!

---

## STEP 1: Create GitHub Account (2 minutes)

1. Go to: **https://github.com**
2. Click **"Sign up"** (top right corner)
3. Enter your email address
4. Click **"Continue"**
5. Create a password
6. Choose a username
7. Verify you're human (solve the puzzle)
8. Click **"Create account"**
9. Check your email and verify your account

---

## STEP 2: Create a New Repository (2 minutes)

1. After logging in, click the **"+"** icon (top right)
2. Click **"New repository"**
3. Fill in:
   - **Repository name:** `class-silent-mode-app`
   - **Description:** "Automatic phone silent mode during classes"
   - **Public** or **Private** (your choice - both work)
   - ✅ Check **"Add a README file"**
4. Click **"Create repository"**

---

## STEP 3: Upload Your Code Files (5 minutes)

### Method A: Drag and Drop (Easiest)

1. On your repository page, click **"Add file"** → **"Upload files"**
2. Open the folder where you have all the app code
3. **Select ALL files and folders** (Ctrl+A)
4. **Drag and drop** them into the GitHub page
5. Wait for upload to complete (may take 2-3 minutes)
6. Scroll down and click **"Commit changes"**

### Method B: Upload Folder by Folder

If drag-and-drop doesn't work:

1. Click **"Add file"** → **"Upload files"**
2. Upload these folders one by one:
   - `.github` folder (IMPORTANT - contains the build workflow)
   - `android` folder
   - `src` folder
3. Then upload these individual files:
   - `package.json`
   - `App.tsx`
   - `index.js`
   - `app.json`
   - `babel.config.js`
   - `metro.config.js`
   - `tsconfig.json`
   - All `.md` files (README, guides, etc.)
4. Click **"Commit changes"** after each upload

---

## STEP 4: Wait for Build to Complete (5-10 minutes)

1. After uploading, GitHub automatically starts building your app
2. Go to the **"Actions"** tab (at the top of your repository)
3. You'll see a workflow running (yellow circle 🟡)
4. Click on it to watch the progress
5. Wait until you see a green checkmark ✅ (means build succeeded)
6. If you see a red X ❌, don't worry - see troubleshooting below

---

## STEP 5: Download the APK (1 minute)

1. In the **"Actions"** tab, click on the completed workflow (green checkmark)
2. Scroll down to **"Artifacts"** section
3. Click on **"app-debug"** to download
4. A ZIP file will download to your computer
5. Extract the ZIP file
6. Inside you'll find: **app-debug.apk**

---

## STEP 6: Transfer APK to Your Phone

### Option A: Email
1. Email the APK file to yourself
2. Open email on your phone
3. Download the APK

### Option B: Google Drive
1. Upload APK to Google Drive
2. Open Google Drive on your phone
3. Download the APK

### Option C: USB Cable
1. Connect phone to computer with USB cable
2. Copy APK file to phone's Download folder
3. Disconnect phone

### Option D: Direct Download (If you made repo public)
1. On your phone, go to the GitHub Actions page
2. Download the artifact directly

---

## STEP 7: Install APK on Your Phone (2 minutes)

1. On your phone, open **File Manager** or **Downloads**
2. Find **app-debug.apk**
3. Tap on it
4. You might see: **"For your security, your phone is not allowed to install unknown apps from this source"**
5. Tap **"Settings"**
6. Enable **"Allow from this source"**
7. Go back and tap the APK again
8. Tap **"Install"**
9. Wait for installation
10. Tap **"Open"**

---

## STEP 8: Set Up the App

1. Grant permissions when asked:
   - **Notifications:** Tap "Allow"
   - **Do Not Disturb access:** Tap "Allow" → Find the app → Turn ON

2. Add your first class:
   - Tap on a day
   - Tap "+ Add Class"
   - Enter class details
   - Tap "Save"

3. Enable automatic mode:
   - Go to "Settings" tab
   - Turn ON "Enable Automatic Silent Mode"

4. Done! 🎉

---

## Troubleshooting

### Build Failed (Red X)

**Common Issue 1: Missing files**
- Make sure you uploaded ALL files and folders
- Especially the `.github` folder with the workflow file

**Common Issue 2: Node modules**
- This is normal - GitHub will install them automatically
- Just wait for the build to complete

**How to fix:**
1. Click on the failed workflow
2. Look at the error message
3. Usually it's a missing file - upload it
4. GitHub will automatically rebuild

### Can't Find Actions Tab

- Make sure you're on your repository page
- Look at the top menu: Code, Issues, Pull requests, **Actions**
- Click on Actions

### APK Not in Artifacts

- Make sure the build completed successfully (green checkmark)
- Scroll all the way down on the workflow page
- Look for "Artifacts" section

### Can't Install APK on Phone

**"App not installed" error:**
- Make sure you enabled "Install from unknown sources"
- Try restarting your phone
- Make sure you have enough storage space

**"Parse error":**
- The APK might be corrupted during download
- Download it again
- Make sure you extracted it from the ZIP file

### Build Takes Too Long

- First build can take 10-15 minutes
- This is normal
- Future builds will be faster (5-7 minutes)

---

## Future Updates

When you want to update your app:

1. Make changes to your code files
2. Upload the changed files to GitHub (same way as before)
3. GitHub automatically builds a new APK
4. Download the new APK
5. Install it on your phone (it will update the existing app)

---

## Important Notes

✅ **Free:** GitHub Actions is free for public repositories
✅ **Automatic:** Builds happen automatically when you upload code
✅ **No Software:** You don't need to install anything on your computer
✅ **Reusable:** Once set up, you can update anytime

⚠️ **First build takes longer:** 10-15 minutes is normal
⚠️ **Keep .github folder:** Don't delete it - it contains the build instructions
⚠️ **Check Actions tab:** Always check if build succeeded before downloading

---

## Quick Reference - All Steps

1. ✅ Create GitHub account
2. ✅ Create new repository
3. ✅ Upload all code files
4. ✅ Wait for build (check Actions tab)
5. ✅ Download APK from Artifacts
6. ✅ Transfer to phone
7. ✅ Install APK
8. ✅ Use the app!

---

## Need Help?

If you get stuck:
1. Check which step you're on
2. Look at the error message (if any)
3. Check the troubleshooting section above
4. Take a screenshot of the error

You're almost there! 🚀
