import {
  getAuth,
  signInWithPhoneNumber,
  signOut,
} from '@react-native-firebase/auth';

// SEND OTP TO MOBILE NUMBER
export async function sendPhoneOtp(phoneNumber) {
  if (!phoneNumber || !/^\+[1-9]\d{7,14}$/.test(phoneNumber)) {
    throw new Error('Please provide a valid mobile number.');
  }

  try {
    const authInstance = getAuth();

    const confirmation = await signInWithPhoneNumber(
      authInstance,
      phoneNumber
    );

    console.log('Firebase OTP request successful.');

    return confirmation;
  } catch (error) {
    console.error('OTP sending failed:', error.code, error.message);

    throw new Error(error.message || 'Unable to send OTP. Please try again.');
  }
}

// VERIFY OTP
export async function verifyPhoneOtp(confirmation, otp) {
  if (!confirmation || typeof confirmation.confirm !== 'function') {
    throw new Error('OTP verification session is missing. Please request a new OTP.');
  }

  if (!/^\d{6}$/.test(otp)) {
    throw new Error('Please enter a valid 6-digit OTP.');
  }

  try {
    const result = await confirmation.confirm(otp);

    if (!result || !result.user) {
      throw new Error('Firebase could not verify your account.');
    }

    const idToken = await result.user.getIdToken();

    console.log('Firebase OTP verification successful.');

    return {
      user: result.user,
      idToken,
    };
  } catch (error) {
    console.error('OTP verification failed:', error.code, error.message);

    throw new Error(error.message || 'Invalid OTP. Please try again.');
  }
}

// SIGN OUT FIREBASE USER
export async function signOutFirebaseUser() {
  try {
    await signOut(getAuth());
  } catch (error) {
    console.error('Firebase sign out failed:', error.message);
  }
}