import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, ScrollView} from 'react-native';
import {colors} from '../../../constants/colors';
import {MarketMover, defaultMovers} from "../../../constants/data"


interface MarketMoversSectionProps {
  movers?: MarketMover[];
  onSeeAll?: () => void;
  onMoverPress?: (mover: MarketMover) => void;
  title?: string; 
  showHeader?: boolean; 
}


export function MarketMoversSection({
  movers,
  onSeeAll,
  onMoverPress,
  title = 'Market Movers',
  showHeader = true,
}: MarketMoversSectionProps) {
  

  const availableMovers = movers && movers.length > 0 ? movers : defaultMovers;

  const handleSeeAll = () => {
    console.log('Navigate to Market Screen');
    onSeeAll?.();
  };

  const handleMoverPress = (mover: MarketMover) => {
    console.log('Navigate to Coin Detail', mover.coinId);
    onMoverPress?.(mover);
  };

  const formatChange = (change: number): string => {
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(1)}%`;
  };

  return (
    <View style={styles.container}>
      {/* Section Header */}
      {showHeader && (
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{title}</Text>
          <TouchableOpacity onPress={handleSeeAll} activeOpacity={0.7}>
            <Text style={styles.seeAllText}>See All →</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carouselContent}
        snapToInterval={116}
        decelerationRate="fast"
        snapToAlignment="start">
        {availableMovers.map((mover) => (
          <TouchableOpacity
            key={mover.coinId}
            style={styles.card}
            onPress={() => handleMoverPress(mover)}
            activeOpacity={0.8}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoPlaceholder}>{mover.symbol[0]}</Text>
            </View>
            <Text style={styles.symbol}>{mover.symbol}</Text>
            <Text
              style={[
                styles.change,
                mover.change24h >= 0 ? styles.changePositive : styles.changeNegative,
              ]}>
              {formatChange(mover.change24h)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 30,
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
  seeAllText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '500',
  },
  carouselContent: {
    paddingRight: 16,
    gap: 16,
  },
  card: {
    width: 100,
    height: 120,
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  logoPlaceholder: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  symbol: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.white,
    marginBottom: 4,
  },
  change: {
    fontSize: 16,
    fontWeight: '600',
  },
  changePositive: {
    color: colors.green,
  },
  changeNegative: {
    color: colors.red,
  },
});
