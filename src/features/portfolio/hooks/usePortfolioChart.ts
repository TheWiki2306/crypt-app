import {useQueries, useQuery} from '@tanstack/react-query';
import {useMemo} from 'react';
import {CoinGeckoClient} from '../api/coinGeckoApi';
import {mapMarketChartToChartData, aggregatePortfolioChart} from '../api/coinGeckoMapper';
import {formatChartDataForLineChart} from '../utils/chartDataFormatter';
import {portfolioQueryKeys} from '../../../constants/portfolioQueryKeys';
import type {AssetPosition} from '../types/portfolio.types';


export function useCoinChart(
  coinId: string,
  days: number = 7,
  vsCurrency: string = 'usd'
) {
  return useQuery({
    queryKey: portfolioQueryKeys.chart(`${coinId}-${days}-${vsCurrency}`),
    queryFn: async () => {
      const client = new CoinGeckoClient();
      const chartData = await client.getMarketChart(coinId, days, vsCurrency);
      const formatted = mapMarketChartToChartData(chartData);
      return formatChartDataForLineChart(
        chartData,
        days,
        days <= 7 ? 50 : undefined 
      );
    },
    enabled: !!coinId,
    staleTime: days <= 1 ? 60 * 1000 : 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 2,
  });
}


export function usePortfolioChart(
  positions: AssetPosition[],
  days: number = 7,
  vsCurrency: string = 'usd'
) {
  const coinData = useMemo(
    () =>
      positions
        .filter(p => p.quantity > 0)
        .map(p => ({
          coinId: p.coinId,
          quantity: p.quantity,
        })),
    [positions]
  );

  const chartQueries = useQueries({
    queries: coinData.map(({coinId}) => ({
      queryKey: portfolioQueryKeys.chart(`${coinId}-${days}-${vsCurrency}`),
      queryFn: async () => {
        const client = new CoinGeckoClient();
        const chartData = await client.getMarketChart(coinId, days, vsCurrency);
        return formatChartDataForLineChart(
          chartData,
          days,
          days <= 7 ? 50 : undefined 
        );
      },
      enabled: !!coinId,
      staleTime: days <= 1 ? 60 * 1000 : 5 * 60 * 1000, 
      gcTime: 10 * 60 * 1000,
      retry: 2,
    })),
  });

  const aggregatedData = useMemo(() => {
    if (chartQueries.some(q => q.isLoading) || chartQueries.some(q => q.isError)) {
      return [];
    }

    const coinCharts = chartQueries
      .map((query, index) => {
        const coinId = coinData[index]?.coinId;
        const quantity = coinData[index]?.quantity;
        const chartData = query.data;

        if (!coinId || !quantity || !chartData) {
          return null;
        }

        const prices = chartData.map(point => ({
          timestamp: point.timestamp
            ? new Date(point.timestamp).toISOString()
            : new Date().toISOString(),
          value: point.value,
        }));

        return {
          coinId,
          prices,
          quantity,
        };
      })
      .filter((chart): chart is NonNullable<typeof chart> => chart !== null);

    if (coinCharts.length === 0) {
      return [];
    }

    const aggregated = aggregatePortfolioChart(coinCharts);
    return formatChartDataForLineChart(
      {
        prices: aggregated.map(d => [
          new Date(d.timestamp).getTime(),
          d.value,
        ]) as Array<[number, number]>,
        market_caps: [],
        total_volumes: [],
      },
      days
    );
  }, [chartQueries, coinData, days]);

  const isLoading = chartQueries.some(q => q.isLoading);
  const isError = chartQueries.some(q => q.isError);
  const error = chartQueries.find(q => q.error)?.error;

  return {
    data: aggregatedData,
    isLoading,
    isError,
    error,
  };
}
