

import type {CoinGeckoMarketChart} from '../api/coinGeckoApi';

export interface ChartDataPoint {
  value: number;
  label?: string;
  timestamp?: number;
}

/**
 * Formats CoinGecko market chart data for react-native-gifted-charts
 * 
 * @param coinGeckoData - Raw data from CoinGecko API
 * @param days - Number of days (affects label formatting)
 * @param maxPoints - Maximum number of points to display (for performance)
 * @returns Formatted chart data points
 */
export function formatChartDataForLineChart(
  coinGeckoData: CoinGeckoMarketChart,
  days: number = 7,
  maxPoints?: number
): ChartDataPoint[] {
  if (!coinGeckoData.prices || coinGeckoData.prices.length === 0) {
    return [];
  }

  let prices = coinGeckoData.prices;

  if (maxPoints && prices.length > maxPoints) {
    const step = Math.ceil(prices.length / maxPoints);
    prices = prices.filter((_, index) => index % step === 0);
  }

  return prices.map(([timestamp, price]) => ({
    value: price,
    timestamp,
    label: formatTimestampLabel(timestamp, days),
  }));
}


function formatTimestampLabel(timestamp: number, days: number): string {
  const date = new Date(timestamp);
  
  if (days <= 1) {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  } else if (days <= 7) {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      day: 'numeric',
    });
  } else if (days <= 30) {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  } else {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  }
}

export function getChartBounds(data: ChartDataPoint[]): {
  min: number;
  max: number;
  range: number;
} {
  if (data.length === 0) {
    return {min: 0, max: 0, range: 0};
  }

  const values = data.map(d => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min;

  return {min, max, range};
}


export function formatPortfolioChartData(
  data: Array<{timestamp: string; value: number}>,
  maxPoints?: number
): ChartDataPoint[] {
  if (data.length === 0) {
    return [];
  }

  let chartData = data.map(d => ({
    value: d.value,
    timestamp: new Date(d.timestamp).getTime(),
    label: formatDateLabel(d.timestamp),
  }));

  if (maxPoints && chartData.length > maxPoints) {
    const step = Math.ceil(chartData.length / maxPoints);
    chartData = chartData.filter((_, index) => index % step === 0);
  }

  return chartData;
}


function formatDateLabel(timestamp: string): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}
