import React from 'react';
import {FlatList, View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import type {AssetPosition} from '../types/portfolio.types';
import {AssetRow} from './AssetRow';
import {PriceErrorBanner} from './PriceErrorBanner';
import { colors } from '@/constants/colors';

interface PortfolioHoldingsListProps {
  positions: AssetPosition[];
  pricesLoading: boolean;
  pricesError: Error | null;
  onSeeAll?: () => void;
}


export function PortfolioHoldingsList({
  positions,
  pricesLoading,
  pricesError,
  onSeeAll,
}: PortfolioHoldingsListProps) {
  const renderItem = ({item}: {item: AssetPosition}) => (
    <AssetRow position={item} pricesLoading={pricesLoading} />
  );
  
  const ListHeaderComponent = pricesError ? (
    <PriceErrorBanner message="Some prices may be outdated" />
  ) : null;
  
  const ListEmptyComponent = (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No holdings found</Text>
    </View>
  );

  const handleSeeAll = () => {
    console.log('Navigate to AI Predictions Hub');
    onSeeAll?.();
  };
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Holdings</Text>
        <TouchableOpacity onPress={handleSeeAll} activeOpacity={0.7}>
          <Text style={styles.seeAllText}>See All →</Text>
        </TouchableOpacity>
      </View> 
      <FlatList
        data={positions}
        renderItem={renderItem}
        keyExtractor={(item) => item.coinId}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
        initialNumToRender={10}
        windowSize={10}
        getItemLayout={(data, index) => ({
          length: 88, 
          offset: 88 * index,
          index,
        })}
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={ListEmptyComponent}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 30,
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#A0A0A0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.white,
  },
  listContent: {
    // paddingBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '500',
  },
});
