import React, {useMemo} from 'react';
import {View, ScrollView, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useQueryClient} from '@tanstack/react-query';
import {useComputedPortfolioPositions} from '../hooks/useComputedPortfolioPositions';
import {usePortfolioUIStore} from '../store/usePortfolioUIStore';
import {ConnectionStatusBanner} from './ConnectionStatusBanner';
import {PortfolioHeader} from './PortfolioHeader';
import {PortfolioHoldingsList} from './PortfolioHoldingsList';
import {PortfolioErrorCard} from './PortfolioErrorCard';
import {PortfolioSkeleton} from './PortfolioSkeleton';
import {QuickActions} from './QuickActions';
import {AIInsightsSection} from './AIInsightsSection';
import {MarketMoversSection} from './MarketMoversSection';
import {EmptyPortfolioState} from './EmptyPortfolioState';
import { colors } from '../../../constants/colors';


export default function PortfolioScreen() {
  const {
    positions,
    metrics,
    isLoading,
    isError,
    holdingsError,
    pricesError,
    holdingsLoading,
    pricesLoading,
  } = useComputedPortfolioPositions();
  
  const uiState = usePortfolioUIStore();
  const queryClient = useQueryClient();
  
  const filteredAndSortedPositions = useMemo(() => {
    let filtered = [...positions];
    
    if (uiState.searchQuery) {
      const query = uiState.searchQuery.toLowerCase();
      filtered = filtered.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.symbol.toLowerCase().includes(query)
      );
    }
    
    if (uiState.filterByPnl !== 'all') {
      filtered = filtered.filter(p => {
        if (!p.unrealizedPnl) return uiState.filterByPnl === 'neutral';
        if (uiState.filterByPnl === 'profit') return p.unrealizedPnl > 0;
        if (uiState.filterByPnl === 'loss') return p.unrealizedPnl < 0;
        return true;
      });
    }
    
    filtered.sort((a, b) => {
      let aVal: number | string = 0;
      let bVal: number | string = 0;
      
      switch (uiState.sortBy) {
        case 'value':
          aVal = a.currentValue ?? 0;
          bVal = b.currentValue ?? 0;
          break;
        case 'pnl':
          aVal = a.unrealizedPnl ?? 0;
          bVal = b.unrealizedPnl ?? 0;
          break;
        case 'pnlPercent':
          aVal = a.unrealizedPnlPercent ?? 0;
          bVal = b.unrealizedPnlPercent ?? 0;
          break;
        case 'name':
          aVal = a.name;
          bVal = b.name;
          break;
        case 'quantity':
          aVal = a.quantity;
          bVal = b.quantity;
          break;
      }
      
      const comparison =
        typeof aVal === 'string' ? aVal.localeCompare(bVal as string) : aVal - (bVal as number);
      
      return uiState.sortDirection === 'asc' ? comparison : -comparison;
    });
    
    return filtered;
  }, [
    positions,
    uiState.searchQuery,
    uiState.filterByPnl,
    uiState.sortBy,
    uiState.sortDirection,
  ]);
  
  const handleRetry = () => {
    queryClient.invalidateQueries();
  };
  
  if (holdingsError && !holdingsLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <PortfolioErrorCard message="Couldn't load portfolio" onRetry={handleRetry} />
      </SafeAreaView>
    );
  }
  
  if (isLoading && positions.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <PortfolioSkeleton />
      </SafeAreaView>
    );
  }

  if (!isLoading && positions.length === 0 && !holdingsError) {
    return (
      <View style={styles.container}>
        <EmptyPortfolioState
          onConnectWallet={() => {
            console.log('Connect Wallet pressed');
          }}
          onAddManually={() => {
            console.log('Add Manually pressed');
          }}
          onSeeAllTrending={() => {
            console.log('See All Trending pressed');
          }}
        />
      </View>
    );
  }
  
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <PortfolioHeader metrics={metrics} />
          <QuickActions />
          <AIInsightsSection />
          {/* <PortfolioFilters /> */}
          <PortfolioHoldingsList
            positions={filteredAndSortedPositions}
            pricesLoading={pricesLoading}
            pricesError={pricesError}
          />
          <MarketMoversSection />

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  scrollView: {
    // flex: 1,
  },
  scrollContent: {
    // paddingBottom: 32,
  },
  content: {
    paddingHorizontal: 16,
    // padding: 16,
  },
});
