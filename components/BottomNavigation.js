import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import styles from '../styles/components/bottomNavigationStyles';

const tabs = [
  {
    id: 'home',
    title: 'Home',
    icon: 'home-outline',
    activeIcon: 'home',
  },
  {
    id: 'scan',
    title: 'Scan',
    icon: 'scan-outline',
    activeIcon: 'scan',
  },
  {
    id: 'history',
    title: 'History',
    icon: 'time-outline',
    activeIcon: 'time',
  },
  {
    id: 'profile',
    title: 'Profile',
    icon: 'person-outline',
    activeIcon: 'person',
  },
];

export default function BottomNavigation({ activeTab, onTabPress }) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <Pressable
            key={tab.id}
            style={styles.tab}
            onPress={() => onTabPress(tab.id)}
            accessibilityRole="button"
            accessibilityLabel={tab.title}
            accessibilityState={{ selected: isActive }}
          >
            <View
              style={[
                styles.iconContainer,
                isActive && styles.activeIconContainer,
              ]}
            >
              <Ionicons
                name={isActive ? tab.activeIcon : tab.icon}
                size={21}
                color={isActive ? '#347B43' : '#718274'}
              />
            </View>

            <Text
              style={[
                styles.label,
                isActive && styles.activeLabel,
              ]}
            >
              {tab.title}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}