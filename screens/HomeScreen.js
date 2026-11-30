import React from 'react';

import {
  SafeAreaView,
  View,
  Text,
  StatusBar,
  Pressable,
  ImageBackground,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import styles from '../styles/screens/homeStyles';
import BottomNavigation from '../components/BottomNavigation';

import farmingWisdom from '../constants/farmingWisdom';

export default function HomeScreen({
  userName = 'Farmer',
  history = [],
  setScreen,
  Header,
}) {
  const greetingName = userName?.trim() || 'Farmer';

  // DYNAMIC SCAN INSIGHTS
  const totalScans = history.length;

  const cropCounts = {};

  history.forEach((scan) => {
    if (scan.crop) {
      cropCounts[scan.crop] =
        (cropCounts[scan.crop] || 0) + 1;
    }
  });

  const mostScannedCrop = Object.keys(cropCounts).length
    ? Object.keys(cropCounts).sort(
      (a, b) => cropCounts[b] - cropCounts[a]
    )[0]
    : 'No crop data yet';

  const uniqueCrops = Object.keys(cropCounts).length;

  const lastScan = history.length > 0
    ? history[0].date || 'Recently'
    : 'No scans yet';

  // DAILY FARMING WISDOM
  const today = new Date();

  const dayNumber = Math.floor(
    (Date.UTC(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    ) - Date.UTC(today.getFullYear(), 0, 0)) /
    86400000
  );

  const dailyTipIndex = dayNumber % farmingWisdom.length;

  const dailyTip = farmingWisdom[dailyTipIndex];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>

        {/* HEADER */}
        <Header />

        {/* GREETING */}
        <View style={styles.greetingContainer}>
          <Text style={styles.greeting}>
            Good morning, {greetingName}
          </Text>

          <Text style={styles.subtitle}>
            Let's keep your crops healthy.
          </Text>
        </View>

        {/* HERO BANNER */}
        <ImageBackground
          source={require('../assets/home-farm-banner.png')}
          style={styles.heroBanner}
          imageStyle={styles.heroImage}
        >
          <View style={styles.heroOverlay}>
            <Text style={styles.heroEyebrow}>
              YOUR POCKET CROP EXPERT
            </Text>

            <Text style={styles.heroTitle}>
              Healthy leaves.{'\n'}
              Happier harvests.
            </Text>

            <Text style={styles.heroDescription}>
              A quick scan makes a big difference.
            </Text>
          </View>
        </ImageBackground>

        {/* DETECT CROP DISEASE */}
        <View style={styles.detectSection}>
          <Text style={styles.sectionTitle}>
            Check your crop
          </Text>

          <Pressable
            style={styles.detectButton}
            onPress={() => setScreen('selectCrop')}
          >
            <Ionicons
              name="scan-outline"
              size={22}
              color="#FFFFFF"
              style={styles.detectIcon}
            />

            <Text style={styles.detectButtonText}>
              Detect Crop Disease
            </Text>
          </Pressable>
        </View>

        {/* CROPSAATHI INSIGHTS */}
        <View style={styles.insightsCard}>

          <View style={styles.insightsHeader}>
            <Ionicons
              name="bulb-outline"
              size={23}
              color="#258052"
            />

            <Text style={styles.insightsTitle}>
              CropSaathi Insights
            </Text>
          </View>

          <View style={styles.insightRow}>
            <Text style={styles.insightLabel}>
              Most checked crop
            </Text>

            <Text style={styles.insightValue}>
              {mostScannedCrop}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.insightRow}>
            <Text style={styles.insightLabel}>
              Last crop check
            </Text>

            <Text style={styles.insightValue}>
              {lastScan}
            </Text>
          </View>

          <Text style={styles.totalScans}>
            {totalScans} total scans · {uniqueCrops} crops checked
          </Text>

        </View>

        {/* DAILY FARMING WISDOM */}
        <View style={styles.tipCard}>

          <View style={styles.tipIcon}>
            <Ionicons
              name="sunny-outline"
              size={26}
              color="#D69B22"
            />
          </View>

          <View style={styles.tipContent}>

            <Text style={styles.tipTitle}>
              {dailyTip.title}
            </Text>

            <Text style={styles.tipMessage}>
              {dailyTip.message}
            </Text>

          </View>
        </View>

      </View>

      {/* BOTTOM NAVIGATION */}
      <BottomNavigation
        activeTab="home"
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
            setScreen('profile');
          }
        }}
      />

    </SafeAreaView>
  );
}