import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

interface PriceErrorBannerProps {
  message: string;
}


export function PriceErrorBanner({message}: PriceErrorBannerProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>⚠️ {message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 184, 0, 0.2)',
  },
  text: {
    fontSize: 14,
    color: '#FFB800',
  },
});
