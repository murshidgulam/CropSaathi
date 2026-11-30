import React, { useState } from 'react';

import {
  Alert,
} from 'react-native';

// SCREENS
import WelcomeScreen from './screens/WelcomeScreen';
import RegistrationScreen from './screens/RegistrationScreen';
import LoginScreen from './screens/LoginScreen';
import OtpVerificationScreen from './screens/OtpVerificationScreen';
import HomeScreen from './screens/HomeScreen';
import SelectCropScreen from './screens/SelectCropScreen';
import ScanScreen from './screens/ScanScreen';
import ReviewPhotoScreen from './screens/ReviewPhotoScreen';
import ResultScreen from './screens/ResultScreen';
import HistoryScreen from './screens/HistoryScreen';
import MyProfileScreen from './screens/MyProfileScreen';
import EditProfileScreen from './screens/EditProfileScreen';

// REUSABLE COMPONENTS
import Header from './components/Header';
import PrimaryButton from './components/PrimaryButton';
import SecondaryButton from './components/SecondaryButton';
import BackButton from './components/BackButton';
import Tip from './components/Tip';

// CONSTANTS
import crops from './constants/crops';

// SERVICES
import {
  saveScanToBackend,
} from './services/apiService';

import {
  saveScanHistory,
} from './services/historyService';

import {
  predictDisease,
} from './services/aiService';

import {
  openCameraPicker,
  openGalleryPicker,
} from './services/imagePickerService';

import {
  sendPhoneOtp,
  verifyPhoneOtp,
} from './services/firebaseAuthService';

import {
  registerUserOnBackend,
  loginUserOnBackend,
} from './services/authApiService';

// HOOKS
import useCropDiseaseModel from './hooks/useCropDiseaseModel';
import useScanHistory from './hooks/useScanHistory';

// DISEASE GUIDANCE
import diseaseGuidance from './diseaseGuidance';

export default function App() {

  // SCREEN STATE
  const [screen, setScreen] = useState('welcome');

  // CURRENT USER
  const [userName, setUserName] = useState('Farmer');
  const [userPhone, setUserPhone] = useState('');

  // FARMER PROFILE DETAILS
  const [profileImage, setProfileImage] = useState(null);
  const [farmLocation, setFarmLocation] = useState('');
  const [cropsGrown, setCropsGrown] = useState([]);

  // OTP DETAILS
  const [otpDetails, setOtpDetails] = useState(null);
  const [otpConfirmation, setOtpConfirmation] = useState(null);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);

  // CROP AND PHOTO STATE
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [photo, setPhoto] = useState(null);

  // AI STATE
  const {
    modelSession,
    modelLoading,
    modelError,
  } = useCropDiseaseModel();

  const [predictedClass, setPredictedClass] = useState(null);
  const [predictionConfidence, setPredictionConfidence] = useState(null);
  const [isPredicting, setIsPredicting] = useState(false);

  // SELECTED HISTORY SCAN
  const [selectedHistoryScan, setSelectedHistoryScan] = useState(null);

  // HISTORY STATE
  const {
    history,
    historyLoaded,
    setHistory,
    handleDeleteScan,
    handleClearHistory,
  } = useScanHistory();

  // CURRENT DISEASE GUIDANCE
  const currentDiseaseGuidance = predictedClass
    ? diseaseGuidance[predictedClass] || null
    : null;

  // SEND FIREBASE OTP
  async function handleGetOtp(details) {
    if (isSendingOtp) return;

    setIsSendingOtp(true);

    try {
      const confirmation = await sendPhoneOtp(details.phone);

      setOtpDetails(details);
      setOtpConfirmation(confirmation);

      setScreen('otp');

      Alert.alert(
        'OTP Sent',
        `A verification code has been sent to ${details.phone}.`
      );

    } catch (error) {
      console.error('OTP sending error:', error);

      Alert.alert(
        'Unable to send OTP',
        error.message || 'Please try again.'
      );

    } finally {
      setIsSendingOtp(false);
    }
  }

  // VERIFY FIREBASE OTP
  async function handleVerifyOtp(code) {
    if (isVerifyingOtp) return;

    if (!otpConfirmation) {
      Alert.alert(
        'OTP Session Expired',
        'Please request a new OTP.'
      );

      return;
    }

    setIsVerifyingOtp(true);

    try {
      // VERIFY OTP WITH FIREBASE
      const { user, idToken } = await verifyPhoneOtp(
        otpConfirmation,
        code
      );

      console.log(
        'Firebase user verified:',
        user.uid
      );

      // REGISTRATION FLOW
      if (otpDetails?.flow === 'register') {

        const registeredUser = await registerUserOnBackend(
          otpDetails.fullName,
          idToken
        );

        console.log(
          'CropSaathi registration successful:',
          registeredUser.id
        );

        setUserName(
          registeredUser.fullName || otpDetails.fullName || 'Farmer'
        );

        setUserPhone(otpDetails.phone || '');

        setOtpConfirmation(null);
        setOtpDetails(null);

        Alert.alert(
          'Registration Successful',
          'Welcome to CropSaathi!',
          [
            {
              text: 'Continue',
              onPress: () => setScreen('home')
            }
          ]
        );

        return;
      }

      // LOGIN FLOW
      if (otpDetails?.flow === 'login') {

        const loggedInUser = await loginUserOnBackend(idToken);

        console.log(
          'CropSaathi login successful:',
          loggedInUser.id
        );

        setUserName(
          loggedInUser.fullName || 'Farmer'
        );

        setUserPhone(otpDetails.phone || '');

        setOtpConfirmation(null);
        setOtpDetails(null);

        Alert.alert(
          'Login Successful',
          `Welcome back, ${loggedInUser.fullName}!`,
          [
            {
              text: 'Continue',
              onPress: () => setScreen('home')
            }
          ]
        );

        return;
      }

      throw new Error('Invalid authentication flow.');

    } catch (error) {
      console.error('OTP verification error:', error);

      Alert.alert(
        'Verification Failed',
        error.message || 'Unable to verify OTP. Please try again.'
      );

    } finally {
      setIsVerifyingOtp(false);
    }
  }

  // RESEND FIREBASE OTP
  async function handleResendOtp() {
    if (!otpDetails) return;

    await handleGetOtp(otpDetails);
  }

  // SELECT CROP
  function continueToPhoto() {
    if (!selectedCrop) {
      Alert.alert(
        'Select a crop',
        'Please select your crop first.'
      );

      return;
    }

    setSelectedHistoryScan(null);
    setPhoto(null);
    setPredictedClass(null);
    setPredictionConfidence(null);
    setScreen('photo');
  }

  // OPEN CAMERA
  async function openCamera() {
    try {
      const imageUri = await openCameraPicker();

      if (imageUri) {
        setPhoto(imageUri);
        setScreen('preview');
      }

    } catch (error) {
      console.error('Camera error:', error);

      Alert.alert(
        'Camera error',
        error.message || 'Unable to open the camera.'
      );
    }
  }

  // OPEN GALLERY
  async function openGallery() {
    try {
      const imageUri = await openGalleryPicker();

      if (imageUri) {
        setPhoto(imageUri);
        setScreen('preview');
      }

    } catch (error) {
      console.error('Gallery error:', error);

      Alert.alert(
        'Gallery error',
        error.message || 'Unable to open your gallery.'
      );
    }
  }

  // DETECT DISEASE
  async function detectDisease() {
    if (isPredicting) return;

    if (!photo) {
      Alert.alert(
        'Photo missing',
        'Please select a photo first.'
      );

      return;
    }

    if (!modelSession) {
      Alert.alert(
        'AI model not ready',
        modelError || 'Please wait for the AI model to load.'
      );

      return;
    }

    setIsPredicting(true);

    try {
      const prediction = await predictDisease(
        photo,
        modelSession
      );

      if (!prediction.valid) {
        Alert.alert(
          'Photo quality problem',
          prediction.message
        );

        return;
      }

      const predictedLabel = prediction.predictedLabel;
      const confidence = prediction.confidence;

      if (confidence <= 60) {
        setPredictedClass(null);
        setPredictionConfidence(null);

        Alert.alert(
          'Not Sure',
          `CropSaathi is not confident enough to identify this disease (${confidence}%). Please upload another clear leaf photo or consult an agriculture specialist for expert advice.`
        );

        return;
      }

      const predictedCrop = predictedLabel.split('_')[0];

      if (
        !predictedCrop ||
        predictedCrop.toLowerCase() !== selectedCrop.toLowerCase()
      ) {
        Alert.alert(
          'Crop mismatch',
          `You selected ${selectedCrop}, but the model identified a ${predictedCrop} class. Please check the selected crop and photo, then try again.`
        );

        return;
      }

      const guidance = diseaseGuidance[predictedLabel];

      if (!guidance) {
        throw new Error(
          `No disease guidance found for ${predictedLabel}.`
        );
      }

      setPredictedClass(predictedLabel);
      setPredictionConfidence(confidence);

      const newScan = {
        id: Date.now().toString(),
        crop: selectedCrop,
        disease: guidance.name,
        predictedClass: predictedLabel,
        confidence,
        date: new Date().toLocaleDateString(),
        photo: photo,
        symptoms: guidance.symptoms,
        cause: guidance.cause,
        prevention: guidance.prevention,
        action: guidance.action,
      };

      const backendScanId = await saveScanToBackend(newScan);

      const savedScan = {
        ...newScan,
        backendId: backendScanId,
      };

      const updatedHistory = [
        savedScan,
        ...history,
      ];

      await saveScanHistory(updatedHistory);

      setHistory(updatedHistory);

      // Ensure the result belongs to the new AI scan
      setSelectedHistoryScan(null);

      setScreen('result');

      console.log('AI prediction:', predictedLabel);
      console.log('AI confidence:', confidence + '%');

    } catch (error) {
      console.error(
        'CropSaathi prediction failed:',
        error
      );

      Alert.alert(
        'Prediction failed',
        error.message || 'Unable to analyse this leaf image.'
      );

    } finally {
      setIsPredicting(false);
    }
  }

  // OPEN SAVED HISTORY SCAN
  function openHistoryScan(item) {
    setSelectedHistoryScan(item);
    setScreen('result');
  }

  // SAVE UPDATED FARMER PROFILE
  function handleSaveProfile(profileData) {
    setUserName(profileData.userName);
    setUserPhone(profileData.userPhone);
    setProfileImage(profileData.profileImage);
    setFarmLocation(profileData.farmLocation);
    setCropsGrown(profileData.cropsGrown);

    setScreen('profile');

    Alert.alert(
      'Profile Updated',
      'Your profile details have been saved successfully.'
    );
  }

  // START NEW SCAN
  function startNewScan() {
    setSelectedHistoryScan(null);
    setPhoto(null);
    setSelectedCrop(null);
    setPredictedClass(null);
    setPredictionConfidence(null);
    setScreen('home');
  }

  // REUSABLE COMPONENT WRAPPERS
  const HeaderComponent = () => <Header />;

  const PrimaryButtonComponent = (props) => (
    <PrimaryButton {...props} />
  );

  const SecondaryButtonComponent = (props) => (
    <SecondaryButton {...props} />
  );

  const BackButtonComponent = (props) => (
    <BackButton {...props} />
  );

  const TipComponent = (props) => (
    <Tip {...props} />
  );

  // WELCOME SCREEN
  if (screen === 'welcome') {
    return (
      <WelcomeScreen
        onContinue={() => setScreen('register')}
      />
    );
  }

  // REGISTRATION SCREEN
  if (screen === 'register') {
    return (
      <RegistrationScreen
        setScreen={setScreen}
        Header={HeaderComponent}
        BackButton={BackButtonComponent}
        PrimaryButton={PrimaryButtonComponent}
        SecondaryButton={SecondaryButtonComponent}
        onGetOtp={handleGetOtp}
      />
    );
  }

  // LOGIN SCREEN
  if (screen === 'login') {
    return (
      <LoginScreen
        setScreen={setScreen}
        Header={HeaderComponent}
        BackButton={BackButtonComponent}
        PrimaryButton={PrimaryButtonComponent}
        onGetOtp={handleGetOtp}
      />
    );
  }

  // OTP VERIFICATION SCREEN
  if (screen === 'otp') {
    return (
      <OtpVerificationScreen
        setScreen={setScreen}
        Header={HeaderComponent}
        BackButton={BackButtonComponent}
        PrimaryButton={PrimaryButtonComponent}
        otpDetails={otpDetails}
        onVerifyOtp={handleVerifyOtp}
        onResendOtp={handleResendOtp}
        isVerifyingOtp={isVerifyingOtp}
        isSendingOtp={isSendingOtp}
      />
    );
  }

  // HOME SCREEN
  if (screen === 'home') {
    return (
      <HomeScreen
        userName={userName}
        history={history}
        setScreen={setScreen}
        Header={HeaderComponent}
      />
    );
  }

  // SELECT CROP SCREEN
  if (screen === 'selectCrop') {
    return (
      <SelectCropScreen
        crops={crops}
        selectedCrop={selectedCrop}
        setSelectedCrop={setSelectedCrop}
        continueToPhoto={continueToPhoto}
        setScreen={setScreen}
        Header={HeaderComponent}
        PrimaryButton={PrimaryButtonComponent}
        Tip={TipComponent}
        BackButton={BackButtonComponent}
      />
    );
  }

  // SCAN SCREEN
  if (screen === 'photo') {
    return (
      <ScanScreen
        setScreen={setScreen}
        openCamera={openCamera}
        openGallery={openGallery}
        Header={HeaderComponent}
        BackButton={BackButtonComponent}
        Tip={TipComponent}
      />
    );
  }

  // REVIEW PHOTO SCREEN
  if (screen === 'preview') {
    return (
      <ReviewPhotoScreen
        photo={photo}
        selectedCrop={selectedCrop}
        setScreen={setScreen}
        isPredicting={isPredicting}
        detectDisease={detectDisease}
        modelSession={modelSession}
        Header={HeaderComponent}
        PrimaryButton={PrimaryButtonComponent}
        SecondaryButton={SecondaryButtonComponent}
        BackButton={BackButtonComponent}
        Tip={TipComponent}
      />
    );
  }

  // RESULT SCREEN
  if (screen === 'result') {

    const historyGuidance = selectedHistoryScan
      ? {
        name: selectedHistoryScan.disease,
        symptoms: selectedHistoryScan.symptoms,
        cause: selectedHistoryScan.cause,
        prevention: selectedHistoryScan.prevention,
        action: selectedHistoryScan.action,
      }
      : currentDiseaseGuidance;

    return (
      <ResultScreen
        photo={
          selectedHistoryScan
            ? selectedHistoryScan.photo
            : photo
        }
        selectedCrop={
          selectedHistoryScan
            ? selectedHistoryScan.crop
            : selectedCrop
        }
        setScreen={setScreen}
        currentDiseaseGuidance={historyGuidance}
        predictionConfidence={
          selectedHistoryScan
            ? selectedHistoryScan.confidence
            : predictionConfidence
        }
        startNewScan={startNewScan}
        isHistoryResult={!!selectedHistoryScan}
        onBack={() => {
          setSelectedHistoryScan(null);
          setScreen('history');
        }}
        Header={HeaderComponent}
        BackButton={BackButtonComponent}
        PrimaryButton={PrimaryButtonComponent}
        SecondaryButton={SecondaryButtonComponent}
      />
    );
  }

  // HISTORY SCREEN
  if (screen === 'history') {
    return (
      <HistoryScreen
        setScreen={setScreen}
        historyLoaded={historyLoaded}
        history={history}
        onDeleteScan={handleDeleteScan}
        onClearHistory={handleClearHistory}
        onOpenScan={openHistoryScan}
        Header={HeaderComponent}
        BackButton={BackButtonComponent}
      />
    );
  }

  // MY PROFILE SCREEN
  if (screen === 'profile') {
    return (
      <MyProfileScreen
        userName={userName}
        userPhone={userPhone}
        profileImage={profileImage}
        farmLocation={farmLocation}
        cropsGrown={cropsGrown}
        setScreen={setScreen}
        Header={HeaderComponent}
        BackButton={BackButtonComponent}
        onLogout={() => {
          setSelectedHistoryScan(null);
          setUserName('Farmer');
          setUserPhone('');
          setScreen('welcome');
        }}
      />
    );
  }

  // EDIT PROFILE SCREEN
  if (screen === 'editProfile') {
    return (
      <EditProfileScreen
        userName={userName}
        userPhone={userPhone}
        profileImage={profileImage}
        farmLocation={farmLocation}
        cropsGrown={cropsGrown}
        setScreen={setScreen}
        Header={HeaderComponent}
        BackButton={BackButtonComponent}
        onSave={handleSaveProfile}
      />
    );
  }



  return null;
}

