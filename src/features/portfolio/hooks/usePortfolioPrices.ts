import {useQuery} from '@tanstack/react-query';
import {portfolioQueryKeys} from '../../../constants/portfolioQueryKeys';
import {fetchPortfolioPrices} from '../api/mockApi';
import type {PriceDataResponse} from '../types/portfolio.types';


export function usePortfolioPrices(coinIds: string[]) {
  return useQuery<PriceDataResponse>({
    queryKey: portfolioQueryKeys.prices(),
    queryFn: () => fetchPortfolioPrices(coinIds),
    enabled: coinIds.length > 0,
    staleTime: 0,                     
    refetchInterval: 2000,            
    refetchIntervalInBackground: true, 
    retry: 2,                        
    retryDelay: 1000,
  });
}
