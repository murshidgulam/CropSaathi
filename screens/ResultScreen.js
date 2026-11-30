import React from 'react';

import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  StatusBar,
  Alert,
} from 'react-native';

import styles from '../styles/screens/resultStyles';
import BottomNavigation from '../components/BottomNavigation';

export default function ResultScreen({
  photo,
  selectedCrop,
  setScreen,
  currentDiseaseGuidance,
  predictionConfidence,
  startNewScan,
  isHistoryResult = false,
  onBack,
  Header,
  BackButton,
  PrimaryButton,
}) {

  // HANDLE BOTTOM NAVIGATION
  function handleTabPress(tab) {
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
  }

  // HANDLE BACK BUTTON
  function handleBack() {
    if (isHistoryResult && onBack) {
      onBack();
    } else {
      setScreen('preview');
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.headerContainer}>
        <Header />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* BACK BUTTON */}
        <View style={styles.backContainer}>
          <BackButton
            title={
              isHistoryResult
                ? '← Back to History'
                : '← Back to photo'
            }
            onPress={handleBack}
          />
        </View>

        {/* RESULT HEADING */}
        <Text style={styles.heading}>
          Scan result
        </Text>

        <Text style={styles.subtitle}>
          Saved to your history
        </Text>

        {/* SCANNED PHOTO */}
        {photo && (
          <Image
            source={{ uri: photo }}
            style={styles.previewImage}
          />
        )}

        {/* CROP INFORMATION */}
        <View style={styles.cropInfo}>
          <Text style={styles.cropName}>
            {selectedCrop || 'Unknown crop'}
          </Text>

          <View style={styles.statusBadge}>
            <Text style={styles.statusBadgeText}>
              Analysis complete
            </Text>
          </View>
        </View>

        {/* DISEASE NAME */}
        <Text style={styles.diseaseName}>
          {currentDiseaseGuidance?.name || 'Prediction unavailable'}
        </Text>

        {/* DISEASE PREDICTION */}
        <Text style={styles.section}>
          DISEASE PREDICTION
        </Text>

        <View style={styles.cardRow}>

          <View style={styles.smallCard}>
            <Text style={styles.infoTitle}>
              Prediction
            </Text>

            <Text style={styles.infoText}>
              {currentDiseaseGuidance?.name || 'Not available'}
            </Text>
          </View>

          <View style={styles.smallCard}>
            <Text style={styles.infoTitle}>
              Confidence
            </Text>

            <Text style={styles.confidenceText}>
              {predictionConfidence !== null &&
              predictionConfidence !== undefined
                ? `${predictionConfidence}%`
                : 'Not available'}
            </Text>
          </View>

        </View>

        {/* FARMER GUIDANCE */}
        <Text style={styles.section}>
          FARMER GUIDANCE
        </Text>

        <View style={styles.cardRow}>

          <View style={styles.guidanceCard}>
            <Text style={styles.infoTitle}>
              Symptoms
            </Text>

            <Text style={styles.infoText}>
              {currentDiseaseGuidance?.symptoms || 'Information unavailable.'}
            </Text>
          </View>

          <View style={styles.guidanceCard}>
            <Text style={styles.infoTitle}>
              Possible cause
            </Text>

            <Text style={styles.infoText}>
              {currentDiseaseGuidance?.cause || 'Information unavailable.'}
            </Text>
          </View>

        </View>

        <View style={styles.cardRow}>

          <View style={styles.guidanceCard}>
            <Text style={styles.infoTitle}>
              Prevention
            </Text>

            <Text style={styles.infoText}>
              {currentDiseaseGuidance?.prevention || 'Information unavailable.'}
            </Text>
          </View>

          <View style={styles.guidanceCard}>
            <Text style={styles.infoTitle}>
              Treatment
            </Text>

            <Text style={styles.infoText}>
              {currentDiseaseGuidance?.action || 'Information unavailable.'}
            </Text>
          </View>

        </View>

        {/* DISCLAIMER */}
        <Text style={styles.disclaimer}>
          AI guidance is not a final diagnosis.
          Confirm with a local agriculture expert before
          using any pesticide.
        </Text>

        {/* NEW SCAN BUTTON - ONLY FOR NEW AI RESULTS */}
        {!isHistoryResult && (
          <View style={styles.buttonContainer}>
            <PrimaryButton
              title="Scan another leaf"
              onPress={startNewScan}
            />
          </View>
        )}

      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.footer}>
        <BottomNavigation
          activeTab="scan"
          onTabPress={handleTabPress}
        />
      </View>

    </SafeAreaView>
  );
}