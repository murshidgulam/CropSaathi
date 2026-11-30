import React from 'react';

import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StatusBar,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import styles from '../styles/screens/historyStyles';
import BottomNavigation from '../components/BottomNavigation';

export default function HistoryScreen({
  setScreen,
  historyLoaded,
  history,
  onDeleteScan,
  onClearHistory,
  onOpenScan,
  Header,
  BackButton,
}) {

  const confirmDelete = (scanId) => {
    Alert.alert(
      'Delete Scan?',
      'Are you sure you want to delete this scan?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDeleteScan(scanId),
        },
      ]
    );
  };

  const confirmClearAll = () => {
    Alert.alert(
      'Clear All History?',
      'Are you sure you want to permanently delete all your scan history?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete All',
          style: 'destructive',
          onPress: onClearHistory,
        },
      ]
    );
  };

  const handleTabPress = (tab) => {
    if (tab === 'home') {
      setScreen('home');
    } else if (tab === 'scan') {
      setScreen('selectCrop');
    } else if (tab === 'history') {
      setScreen('history');
    } else if (tab === 'profile') {
      Alert.alert('Coming Soon', 'Profile screen will be available soon.');
    }
  };

  const getScanImage = (item) => {
    return item.photo || item.photoUri || item.image || item.uri;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.headerContainer}>
        <Header />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.titleContainer}>

          {BackButton && (
            <View style={styles.backContainer}>
              <BackButton onPress={() => setScreen('home')} />
            </View>
          )}

          <Text style={styles.heading}>
            Scan History
          </Text>

          <Text style={styles.subtitle}>
            Your crop care journey, in one place.
          </Text>

        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>
            {historyLoaded
              ? `${history.length} scans saved`
              : 'Loading scans...'}
          </Text>

          <Text style={styles.summaryDescription}>
            Every check is a step toward healthier crops.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          RECENT SCANS
        </Text>

        {!historyLoaded ? (

          <View style={styles.emptyCard}>
            <ActivityIndicator size="large" color="#287A49" />

            <Text style={styles.description}>
              Loading your saved scans...
            </Text>
          </View>

        ) : history.length === 0 ? (

          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📋</Text>

            <Text style={styles.emptyTitle}>
              No scans yet
            </Text>

            <Text style={styles.description}>
              Your scans will appear here after you complete a photo analysis.
            </Text>
          </View>

        ) : (

          history.map((item) => {

            const imageUri = getScanImage(item);

            return (
              <View style={styles.historyCard} key={item.id}>

                <View style={styles.scanImageContainer}>
                  {imageUri ? (
                    <Image
                      source={{ uri: imageUri }}
                      style={styles.scanImage}
                    />
                  ) : (
                    <View style={styles.imagePlaceholder}>
                      <Text style={styles.placeholderEmoji}>🌱</Text>
                    </View>
                  )}
                </View>

                <View style={styles.scanDetails}>

                  <Text style={styles.cropName}>
                    {item.crop}
                  </Text>

                  <Text style={styles.diseaseName}>
                    {item.disease}
                  </Text>

                  {item.confidence !== undefined && (
                    <Text style={styles.historyConfidence}>
                      Confidence: {item.confidence}%
                    </Text>
                  )}

                  <Text style={styles.date}>
                    {item.date}
                  </Text>

                </View>

                {/* Open this scan's full result */}
                <TouchableOpacity
                  style={styles.arrowButton}
                  onPress={() => onOpenScan(item)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="chevron-forward"
                    size={22}
                    color="#657568"
                  />
                </TouchableOpacity>

                {/* Delete this scan */}
                <TouchableOpacity
                  style={styles.deleteAction}
                  onPress={() => confirmDelete(item.id)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="trash-outline"
                    size={16}
                    color="#B94A42"
                  />

                  <Text style={styles.deleteActionText}>
                    Delete This Scan
                  </Text>
                </TouchableOpacity>

              </View>
            );
          })

        )}

        {historyLoaded && history.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={confirmClearAll}
            activeOpacity={0.8}
          >
            <Ionicons
              name="trash-bin-outline"
              size={17}
              color="#FFFFFF"
              style={styles.clearIcon}
            />

            <Text style={styles.clearButtonText}>
              Clear All History
            </Text>
          </TouchableOpacity>
        )}

      </ScrollView>

      <BottomNavigation
        activeTab="history"
        onTabPress={handleTabPress}
      />

    </SafeAreaView>
  );
}