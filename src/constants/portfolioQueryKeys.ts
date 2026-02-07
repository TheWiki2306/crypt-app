export const portfolioQueryKeys = {
  all: ['portfolio'] as const,
  holdings: () => [...portfolioQueryKeys.all, 'holdings'] as const,
  prices: () => [...portfolioQueryKeys.all, 'prices'] as const,
  summary: () => [...portfolioQueryKeys.all, 'summary'] as const,
  chart: (timeRange: string) => [...portfolioQueryKeys.all, 'chart', timeRange] as const,
  
  price: (coinId: string) => [...portfolioQueryKeys.prices(), coinId] as const,
};
