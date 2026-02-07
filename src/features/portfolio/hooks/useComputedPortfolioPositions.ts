import {useMemo} from 'react';
import {usePortfolioHoldings} from './usePortfolioHoldings';
import {usePortfolioPrices} from './usePortfolioPrices';
import type {AssetPosition, PortfolioMetrics} from '../types/portfolio.types';
import {
  calculateCurrentValue,
  calculateUnrealizedPnl,
  calculateUnrealizedPnlPercent,
  calculatePortfolioMetrics,
} from '../../../utils/portfolioCalculations';


export function useComputedPortfolioPositions() {
  const holdingsQuery = usePortfolioHoldings();
  const coinIds = useMemo(
    () => holdingsQuery.data?.holdings.map(h => h.coinId) ?? [],
    [holdingsQuery.data]
  );
  const pricesQuery = usePortfolioPrices(coinIds);
  
  const positions = useMemo((): AssetPosition[] => {
    if (!holdingsQuery.data) return [];
    
    const holdings = holdingsQuery.data.holdings;
    const prices = pricesQuery.data?.prices ?? [];
    
    const priceMap = new Map(
      prices.map(p => [p.coinId, p])
    );
    
    return holdings.map(holding => {
      const priceData = priceMap.get(holding.coinId);
      const currentPrice = priceData?.currentPrice ?? null;
      const hasPrice = currentPrice !== null;
      
      const currentValue = calculateCurrentValue(holding.quantity, currentPrice);
      const unrealizedPnl = calculateUnrealizedPnl(currentValue, holding.costBasis);
      const unrealizedPnlPercent = calculateUnrealizedPnlPercent(
        unrealizedPnl,
        holding.costBasis
      );
      
      const isPriceStale = priceData
        ? Date.now() - new Date(priceData.lastUpdated).getTime() > 10000
        : false;
      
      return {
        // Identity
        coinId: holding.coinId,
        symbol: holding.symbol,
        name: holding.name,
        logo: holding.logo,
        
        // Holdings
        quantity: holding.quantity,
        costBasis: holding.costBasis,
        avgBuyPrice: holding.avgBuyPrice,
        
        // Prices
        currentPrice,
        priceChange24h: priceData?.priceChange24h ?? null,
        priceChangePercent24h: priceData?.priceChangePercent24h ?? null,
        
        // Derived
        currentValue,
        unrealizedPnl,
        unrealizedPnlPercent,
        
        // Status
        hasPrice,
        isPriceStale,
        priceLastUpdated: priceData?.lastUpdated ?? null,
      };
    });
  }, [holdingsQuery.data, pricesQuery.data]);
  
  const metrics = useMemo((): PortfolioMetrics => {
    return calculatePortfolioMetrics(positions);
  }, [positions]);
  
  return {
    positions,
    metrics,
    isLoading: holdingsQuery.isLoading || pricesQuery.isLoading,
    isError: holdingsQuery.isError || pricesQuery.isError,
    holdingsError: holdingsQuery.error,
    pricesError: pricesQuery.error,
    holdingsLoading: holdingsQuery.isLoading,
    pricesLoading: pricesQuery.isLoading,
    isFetching: holdingsQuery.isFetching || pricesQuery.isFetching,
  };
}
