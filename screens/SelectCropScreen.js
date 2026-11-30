import React from 'react';

import {
  SafeAreaView,
  View,
  Text,
  StatusBar,
  Pressable,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import styles from '../styles/screens/selectCropStyles';
import BottomNavigation from '../components/BottomNavigation';

export default function DetectDiseaseScreen({
  crops,
  selectedCrop,
  setSelectedCrop,
  continueToPhoto,
  setScreen,
  Header,
  PrimaryButton,
  Tip,
  BackButton,
}) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      {/* FIXED HEADER */}
      <View style={styles.headerContainer}>
        <Header />
      </View>

      {/* MAIN CONTENT - NO SCROLL */}
      <View style={styles.content}>

        {/* BACK BUTTON */}
        {BackButton && (
          <View style={styles.backContainer}>
            <BackButton onPress={() => setScreen('home')} />
          </View>
        )}

        {/* CROP SELECTION CARD */}
        <View style={styles.card}>

          <Ionicons
            name="leaf"
            size={34}
            color="#43844D"
            style={styles.cardIcon}
          />

          <Text style={styles.cardTitle}>
            Select Your Crop
          </Text>

          <Text style={styles.description}>
            Choose one crop to continue with disease detection.
          </Text>

          <Text style={styles.section}>
            AVAILABLE CROPS
          </Text>

          {/* CROP GRID */}
          <View style={styles.grid}>
            {crops.map((crop) => {
              const selected = selectedCrop === crop.name;

              return (
                <Pressable
                  key={crop.name}
                  onPress={() => setSelectedCrop(crop.name)}
                  accessibilityRole="button"
                  accessibilityLabel={`Select ${crop.name}`}
                  accessibilityState={{ selected }}
                  style={[
                    styles.crop,
                    { backgroundColor: crop.color },
                    selected && styles.selected,
                  ]}
                >
                  {selected && (
                    <View style={styles.selectedBadge}>
                      <Ionicons
                        name="checkmark"
                        size={13}
                        color="#FFFFFF"
                      />
                    </View>
                  )}

                  <Text style={styles.cropEmoji}>
                    {crop.emoji}
                  </Text>

                  <Text style={styles.cropName}>
                    {crop.name}
                  </Text>

                  {selected && (
                    <Text style={styles.selectedText}>
                      Selected
                    </Text>
                  )}
                </Pressable>
              );
            })}
          </View>

          {/* CONTINUE BUTTON */}
          <View style={styles.continueButton}>
            <PrimaryButton
              title="Continue →"
              onPress={continueToPhoto}
              disabled={!selectedCrop}
            />
          </View>

        </View>

        {/* PHOTO TIP */}
        <View style={styles.tipContainer}>
          <Tip
            title="Photo tip"
            message="Take a clear photo of the affected leaf in natural daylight for better disease detection."
          />
        </View>

      </View>

      {/* FIXED BOTTOM NAVIGATION */}
      <View style={styles.footer}>
        <BottomNavigation
          activeTab="scan"
          onTabPress={(tab) => {
            if (tab === 'home') {
              setScreen('home');
            }

            if (tab === 'scan') {
              setScreen('selectCrop');
            }

            if (tab === 'history') {
              setScreen('history');
            }

            if (tab === 'profile') {
              Alert.alert(
                'Coming Soon',
                'Profile screen is coming soon!'
              );
            }
          }}
        />
      </View>

    </SafeAreaView>
  );
}