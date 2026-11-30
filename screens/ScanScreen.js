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

import styles from '../styles/screens/scanStyles';
import BottomNavigation from '../components/BottomNavigation';

export default function ScanScreen({
  setScreen,
  openCamera,
  openGallery,
  Header,
  BackButton,
  Tip,
}) {
  function handleTabPress(tab) {
    if (tab === 'home') setScreen('home');
    if (tab === 'scan') setScreen('selectCrop');
    if (tab === 'history') setScreen('history');

    if (tab === 'profile') {
      Alert.alert('Coming Soon', 'Profile screen is coming soon!');
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.headerContainer}>
        <Header />
      </View>

      <View style={styles.content}>

        <View style={styles.backContainer}>
          <BackButton onPress={() => setScreen('selectCrop')} />
        </View>

        <Text style={styles.heading}>
          Detect crop disease
        </Text>

        <Text style={styles.subtitle}>
          Start with one clear photo of a leaf.
        </Text>

        {/* PHOTO SELECTION AREA */}
        <Pressable
          style={styles.uploadArea}
          onPress={openGallery}
        >
          <Ionicons
            name="leaf-outline"
            size={68}
            color="#25834F"
            style={styles.leafIcon}
          />

          <Text style={styles.uploadTitle}>
            Add a leaf photo
          </Text>

          <Text style={styles.uploadDescription}>
            Take a photo or choose one
            {'\n'}
            from your gallery.
          </Text>
        </Pressable>

        {/* CAMERA BUTTON */}
        <Pressable
          style={styles.cameraButton}
          onPress={openCamera}
        >
          <Ionicons
            name="camera-outline"
            size={27}
            color="#FFFFFF"
            style={styles.buttonIcon}
          />

          <Text style={styles.cameraButtonText}>
            Take photo
          </Text>
        </Pressable>

        {/* GALLERY BUTTON */}
        <Pressable
          style={styles.galleryButton}
          onPress={openGallery}
        >
          <Ionicons
            name="images-outline"
            size={27}
            color="#25834F"
            style={styles.buttonIcon}
          />

          <Text style={styles.galleryButtonText}>
            Upload from gallery
          </Text>
        </Pressable>

        {/* ORIGINAL GUIDANCE CARD */}
        <View style={styles.tipContainer}>
          <Tip
            title="For the clearest result"
            message="Use daylight. Keep one leaf in focus and include the affected area."
          />
        </View>

      </View>

      {/* FIXED BOTTOM NAVIGATION */}
      <View style={styles.footer}>
        <BottomNavigation
          activeTab="scan"
          onTabPress={handleTabPress}
        />
      </View>

    </SafeAreaView>
  );
}