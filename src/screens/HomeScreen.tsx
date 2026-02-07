import React from 'react';
import {StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import PortfolioScreen from '../features/portfolio/components/PortfolioScreen';


export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <PortfolioScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});
