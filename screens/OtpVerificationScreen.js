import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Alert,
} from 'react-native';

import styles from '../styles/screens/otpVerificationStyles';

export default function OtpVerificationScreen({
  setScreen,
  Header,
  BackButton,
  PrimaryButton,
  otpDetails,
  onVerifyOtp,
  onResendOtp,
  isVerifyingOtp = false,
  isSendingOtp = false,
}) {
  const [otp, setOtp] = useState('');

  const phone = otpDetails?.phone || '';
  const flow = otpDetails?.flow || 'login';

  // VERIFY OTP
  async function handleVerify() {
    if (otp.length !== 6) {
      Alert.alert(
        'Invalid OTP',
        'Please enter the complete 6-digit OTP.'
      );
      return;
    }

    if (isVerifyingOtp) return;

    if (typeof onVerifyOtp !== 'function') {
      Alert.alert(
        'Verification unavailable',
        'OTP verification is not connected.'
      );
      return;
    }

    await onVerifyOtp(otp);
  }

  // RESEND OTP
  async function handleResend() {
    if (isSendingOtp) return;

    if (typeof onResendOtp !== 'function') {
      Alert.alert(
        'Resend unavailable',
        'OTP resend is not connected.'
      );
      return;
    }

    setOtp('');
    await onResendOtp();
  }

  // CHANGE MOBILE NUMBER
  function handleChangeNumber() {
    setOtp('');

    setScreen(
      flow === 'register' ? 'register' : 'login'
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#F5F8F2"
        barStyle="dark-content"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Header />

        <BackButton
          title="← Back"
          onPress={handleChangeNumber}
        />

        <Text style={styles.heading}>
          Verify your number
        </Text>

        <Text style={styles.subtitle}>
          We've sent a verification code to
        </Text>

        <Text style={styles.phoneNumber}>
          {phone}
        </Text>

        <Text style={styles.label}>
          Enter 6-digit OTP
        </Text>

        <TextInput
          style={styles.otpInput}
          value={otp}
          onChangeText={(value) =>
            setOtp(
              value.replace(/\D/g, '').slice(0, 6)
            )
          }
          keyboardType="number-pad"
          maxLength={6}
          placeholder="------"
          placeholderTextColor="#A2AEA4"
          textAlign="center"
          autoFocus
          editable={!isVerifyingOtp}
        />

        <View style={styles.verifyButtonContainer}>
          <PrimaryButton
            title={
              isVerifyingOtp
                ? 'Verifying...'
                : 'Verify OTP'
            }
            onPress={handleVerify}
            disabled={isVerifyingOtp || isSendingOtp}
          />
        </View>

        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>
            Didn't receive the code?
          </Text>

          <TouchableOpacity
            onPress={handleResend}
            disabled={isSendingOtp || isVerifyingOtp}
          >
            <Text style={styles.resendLink}>
              {isSendingOtp ? 'Sending...' : 'Resend OTP'}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.changeNumberButton}
          onPress={handleChangeNumber}
          disabled={isVerifyingOtp}
        >
          <Text style={styles.changeNumberText}>
            Change mobile number
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Your account security matters to us.
        </Text>

      </ScrollView>
    </View>
  );
}