# CropSaathi – Development Plan & Current Status

**Project:** Ananta Hackathon  
**Last updated:** 29 November 2026

## 1. Project objective

Build a farmer-friendly, offline-first Android application that detects crop diseases from leaf photos, explains the result, stores scan history, and supports optional phone-based accounts and cloud services.

## 2. Technology and architecture

| Area | Technology / approach | Status |
|---|---|---|
| Mobile app | React Native, Expo, JavaScript | In use |
| Navigation | State-based navigation in `App.js` | In use; preserve |
| AI inference | On-device crop disease model | Existing implementation; preserve and verify |
| Camera/gallery | Existing scan image selection | Implemented in existing scan flow |
| Backend | Node.js + Express | Implemented |
| Local scan storage | SQLite / existing local history implementation | Existing functionality; preserve |
| Cloud database | MongoDB Atlas | Auth/profile foundation recorded as connected; cloud scan sync still pending/unconfirmed |
| Phone authentication | Firebase Phone Authentication | Test-number flow recorded as tested |
| Backend token verification | Firebase Admin SDK | Implemented and tested according to latest handoff |
| UI styling | Separate screen and component style files | Project convention |

## 3. Product decisions

### Offline-first and Guest Mode

- Guest users can use core scanning without first registering.
- Core AI scanning should work on-device and not depend on internet.
- Guest scan history remains locally available.
- Guest Mode must not be removed or made dependent on authentication.

### Registered users

- Phone number + OTP is the authentication method.
- Firebase verifies phone identity.
- Backend verifies Firebase ID tokens.
- MongoDB stores registered account/profile data and is the intended destination for cloud scan history.
- Existing SQLite scan APIs must not be removed as part of cloud work.

### UI and navigation

- Main navigation remains state-based in `App.js`.
- Bottom tabs: Home, Scan, History, Profile.
- Header top padding is always 22 on screen header containers.
- Keep header/footer fixed; scroll long content only.
- Keep styles separate from screen component code.
- Language Selection and Chat Assistant are postponed.

## 4. Built so far

### A. Entry and authentication

- [x] Welcome screen and entry flow.
- [x] Registration UI with full name and mobile number.
- [x] Login UI with mobile number.
- [x] Common six-digit OTP verification screen.
- [x] Firebase Phone Authentication test-number flow.
- [x] Backend Firebase ID-token verification.
- [x] MongoDB-backed registration and existing-user login flow, recorded as tested.
- [x] Registration and login success observed in Android Emulator.
- [ ] Real-world SMS delivery to arbitrary phone numbers not yet established.
- [ ] CAPTCHA-free flow on real devices not yet established; emulator showed reCAPTCHA.

The latest previous handoff recorded a Firebase test phone number with fixed test OTP `123456`, and a backend test run of 27 passing tests / 0 failures. This is test-environment evidence, not proof of production readiness.

### B. Core crop-disease functionality

- [x] Home screen exists.
- [x] Crop selection flow exists (`SelectCropScreen.js` / `selectCrop` state).
- [x] Camera/gallery selection exists in the scan flow.
- [x] Photo preview/review mode exists in the current scan flow.
- [x] Existing AI prediction logic/model integration exists.
- [x] Result screen exists and displays disease guidance.
- [x] Scan history exists.
- [x] History item can open its full saved result; user confirmed this feature works.
- [ ] Re-check complete flow after latest profile/App.js changes to ensure no regressions.
- [ ] Confirm final ONNX/mobile inference behaviour and performance from current source/build; do not assume export/inference is complete solely from project goals.

### C. Reusable UI and styling

- [x] Header, BackButton, PrimaryButton, SecondaryButton, Tip components exist.
- [x] BottomNavigation component exists with Home, Scan, History and Profile tabs.
- [x] Component styles are separated under `styles/components/`.
- [x] Screen styles are separated under `styles/screens/` for the screens developed so far.
- [ ] Audit every screen header for the agreed `paddingTop: 22` rule.

### D. Profile features

- [x] My Profile screen created (`screens/MyProfileScreen.js`).
- [x] My Profile stylesheet created (`styles/screens/myProfileStyles.js`).
- [x] Profile navigation from Home / bottom navigation connected.
- [x] Profile state fields added in `App.js`: name, phone, profile image, farm location, crops grown.
- [x] Edit Profile screen UI created (`screens/EditProfileScreen.js`).
- [x] Edit Profile stylesheet created (`styles/screens/editProfileStyles.js`).
- [x] Crop multi-select dropdown UI uses `constants/crops.js` (Tomato, Potato, Maize, Rice).
- [x] `handleSaveProfile(profileData)` was added to update profile state and navigate back to Profile.
- [ ] Verify the Edit Profile screen render block is correctly inside `App()` and app compiles after the syntax-error fix.
- [ ] Test saving name, phone, farm location and crops end-to-end.
- [ ] Add separate profile photo camera/gallery picker callbacks; do not reuse scan navigation handlers directly.
- [ ] Display selected profile photo on My Profile screen.
- [ ] Add durable profile storage so details survive app restart (inspect dependencies/storage first).
- [ ] Reset all profile state safely on logout.
- [ ] Build Settings screen.

## 5. Newly agreed phone verification requirements for Edit Profile

These requirements were agreed in the latest conversation and are **not implemented yet**.

### Required fields

| Field | Required to save? | Asterisk shown? |
|---|---:|---:|
| Full Name | Yes | No special requirement stated |
| Phone Number | Yes | **No** – do not show `*` |
| Farm Location | Yes | No special requirement stated |
| Crops Grown | Yes; at least one selected | No special requirement stated |
| Profile Photo | No | No |

If name, phone number, farm location or crops are empty, do not save changes. Show a clear validation message.

### Exact OTP interaction

1. Phone number input appears in Edit Profile.
2. Directly below it, show a **Verify Phone Number** button.
3. User taps the button; send OTP using the existing Firebase phone authentication implementation.
4. Reveal the OTP input directly below the Verify Phone Number button.
5. User enters OTP and taps Verify OTP.
6. After successful verification, show a clear Verified state/checkmark.
7. Save Changes remains a separate action and should only finalize when required fields are valid and phone verification rules are satisfied.

### Different rules for Guest and Registered users

- Guest entering a phone number: OTP verification is required before the number can be used to complete registration/conversion.
- Registered user changing only name, farm location, crops or profile photo: **no OTP**.
- Registered user changing phone number: OTP must be sent to and verified for the new number.
- Until the new number is verified, retain the old verified number on the existing account.
- Update the existing account's Firebase phone identity and MongoDB profile; do not create a duplicate account.
- Guest Mode itself remains usable without account registration, but the current Edit Profile save requirement says the phone field cannot be empty.

Implementation must reuse existing Firebase auth services and backend logic. Do not fake OTP verification or invent a custom OTP backend.

## 6. Remaining screens / features to build

### Immediate priority

1. Confirm current `App.js` compiles and Edit Profile opens.
2. Test Save Changes and in-memory profile updates.
3. Add profile photo camera/gallery selection and display.
4. Implement inline Verify Phone Number → OTP field → Verify OTP → Verified state.
5. Implement separate Guest conversion and registered phone-number update logic safely.
6. Build Settings screen with account details, language preference and logout.
7. Test profile state reset on logout and persistence across app restarts.

### Later priorities

8. Guest local scan history migration to MongoDB after successful account creation.
9. Registered-user cloud scan history sync and cross-device history retrieval.
10. Duplicate prevention and retry/offline handling for scan synchronization.
11. Production SMS/device verification and CAPTCHA usability checks.
12. Security, error handling, loading states and release testing.

### Postponed / future scope

- Language Selection screen / multilingual support.
- Crop Assistant / AI Chat Assistant.
- Advanced cloud/admin features beyond current hackathon scope.

## 7. Current screen roadmap

| Order | Screen | Current status |
|---:|---|---|
| 1 | Home | Existing; visual alignment may continue |
| 2 | Select Crop / Detect Disease | Component exists |
| 3 | Scan (camera/gallery) | Existing flow |
| 4 | Review Photo | Preview mode exists; separate component split may still be pending |
| 5 | Scan Result | Existing; supports opening saved history result |
| 6 | Scan History | Existing; opening saved result confirmed working |
| 7 | My Profile | Created and opened in emulator |
| 8 | Edit Profile | UI created; wiring/testing remains |
| 9 | Settings | Not yet built/confirmed |

## 8. Important file/folder map

```text
CropSaathi/
├── App.js
├── components/
│   ├── BackButton.js
│   ├── BottomNavigation.js
│   ├── Header.js
│   ├── PrimaryButton.js
│   ├── SecondaryButton.js
│   └── Tip.js
├── screens/
│   ├── MyProfileScreen.js
│   ├── EditProfileScreen.js
│   └── (other existing screens)
├── styles/
│   ├── components/
│   └── screens/
├── constants/
│   └── crops.js
├── services/
│   ├── firebaseAuthService.js
│   └── authApiService.js
└── backend/
    ├── server.js
    ├── config/
    ├── models/
    ├── middleware/
    ├── services/
    ├── controllers/
    └── routes/
```

This is a working map based on prior project context; inspect actual files before editing because the code may have changed.

## 9. Current stopping point

The developer has just clarified and approved the Edit Profile validation and phone OTP requirements. The previous assistant acknowledged the requirements, but implementation has **not started**.

Most recent technical event: a `return outside of function` syntax error occurred while adding the Edit Profile screen render block to `App.js`. The user reported **ERROR SOLVED**. The app has not yet been confirmed running and the newly wired Edit Profile flow has not yet been tested after that fix.

When the user returns, start by checking whether the app is running and whether Profile → Edit Profile opens. Continue one step at a time.

## 10. Non-negotiable development safeguards

- Do not break AI scanning or on-device inference.
- Do not break local scan history or the working History → full Result navigation.
- Do not remove Guest Mode or make it require internet.
- Do not remove existing SQLite APIs while implementing MongoDB features.
- Do not recreate Firebase setup already completed.
- Do not claim production SMS delivery based on Firebase test numbers.
- Do not expose secrets in `.env` or service-account files.
- Do not modify `BackButton.js` unnecessarily.
- Do not put styles directly in `App.js`.
- Always preserve the user's one-step-at-a-time workflow.
