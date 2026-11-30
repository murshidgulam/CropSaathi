import React from 'react';

import {
  SafeAreaView,
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import styles from '../styles/screens/myProfileStyles';
import BottomNavigation from '../components/BottomNavigation';

export default function MyProfileScreen({
  userName = 'Farmer',
  userPhone = '',
  farmLocation = '',
  cropsGrown = [],
  setScreen,
  Header,
  BackButton,
  onLogout,
}) {

  const handleTabPress = (tab) => {
    if (tab === 'home') setScreen('home');
    if (tab === 'scan') setScreen('selectCrop');
    if (tab === 'history') setScreen('history');
    if (tab === 'profile') setScreen('profile');
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: onLogout,
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.headerContainer}>
        <Header />
      </View>

      <View style={styles.content}>

        <View style={styles.titleRow}>
          <BackButton
            title="←"
            onPress={() => setScreen('home')}
          />

          <Text style={styles.heading}>My Profile</Text>
        </View>

        <View style={styles.profileSection}>

          <View style={styles.avatar}>
            <Ionicons
              name="person"
              size={48}
              color="#287A49"
            />
          </View>

          <Text style={styles.name}>
            {userName}
          </Text>

          <Text style={styles.phone}>
            {userPhone || 'Phone number not added'}
          </Text>

        </View>

        <View style={styles.farmCard}>
          <Ionicons
            name="leaf-outline"
            size={25}
            color="#287A49"
          />

          <View style={styles.farmDetails}>
            <Text style={styles.farmTitle}>
              Growing with care
            </Text>

            <Text style={styles.farmSubtitle}>
              {farmLocation || 'Farm location not added'}
              {' · '}
              {cropsGrown.length > 0
                ? cropsGrown.join(', ')
                : 'Crops not added'}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => setScreen('editProfile')}
          activeOpacity={0.8}
        >
          <Ionicons
            name="person-outline"
            size={24}
            color="#287A49"
          />

          <View style={styles.menuTextContainer}>
            <Text style={styles.menuTitle}>Edit Profile</Text>
            <Text style={styles.menuSubtitle}>
              Personal and farm details
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={21}
            color="#657568"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => setScreen('settings')}
          activeOpacity={0.8}
        >
          <Ionicons
            name="settings-outline"
            size={24}
            color="#287A49"
          />

          <View style={styles.menuTextContainer}>
            <Text style={styles.menuTitle}>Settings</Text>
            <Text style={styles.menuSubtitle}>
              Language and preferences
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={21}
            color="#657568"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => setScreen('settings')}
          activeOpacity={0.8}
        >
          <Ionicons
            name="globe-outline"
            size={24}
            color="#287A49"
          />

          <View style={styles.menuTextContainer}>
            <Text style={styles.menuTitle}>Language</Text>
            <Text style={styles.menuSubtitle}>English</Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={21}
            color="#657568"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Ionicons
            name="log-out-outline"
            size={24}
            color="#287A49"
          />

          <View style={styles.menuTextContainer}>
            <Text style={styles.menuTitle}>Logout</Text>
            <Text style={styles.menuSubtitle}>
              Return to the login screen
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={21}
            color="#657568"
          />
        </TouchableOpacity>

      </View>

      <BottomNavigation
        activeTab="profile"
        onTabPress={handleTabPress}
      />

    </SafeAreaView>
  );
}