import React from 'react';
import {View, StyleSheet, ActivityIndicator} from 'react-native';


export function PortfolioSkeleton() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.skeletonLine} />
        <View style={[styles.skeletonLine, styles.skeletonLineLarge]} />
        <View style={styles.skeletonLine} />
      </View>
      
      <View style={styles.filtersContainer}>
        <View style={[styles.skeletonLine, styles.filterSkeleton]} />
        <View style={[styles.skeletonLine, styles.filterSkeletonSmall]} />
      </View>
      
      <View style={styles.listContainer}>
        {Array.from({length: 5}).map((_, i) => (
          <View key={i} style={styles.card}>
            <View style={styles.row}>
              <View style={styles.skeletonCircle} />
              <View style={styles.skeletonTextContainer}>
                <View style={[styles.skeletonLine, styles.skeletonLineMedium]} />
                <View style={[styles.skeletonLine, styles.skeletonLineSmall]} />
              </View>
              <View style={styles.skeletonTextContainerRight}>
                <View style={[styles.skeletonLine, styles.skeletonLineMedium]} />
                <View style={[styles.skeletonLine, styles.skeletonLineSmall]} />
              </View>
            </View>
          </View>
        ))}
      </View>
      
      <ActivityIndicator size="large" color="#246BFD" style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    backgroundColor: '#1A1A24',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  skeletonLine: {
    height: 12,
    backgroundColor: '#2A2A34',
    borderRadius: 4,
    marginBottom: 8,
  },
  skeletonLineSmall: {
    width: '60%',
    height: 10,
  },
  skeletonLineMedium: {
    width: '80%',
  },
  skeletonLineLarge: {
    height: 32,
    width: '70%',
    marginBottom: 12,
  },
  filtersContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  filterSkeleton: {
    flex: 1,
    height: 40,
  },
  filterSkeletonSmall: {
    width: 100,
    height: 40,
  },
  listContainer: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  skeletonCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2A2A34',
  },
  skeletonTextContainer: {
    flex: 1,
  },
  skeletonTextContainerRight: {
    alignItems: 'flex-end',
  },
  loader: {
    marginTop: 32,
  },
});
