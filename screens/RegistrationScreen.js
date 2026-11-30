import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  StatusBar,
  Alert,
  TouchableOpacity,
} from 'react-native';

import styles from '../styles/screens/registrationStyles';

export default function RegistrationScreen({
  setScreen,
  Header,
  BackButton,
  PrimaryButton,
  SecondaryButton,
  onGetOtp,
}) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  function handleRegister() {
    const cleanName = fullName.trim();
    const cleanPhone = phone.replace(/\D/g, '');

    if (!cleanName || !cleanPhone) {
      Alert.alert(
        'Missing information',
        'Please enter your full name and mobile number.'
      );
      return;
    }

    if (!/^[a-zA-Z\s.'-]{2,}$/.test(cleanName)) {
      Alert.alert(
        'Invalid name',
        'Please enter a valid full name.'
      );
      return;
    }

    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      Alert.alert(
        'Invalid mobile number',
        'Please enter a valid 10-digit Indian mobile number.'
      );
      return;
    }

    onGetOtp({
      fullName: cleanName,
      phone: `+91${cleanPhone}`,
      flow: 'register',
    });
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#F5F8F2"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >

        {/* HEADER */}
        <Header />

        {/* BACK BUTTON */}
        <BackButton
          title="← Back"
          onPress={() => setScreen('welcome')}
        />

        {/* HEADING */}
        <Text style={styles.heading}>
          Create an account
        </Text>

        <Text style={styles.subtitle}>
          Join a community of healthier farms.
        </Text>

        {/* FULL NAME */}
        <Text style={styles.label}>
          Full name
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          placeholderTextColor="#829187"
          value={fullName}
          onChangeText={setFullName}
          autoCapitalize="words"
          autoCorrect={false}
          maxLength={60}
        />

        {/* MOBILE NUMBER */}
        <Text style={styles.label}>
          Mobile number
        </Text>

        <View style={styles.phoneInputContainer}>

          <Text style={styles.countryCode}>
            +91
          </Text>

          <View style={styles.phoneDivider} />

          <TextInput
            style={styles.phoneInput}
            placeholder="Enter your mobile number"
            placeholderTextColor="#829187"
            value={phone}
            onChangeText={(value) =>
              setPhone(value.replace(/\D/g, '').slice(0, 10))
            }
            keyboardType="number-pad"
            maxLength={10}
          />

        </View>

        {/* GET OTP BUTTON */}
        <View style={styles.primaryButtonContainer}>
          <PrimaryButton
            title="Get OTP"
            onPress={handleRegister}
          />
        </View>

        {/* GUEST BUTTON */}
        <View style={styles.guestButtonContainer}>
          <SecondaryButton
            title="Continue as Guest"
            onPress={() => setScreen('home')}
          />
        </View>

        {/* TERMS */}
        <Text style={styles.termsText}>
          By joining, you agree to our Terms & Privacy.
        </Text>

        {/* LOGIN LINK */}
        <TouchableOpacity
          style={styles.loginLink}
          onPress={() => setScreen('login')}
        >
          <Text style={styles.loginLinkText}>
            Already registered? Log in
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}