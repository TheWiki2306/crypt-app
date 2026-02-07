import {useQuery} from '@tanstack/react-query';
import {portfolioQueryKeys} from '../../../constants/portfolioQueryKeys';
import {fetchPortfolioSummary} from '../api/mockApi';
import type {PortfolioSummaryResponse} from '../types/portfolio.types';


export function usePortfolioSummary() {
  return useQuery<PortfolioSummaryResponse>({
    queryKey: portfolioQueryKeys.summary(),
    queryFn: fetchPortfolioSummary,
    staleTime: 1 * 60 * 1000,          
    refetchInterval: 5000,            
    retry: 2,
  });
}
