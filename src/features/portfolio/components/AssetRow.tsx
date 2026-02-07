import React, {memo, useMemo} from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import type {AssetPosition} from '../types/portfolio.types';
import {formatCurrency, formatPercent} from '../../../utils/formatCurrency';
import {formatQuantity} from '../../../utils/formatQuantity';

interface AssetRowProps {
  position: AssetPosition;
  pricesLoading: boolean;
}

export const AssetRow = memo(function AssetRow({
  position,
  pricesLoading,
}: AssetRowProps) {
  const pnlColor = useMemo(() => {
    if (!position.unrealizedPnl) return styles.textSecondary;
    return position.unrealizedPnl >= 0 ? styles.textSuccess : styles.textDanger;
  }, [position.unrealizedPnl]);
  
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.assetInfo}>
          <Image
            source={{uri: position.logo}}
            style={styles.logo}
            onError={() => {
            }}
          />
          <View style={styles.assetText}>
            <Text style={styles.name} numberOfLines={1}>
              {position.name}
            </Text>
            <Text style={styles.symbol}>{position.symbol}</Text>
          </View>
        </View>
        
        {/* Metrics */}
        <View style={styles.metrics}>
          {position.hasPrice ? (
            <>
              <Text style={styles.price}>
                {formatCurrency(position.currentPrice)}
              </Text>
              <Text style={styles.quantity}>
                {formatQuantity(position.quantity)} {position.symbol}
              </Text>
              <Text style={styles.value}>
                {formatCurrency(position.currentValue)}
              </Text>
              {position.unrealizedPnl !== null && (
                <Text style={[styles.pnl, pnlColor]}>
                  {position.unrealizedPnl >= 0 ? '+' : ''}
                  {formatCurrency(position.unrealizedPnl)}
                  {' '}
                  {position.unrealizedPnlPercent !== null && (
                    <Text style={styles.pnlPercent}>
                      ({formatPercent(position.unrealizedPnlPercent)})
                    </Text>
                  )}
                </Text>
              )}
            </>
          ) : (
            <>
              <Text style={styles.quantity}>
                {formatQuantity(position.quantity)} {position.symbol}
              </Text>
              <Text style={styles.placeholder}>
                {pricesLoading ? 'Loading price...' : 'Price unavailable'}
              </Text>
            </>
          )}
        </View>
      </View>
    </View>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.position.coinId === nextProps.position.coinId &&
    prevProps.position.currentPrice === nextProps.position.currentPrice &&
    prevProps.position.currentValue === nextProps.position.currentValue &&
    prevProps.position.unrealizedPnl === nextProps.position.unrealizedPnl &&
    prevProps.position.unrealizedPnlPercent === nextProps.position.unrealizedPnlPercent &&
    prevProps.pricesLoading === nextProps.pricesLoading
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1A1A24',
    borderRadius: 16,
    padding: 16,
    marginBottom: 8,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  assetInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  assetText: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  symbol: {
    fontSize: 14,
    color: '#A0A0A0',
    marginTop: 2,
  },
  metrics: {
    alignItems: 'flex-end',
    marginLeft: 12,
  },
  price: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  quantity: {
    fontSize: 14,
    color: '#A0A0A0',
    marginTop: 2,
  },
  value: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
    marginTop: 4,
  },
  pnl: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },
  pnlPercent: {
    fontSize: 12,
  },
  textSuccess: {
    color: '#00D084',
  },
  textDanger: {
    color: '#FF4757',
  },
  textSecondary: {
    color: '#A0A0A0',
  },
  placeholder: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
  },
});
