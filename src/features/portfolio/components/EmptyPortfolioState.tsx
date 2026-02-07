import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {colors} from '../../../constants/colors';
import {MarketMoversSection} from './MarketMoversSection';

interface EmptyPortfolioStateProps {
  onConnectWallet?: () => void;
  onAddManually?: () => void;
  onSeeAllTrending?: () => void;
}


export function EmptyPortfolioState({
  onConnectWallet,
  onAddManually,
  onSeeAllTrending,
}: EmptyPortfolioStateProps) {
  const handleConnectWallet = () => {
    console.log('Navigate to Connect Wallet');
    onConnectWallet?.();
  };

  const handleAddManually = () => {
    console.log('Navigate to Add Holdings Manually');
    onAddManually?.();
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <View style={styles.emptyStateContainer}>
        <View style={styles.illustrationContainer}>
          <Text style={styles.illustrationIcon}>📊</Text>
          <Text style={styles.illustrationText}>(empty)</Text>
        </View>

        <Text style={styles.heading}>No Portfolio Yet</Text>

        <Text style={styles.bodyText}>
          Connect a wallet or add holdings manually to get started
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleConnectWallet}
            activeOpacity={0.8}>
            <Text style={styles.primaryButtonText}>Connect Wallet</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleAddManually}
            activeOpacity={0.8}>
            <Text style={styles.secondaryButtonText}>Add Manually</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.trendingSection}>
        <MarketMoversSection
          movers={[
            {coinId: 'bitcoin', symbol: 'BTC', change24h: 3.2},
            {coinId: 'ethereum', symbol: 'ETH', change24h: 1.8},
            {coinId: 'solana', symbol: 'SOL', change24h: -0.5},
            {coinId: 'dogecoin', symbol: 'DOGE', change24h: 8.2},
          ]}
          title="Trending Now"
          onSeeAll={onSeeAllTrending}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  content: {
    paddingBottom: 32,
  },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 16,
  },
  illustrationContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  illustrationIcon: {
    fontSize: 64,
    marginBottom: 8,
  },
  illustrationText: {
    fontSize: 12,
    color: colors.label,
    fontStyle: 'italic',
  },
  heading: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.white,
    marginBottom: 12,
    textAlign: 'center',
  },
  bodyText: {
    fontSize: 14,
    color: colors.label,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
    paddingHorizontal: 32,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
    paddingHorizontal: 16,
  },
  primaryButton: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
  },
  secondaryButton: {
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
    borderWidth: 1,
    borderColor: colors.grayVariant_3,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
  },
  trendingSection: {
    marginTop: 24,
    paddingHorizontal: 16, // Match parent padding
  },
});
