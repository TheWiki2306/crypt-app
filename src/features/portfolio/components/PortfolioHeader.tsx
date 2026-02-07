import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import type {PortfolioMetrics} from '../types/portfolio.types';
import {formatCurrency, formatPercent, formatCompactCurrency} from '../../../utils/formatCurrency';
import {PortfolioSparkline} from './PortfolioSparkline';
import {usePortfolioChart} from '../hooks/usePortfolioChart';
import {useComputedPortfolioPositions} from '../hooks/useComputedPortfolioPositions';
import { colors } from '../../../constants/colors';

interface PortfolioHeaderProps {
  metrics: PortfolioMetrics;
}

export function PortfolioHeader({metrics}: PortfolioHeaderProps) {
  const {positions} = useComputedPortfolioPositions();
  const {data: chartData, isLoading: chartLoading} = usePortfolioChart(positions, 7, 'usd');
  
  const pnlColor =
    metrics.totalUnrealizedPnl !== null && metrics.totalUnrealizedPnl >= 0
      ? styles.textSuccess
      : styles.textDanger;
  
  const isPositive = metrics.change24h === null || metrics.change24h >= 0;
  
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Total Portfolio Value</Text>
      <Text style={styles.value}>
        {formatCompactCurrency(metrics.totalValue)}
      </Text>
      {metrics.totalUnrealizedPnl !== null && (
        <Text style={[styles.pnl, pnlColor]}>
          {metrics.totalUnrealizedPnl >= 0 ? '+' : ''}
          {formatCurrency(metrics.totalUnrealizedPnl)}
          {' '}
          {metrics.totalUnrealizedPnlPercent !== null && (
            <Text style={styles.pnlPercent}>
              ({formatPercent(metrics.totalUnrealizedPnlPercent)})
            </Text>
          )}
        </Text>
      )}
      {metrics.change24h !== null && (
        <Text
          style={[
            styles.change24h,
            metrics.change24h >= 0 ? styles.textSuccess : styles.textDanger,
          ]}>
          <Text>24h: </Text>
          <Text>{metrics.change24h >= 0 ? '+' : ''}</Text>
          <Text>{formatCurrency(metrics.change24h)}</Text>
          {metrics.changePercent24h !== null && (
            <Text> ({formatPercent(metrics.changePercent24h)})</Text>
          )}
        </Text>
      )}
      <View style={styles.chartContainer}>
        {chartLoading || !chartData || chartData.length === 0 ? (
          <View style={styles.placeholderContainer}>
            {Array.from({length: 7}).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.chartBar,
                  {
                    height: `${30 + Math.random() * 70}%`,
                  },
                ]}
              />
            ))}
          </View>
        ) : (
          <PortfolioSparkline
            data={chartData}
            height={60}
            isPositive={isPositive}
            showGradient={true}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    borderRadius: 16,
    marginTop: 30,
    padding: 20,
    marginBottom: 30,
  },
  label: {
    fontSize: 14,
    color: colors.label,
    marginBottom: 8,
  },
  value: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 8,
  },
  pnl: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  pnlPercent: {
    fontSize: 16,
  },
  change24h: {
    fontSize: 14,
    marginBottom: 16,
  },
  chartContainer: {
    height: 64,
    backgroundColor: 'rgba(36, 107, 253, 0.1)',
    borderRadius: 8,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  placeholderContainer: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 4,
  },
  chartBar: {
    flex: 1,
    backgroundColor: colors.secondary,
    borderRadius: 2,
  },
  textSuccess: {
    color: colors.green,
  },
  textDanger: {
    color: colors.red,
  },
});
