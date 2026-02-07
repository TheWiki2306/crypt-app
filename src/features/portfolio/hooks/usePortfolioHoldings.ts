import {useQuery} from '@tanstack/react-query';
import {portfolioQueryKeys} from '../../../constants/portfolioQueryKeys';
import {fetchPortfolioHoldings} from '../api/mockApi';
import type {PortfolioHoldingsResponse} from '../types/portfolio.types';


export function usePortfolioHoldings() {
  return useQuery<PortfolioHoldingsResponse>({
    queryKey: portfolioQueryKeys.holdings(),
    queryFn: fetchPortfolioHoldings,
    staleTime: 5 * 60 * 1000,        
    gcTime: 10 * 60 * 1000,          
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}
