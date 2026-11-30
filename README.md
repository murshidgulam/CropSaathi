# 🌱 CropSaathi – AI-Based Crop Disease Detection

## About the Project

CropSaathi is an AI-powered mobile application designed to help farmers identify crop diseases using images of plant leaves.

The application uses on-device AI to analyse leaf images and provide disease predictions, confidence scores, symptoms, causes, prevention methods and treatment guidance.

CropSaathi aims to make crop disease identification accessible, simple and convenient, especially for farmers who may have limited internet connectivity or technical knowledge.

---

## ✨ Key Features

### 1. AI-Based Disease Detection
- AI-powered crop disease identification.
- Supports Tomato, Potato, Maize and Rice.
- ONNX-based disease prediction.
- Image quality checking for brightness and sharpness.
- Crop mismatch validation.
- Disease prediction with confidence score.
- Disease symptoms, causes and prevention guidance.

### 2. Image Scanning
- Capture leaf images using the camera.
- Upload images from the gallery.
- Review images before starting AI analysis.
- Check image quality before prediction.

### 3. Scan History
- View previously saved disease scans.
- Open individual scan results.
- View previously generated disease information.
- Delete individual scan records.
- Clear saved scan history.

### 4. User Authentication
- User registration.
- User login.
- Firebase Phone Authentication.
- OTP-based phone number verification.
- Backend authentication using Firebase ID tokens.
- Guest Mode for users who want to use the application without registering.

**Development status:** Firebase OTP integration is implemented. Android emulator verification is currently under investigation.

### 5. Farmer Profile Management
- My Profile screen.
- Farmer name and phone number.
- Farm location details.
- Crops grown by the farmer.
- Edit Profile screen.
- Profile photo selection interface.
- Settings navigation.

**Planned profile improvements:**
- OTP verification directly below the phone number field.
- Phone number verification before saving profile changes.
- Required-field validation for name, phone number and farm location.
- OTP-free updates for other details when the phone number remains unchanged.

### 6. User Interface
- Welcome screen.
- Registration screen.
- Login screen.
- OTP verification screen.
- Home screen.
- Crop selection screen.
- Camera and gallery selection screen.
- Review Photo screen.
- Scan Result screen.
- Scan History screen.
- My Profile screen.
- Edit Profile screen.
- Bottom navigation with Home, Scan, History and Profile.

---

## 🌾 Supported Crops

| Crop | Emoji |
|---|---|
| Tomato | 🍅 |
| Potato | 🥔 |
| Maize | 🌽 |
| Rice | 🌾 |

---

## 🛠️ Technology Stack

### Frontend
- React Native
- Expo
- JavaScript

### AI / Machine Learning
- ONNX Runtime
- ONNX model for disease prediction
- On-device AI inference

### Backend
- Node.js
- Express.js
- REST APIs
- SQLite for existing local scan API storage
- MongoDB Atlas for planned authenticated-user cloud profiles and scan synchronization

### Authentication
- Firebase Authentication
- Firebase Phone Authentication
- Firebase Admin SDK
- Firebase ID token verification

### Development Tools
- Visual Studio Code
- Android Studio
- Android Emulator
- Git and GitHub

---

## 📁 Project Structure

```text
CropSaathi/
│
├── components/
│   ├── BackButton.js
│   ├── Header.js
│   ├── PrimaryButton.js
│   ├── SecondaryButton.js
│   ├── Tip.js
│   └── BottomNavigation.js
│
├── constants/
│   └── crops.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── SelectCropScreen.js
│   ├── ScanScreen.js
│   ├── ReviewPhotoScreen.js
│   ├── ResultScreen.js
│   ├── HistoryScreen.js
│   ├── WelcomeScreen.js
│   ├── LoginScreen.js
│   ├── RegistrationScreen.js
│   ├── OTPVerificationScreen.js
│   ├── MyProfileScreen.js
│   └── EditProfileScreen.js
│
├── services/
│   └── firebaseAuthService.js
│
├── styles/
│   ├── components/
│   └── screens/
│
├── utils/
│
├── backend/
│   ├── services/
│   └── server.js
│
├── App.js
├── package.json
└── README.md
```

*Note: This is a simplified overview. The actual project may contain additional files and folders.*

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CropSaathi
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Start the Backend Server

Open a terminal:

```powershell
cd backend
npm install
node server.js
```

The backend runs on port `3000`.

### 4. Start Android Emulator

Open Android Studio and start your preferred Android Virtual Device.

### 5. Connect Android Emulator

Open another terminal from the main project folder:

```powershell
cd C:\Users\Admin\Downloads\CropSaathi
npm run android:connect
```

This project command configures Android emulator port forwarding for the development server and backend.

### 6. Start Expo Development Server

Open another terminal:

```bash
npx expo start --dev-client
```

Launch CropSaathi using the Android Emulator.

---

## 🔄 How CropSaathi Works

1. The farmer opens CropSaathi.
2. The farmer continues as a Guest or uses Login/Registration.
3. The farmer selects a crop.
4. The farmer captures or uploads a leaf image.
5. The application checks image quality.
6. The AI model analyses the leaf image.
7. The application validates the selected crop against the prediction.
8. The predicted disease and confidence score are displayed.
9. The farmer receives disease information and basic treatment guidance.
10. The scan is saved in the scan history.

---

## 🗄️ Data and Authentication Architecture

CropSaathi follows an offline-first approach for disease detection.

### Guest Users
- Can access the application without creating an account.
- Can use on-device AI disease detection.
- Can maintain local scan history.

### Registered Users
- Authenticate using Firebase Phone Authentication.
- Backend verifies Firebase ID tokens.
- MongoDB Atlas is intended for registered-user profile information and cloud scan synchronization.

### Important Architecture Decisions
- AI disease detection should remain available offline.
- Guest scan history must be preserved during registration.
- Guest-to-registered conversion should avoid duplicate scan records.
- Existing local scan history should not be deleted during cloud synchronization.

---

## 🚧 Current Development Status

| Feature | Status |
|---|---|
| Welcome Screen | Developed |
| Home Screen | Developed |
| Crop Selection | Developed |
| Camera Integration | Developed |
| Gallery Integration | Developed |
| Photo Review | Developed |
| AI Disease Detection | Implemented |
| Image Quality Checking | Implemented |
| Crop Mismatch Validation | Implemented |
| Disease Result Screen | Implemented |
| Scan History | Implemented |
| View Saved Scan Results | Implemented |
| Delete Scan History | Implemented |
| Guest Mode | Implemented |
| Login Screen | Developed |
| Registration Screen | Developed |
| Firebase OTP Integration | Implemented; emulator issue under investigation |
| My Profile Screen | Developed |
| Edit Profile Screen | UI developed; integration in progress |
| Phone Verification in Edit Profile | Pending |
| Profile Data Persistence | Pending |
| Cloud Profile Synchronization | Pending |
| Guest Scan Migration to Cloud | Pending |
| Settings Screen | Pending |
| Language Selection | Future Development |
| Crop Assistant / Chat Assistant | Future Development |

---

## 🔜 Future Scope

- Complete profile editing and phone number OTP verification.
- Complete Firebase authentication testing on Android.
- Persist farmer profile information.
- Complete MongoDB cloud profile integration.
- Synchronize registered-user scan history across devices.
- Migrate guest scan history after successful registration.
- Support additional crop varieties.
- Add regional language support.
- Develop a Crop Assistant chatbot.
- Add weather-based crop health recommendations.
- Improve disease detection accuracy.
- Provide more detailed farming recommendations.

---

## 🎯 Project Purpose

CropSaathi aims to empower farmers by making AI-based crop disease identification accessible and easy to use.

By combining on-device artificial intelligence, mobile technology and farmer-friendly guidance, CropSaathi aims to help farmers identify potential crop diseases earlier and make better-informed farming decisions.

---

**Project:** CropSaathi  
**Category:** AI / Machine Learning / Agriculture / Mobile Application  
**Platform:** Android  
**Development Status:** In Progress