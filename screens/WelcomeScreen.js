import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
} from 'react-native';

import styles from '../styles/screens/welcomeStyles';

export default function WelcomeScreen({ onContinue }) {
  return (
    <View style={styles.container}>

      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      {/* FARM BACKGROUND IMAGE */}
      <ImageBackground
        source={require('../assets/welcome-farm.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >

        {/* LOGO */}
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>🌱</Text>
        </View>

        {/* BOTTOM WHITE CARD */}
        <View style={styles.bottomCard}>

          <Text style={styles.eyebrow}>
            GROW WITH CONFIDENCE
          </Text>

          <Text style={styles.heading}>
            Smart Farming,
            {'\n'}
            Healthy Crops
          </Text>

          <Text style={styles.description}>
            A little care. A healthier harvest.
            {'\n'}
            Spot crop diseases with a simple photo.
          </Text>

          <TouchableOpacity
            style={styles.getStartedButton}
            onPress={onContinue}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>
              Get Started
            </Text>
          </TouchableOpacity>

        </View>

      </ImageBackground>
    </View>
  );
}