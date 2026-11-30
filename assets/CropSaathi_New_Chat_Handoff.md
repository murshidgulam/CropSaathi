# CropSaathi – New Chat Handoff

**Last updated:** 29 November 2026  
**Project:** Ananta Hackathon – CropSaathi  
**Developer environment:** Windows PowerShell, VS Code, Android Emulator

## 1. What CropSaathi is

CropSaathi is an AI-powered, offline-first mobile application that helps farmers identify crop diseases by taking a photo of an affected leaf or choosing one from the gallery. It displays the AI prediction, disease guidance and previous scan records.

## 2. How to assist the developer

- Use friendly, simple Hinglish.
- Give **one step at a time** and wait for the user to confirm before continuing.
- Keep instructions concise and provide exact paths/commands.
- If the user asks for a complete file, provide the complete file, not a partial fragment.
- Inspect the current file before proposing edits to existing code.
- Preserve working AI inference, camera/gallery, results, history, Guest Mode and offline behaviour.
- Do not rewrite the app's state-based navigation architecture unnecessarily.
- Keep screen components and their styles in separate files.
- Do not modify `components/BackButton.js` unless absolutely necessary.
- Do not claim something is tested or working unless the user confirms or it has actually been verified.
- Do not address the user by name.

## 3. Development environment and commands

- Project root: `C:\Users\Admin\Downloads\CropSaathi`
- OS/terminal: Windows / PowerShell
- Mobile app: React Native + Expo + JavaScript
- Backend: Node.js + Express
- Android testing: Android Emulator (not a physical phone)
- Android package: `com.murshid_gulam.CropSaathi`
- App scheme: `cropsaathi`
- Android emulator backend URL: `http://10.0.2.2:3000`

Commands:

```powershell
# From project root, after emulator is visible in adb devices
npm run android:connect

# Start Expo dev client from project root
npx expo start --dev-client

# Start backend from backend folder
node server.js

# Check emulator from a terminal
adb devices

# Run backend tests from backend folder
npm test
```

`npm run android:connect` runs `scripts/android-connect.ps1` and forwards ports 8081 and 3000. Do not confuse this with fixing general emulator internet access.

## 4. Architecture and product rules

### Guest / offline mode

- Guest access must remain available without registration or internet.
- AI inference is intended to run on-device.
- Guest scan history is stored locally.
- Camera/gallery, prediction, result and local history must remain functional offline.

### Registered users / cloud

- Firebase Phone Authentication verifies phone identity.
- Firebase Admin SDK verifies Firebase ID tokens on the backend.
- Node.js + Express exposes backend APIs.
- MongoDB Atlas is the intended cloud database for registered profiles and cloud scan history.
- Existing SQLite scan CRUD must be preserved; SQLite is not the intended cloud database for registered-user cloud data.
- Guest-to-account scan migration and cross-device cloud history sync are **not confirmed complete**.
- On future migration, preserve local history and avoid duplicate cloud records.

### Navigation and design

- `App.js` uses state-based navigation (`screen` + `setScreen`), not React Navigation.
- Keep existing architecture and make targeted changes.
- Figma theme: green/off-white, rounded cards/buttons, clear typography, bottom navigation.
- Bottom tabs: Home, Scan, History, Profile.
- Header containers must use `paddingTop: 22` as the user's explicit design rule. Check individual style files when modifying screens.
- Header/footer should remain fixed; allow only long screen content to scroll.
- Language Selection and Chat Assistant were postponed; do not add them to current scope unless asked.

## 5. Authentication status and confirmed test history

The intended account authentication is mobile number + OTP, not email/password.

The updated project handoff records the following as implemented and tested on 29 November 2026:

- Firebase Phone Authentication test-number flow.
- Common OTP verification UI for registration and login.
- Firebase ID token passed to backend.
- Backend token verification and MongoDB user registration/login.
- Registration Successful and Login Successful were observed in Android Emulator.
- A Firebase test phone number and fixed test OTP `123456` were used.
- Backend test run recorded 27 passing tests and 0 failures.

This test history does **not** prove production SMS delivery to arbitrary phone numbers or production readiness. The emulator showed a Google reCAPTCHA challenge; do not claim CAPTCHA has been removed or bypass it.

Relevant files recorded in the prior updated handoff:

- `services/firebaseAuthService.js`
- `services/authApiService.js`
- `screens/OtpVerificationScreen.js`
- `backend/config/firebaseAdmin.js`
- `backend/models/userModel.js`
- `backend/middleware/authMiddleware.js`
- `backend/services/authService.js`
- `backend/controllers/authController.js`
- `backend/routes/authRoutes.js`

Backend auth endpoints:

- `POST /api/auth/register`
- `POST /api/auth/login`

Do not repeat Firebase setup blindly. Inspect current files and configuration first. Never request or expose `backend/.env`, MongoDB passwords, service-account JSON or private keys.

## 6. Screens and functionality – current status

### Confirmed existing / implemented

- Welcome screen.
- Registration screen.
- Login screen.
- Common OTP verification screen.
- Home screen.
- Crop selection screen (`SelectCropScreen.js` / `selectCrop` state).
- Existing camera/gallery scan flow (`photo` state).
- Photo preview/review flow (`preview` state; currently UI is still within existing ScanScreen flow unless separately split in the current code).
- AI disease prediction logic in `App.js` and existing model hook/service.
- Result screen.
- Scan history.
- History item opens its full saved result using `ResultScreen`; user confirmed this works.
- Existing backend health/scan APIs and SQLite functionality.
- Bottom navigation component with Home, Scan, History, Profile tabs.
- My Profile screen (`screens/MyProfileScreen.js`) and stylesheet (`styles/screens/myProfileStyles.js`); user saw it open in emulator.
- Edit Profile screen UI (`screens/EditProfileScreen.js`) and stylesheet (`styles/screens/editProfileStyles.js`) have been created.

### Profile details currently in App state

The current `App.js` work includes these state values:

```js
const [userName, setUserName] = useState('Farmer');
const [userPhone, setUserPhone] = useState('');
const [profileImage, setProfileImage] = useState(null);
const [farmLocation, setFarmLocation] = useState('');
const [cropsGrown, setCropsGrown] = useState([]);
const [selectedHistoryScan, setSelectedHistoryScan] = useState(null);
```

Registration/login success populate user name and phone in state. My Profile receives name, phone, farm location and crops. The profile photo prop is passed from `App.js`, but the earlier My Profile component version may not yet render the image; inspect it before changing.

The user added a `handleSaveProfile(profileData)` function in `App.js` to update profile state and return to `profile`. The Edit Profile render block was being added. A `return outside of function` syntax error occurred because the block was pasted outside `App()`; the user says **the error is now solved**. Do not assume the app has been re-tested after that correction. Inspect the current tail of `App.js` if needed.

### Not yet confirmed complete

- Edit Profile save flow end-to-end test after wiring.
- Profile photo selection from camera/gallery. Existing scan camera/gallery handlers navigate to scan preview, so do not reuse them directly for profile photo selection. Add separate handlers that obtain a URI without changing the scan screen.
- My Profile display of selected profile photo.
- Profile persistence after app restart (currently profile details are in React state; durable storage has not been confirmed).
- Settings screen.
- Logout cleanup for all profile fields.
- Profile cloud persistence to MongoDB.

## 7. Latest agreed Edit Profile requirements – important

The user clarified the exact desired phone verification UX. Do **not** implement a different flow.

### Required fields

- Full Name: required; must not be empty.
- Phone Number: required; must not be empty. Do **not** show an asterisk beside this field.
- Farm Location: required; must not be empty.
- Crops Grown: required; at least one crop must be selected.
- Profile Photo: optional.

If any required field is empty, Save Changes must not complete and the user should see a clear validation message.

### OTP UI and behaviour

- Phone number field has a **Verify Phone Number** button directly below it.
- Tapping that button sends OTP and reveals the OTP entry field directly below the button.
- User verifies OTP first. Show a clear Verified state/checkmark after successful verification.
- Save Changes is separate from sending/verifying OTP.
- A Guest user who enters a phone number must verify it before the profile can be saved as a registered account. If the Guest does not register, Guest Mode itself remains available; however, the user has now clarified the phone field in Edit Profile is required, so do not silently allow an empty phone number when saving that profile.
- For a registered user, changing only name, farm location, crops or photo must **not** require OTP.
- For a registered user changing the phone number, send OTP to the new number and require verification before updating the account phone number.
- When a registered user changes phone number, retain the old verified number until the new number is successfully verified. Do not create a duplicate account; update the existing Firebase identity/profile and MongoDB record using the appropriate supported Firebase flow.
- Reuse the existing Firebase OTP implementation. Do not create a custom OTP system or fake verification.

**This inline Verify Phone Number + OTP UI and its logic are not implemented yet.**

## 8. Crops list

The user shared `constants/crops.js` containing:

```js
const crops = [
  { name: 'Tomato', emoji: '🍅', color: '#FFF0E9' },
  { name: 'Potato', emoji: '🥔', color: '#F8F0DF' },
  { name: 'Maize', emoji: '🌽', color: '#FFF5D9' },
  { name: 'Rice', emoji: '🌾', color: '#EAF3E5' },
];
export default crops;
```

Use this existing list for the Edit Profile multi-select dropdown. Do not invent a different list without asking.

## 9. Immediate next steps

Proceed one step at a time:

1. Ask the user to return and confirm the app is running after the syntax error fix, or inspect the current `App.js` and Edit Profile files if available.
2. Verify that Profile → Edit Profile opens and Save Changes correctly updates in-memory profile state.
3. Implement separate profile camera/gallery photo pickers without affecting the AI scan flow.
4. Update My Profile to display the chosen profile photo and farm/crop details.
5. Implement the agreed inline phone verification UX: Verify Phone Number button under phone field; OTP input appears below; OTP verified state; no OTP for non-phone edits by registered users; OTP required for new/unverified number.
6. Ensure Guest-to-registered conversion and registered phone-number update use the existing Firebase/backend identity safely, without duplicate accounts.
7. Implement Settings screen: language preference, account details, logout (unless scope changes).
8. Add durable profile persistence only after checking current dependencies/storage implementation; do not assume AsyncStorage is installed.
9. Test each flow on Android Emulator and preserve existing scan/history/offline behaviour.
10. Later: guest scan migration and registered cloud history sync, production SMS/device checks, security/release hardening.

## 10. Screen scope / postponed work

Current planned screen order:

1. Home
2. Select Crop / Detect Disease
3. Scan (camera/gallery)
4. Review Photo
5. Scan Result
6. Scan History
7. My Profile
8. Edit Profile
9. Settings

Language Selection and Crop Assistant / Chat Assistant are future development, not current scope.

## 11. Important caution

Older source documents may say Firebase is not integrated or Profile/Edit Profile are future screens. Those statements are outdated relative to the later 29 November 2026 handoff and subsequent conversation. Prefer the latest confirmed state in this handoff and verify current code before making changes.
