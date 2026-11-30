import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';

import styles from '../styles/screens/loginStyles';

export default function LoginScreen({
  setScreen,
  Header,
  BackButton,
  PrimaryButton,
  onGetOtp,
}) {
  const [phone, setPhone] = useState('');

  function handleLogin() {
    const cleanPhone = phone.replace(/\D/g, '');

    if (!cleanPhone) {
      Alert.alert(
        'Missing information',
        'Please enter your mobile number.'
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
      phone: `+91${cleanPhone}`,
      flow: 'login',
    });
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

        {/* HEADER */}
        <Header />

        {/* BACK BUTTON */}
        <BackButton
          title="← Back"
          onPress={() => setScreen('welcome')}
        />

        {/* HEADING */}
        <Text style={styles.heading}>
          Welcome back
        </Text>

        <Text style={styles.subtitle}>
          Your farm's health starts here.
        </Text>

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
            onPress={handleLogin}
          />
        </View>

        {/* REGISTER LINK */}
        <TouchableOpacity
          style={styles.registerLink}
          onPress={() => setScreen('register')}
        >
          <Text style={styles.registerLinkText}>
            Don't have an account? Register
          </Text>
        </TouchableOpacity>

        {/* FOOTER */}
        <Text style={styles.footer}>
          Safe, simple and made for your farm.
        </Text>

      </ScrollView>
    </View>
  );
}