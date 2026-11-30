import React from 'react';
import { Pressable, Text } from 'react-native';

import styles from '../styles/components/secondaryButtonStyles';

export default function SecondaryButton({
  title,
  onPress,
}) {
  return (
    <Pressable
      style={styles.secondaryButton}
      onPress={onPress}
    >
      <Text style={styles.secondaryText}>
        {title}
      </Text>
    </Pressable>
  );
}