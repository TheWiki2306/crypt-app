
import type {
  CoinGeckoSimplePrice,
  CoinGeckoMarketChart,
} from './coinGeckoApi';
import type {PriceDataResponse} from '../types/portfolio.types';

export function mapSimplePriceToPriceData(
  coinGeckoResponse: CoinGeckoSimplePrice,
  coinIds: string[],
  currency: string = 'usd'
): PriceDataResponse {
  const prices = coinIds.map(coinId => {
    const coinData = coinGeckoResponse[coinId];
    
    if (!coinData) {
      if (__DEV__) {
        console.warn(`[CoinGecko] Price not found for coin: ${coinId}`);
      }
      return {
        coinId,
        currentPrice: null,
        priceChange24h: null,
        priceChangePercent24h: null,
        lastUpdated: null,
      };
    }

    const currentPrice = coinData[currency] as number | undefined;
    const priceChangePercent24h = (coinData[`${currency}_24h_change`] as number | undefined) ?? null;
    const lastUpdatedAt = coinData.last_updated_at;


    const priceChange24h =
      currentPrice !== undefined &&
      priceChangePercent24h !== null &&
      priceChangePercent24h !== undefined
        ? (currentPrice * priceChangePercent24h) / 100
        : null;

    const lastUpdated = lastUpdatedAt
      ? new Date(lastUpdatedAt * 1000).toISOString()
      : new Date().toISOString();

    return {
      coinId,
      currentPrice: currentPrice ?? null,
      priceChange24h,
      priceChangePercent24h: priceChangePercent24h ?? null,
      lastUpdated,
    };
  });

  return {
    prices,
    metadata: {
      baseCurrency: currency,
      timestamp: new Date().toISOString(),
    },
  };
}


export function mapMarketChartToChartData(
  coinGeckoResponse: CoinGeckoMarketChart
): Array<{timestamp: string; value: number}> {
  return coinGeckoResponse.prices.map(([timestamp, price]) => ({
    timestamp: new Date(timestamp).toISOString(),
    value: price,
  }));
}


export function aggregatePortfolioChart(
  coinCharts: Array<{
    coinId: string;
    prices: Array<{timestamp: string; value: number}>;
    quantity: number;
  }>
): Array<{timestamp: string; value: number}> {
  if (coinCharts.length === 0) {
    return [];
  }

  const allTimestamps = new Set<string>();
  coinCharts.forEach(chart => {
    chart.prices.forEach(price => allTimestamps.add(price.timestamp));
  });

  const sortedTimestamps = Array.from(allTimestamps).sort();

  return sortedTimestamps.map(timestamp => {
    const totalValue = coinCharts.reduce((sum, chart) => {
    
      const pricePoint = chart.prices.find(p => p.timestamp === timestamp);
      if (pricePoint) {
        return sum + pricePoint.value * chart.quantity;
      }

      const closestPrice = chart.prices
        .filter(p => p.timestamp <= timestamp)
        .sort((a, b) => b.timestamp.localeCompare(a.timestamp))[0];

      if (closestPrice) {
        return sum + closestPrice.value * chart.quantity;
      }

      return sum;
    }, 0);

    return {
      timestamp,
      value: totalValue,
    };
  });
}
