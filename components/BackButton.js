import React from 'react';
import { Pressable, Text } from 'react-native';

import styles from '../styles/components/backButtonStyles';

export default function BackButton({
  title = '← Back',
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.backButton}
    >
      <Text style={styles.back}>
        {title}
      </Text>
    </Pressable>
  );
}