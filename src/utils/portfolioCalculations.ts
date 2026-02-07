import type {AssetPosition, PortfolioMetrics} from '../features/portfolio/types/portfolio.types';


export function calculateCurrentValue(
  quantity: number,
  currentPrice: number | null
): number | null {
  if (currentPrice === null) return null;
  return quantity * currentPrice;
}


export function calculateUnrealizedPnl(
  currentValue: number | null,
  costBasis: number
): number | null {
  if (currentValue === null) return null;
  return currentValue - costBasis;
}


export function calculateUnrealizedPnlPercent(
  unrealizedPnl: number | null,
  costBasis: number
): number | null {
  if (unrealizedPnl === null || costBasis === 0) return null;
  return (unrealizedPnl / costBasis) * 100;
}

export function calculatePortfolioMetrics(
  positions: AssetPosition[]
): PortfolioMetrics {
  const assetsWithPrice = positions.filter(p => p.hasPrice).length;
  const assetsWithoutPrice = positions.length - assetsWithPrice;
  
  const totalCostBasis = positions.reduce((sum, p) => sum + p.costBasis, 0);
  
  const totalValue = positions
    .filter(p => p.currentValue !== null)
    .reduce((sum, p) => sum + (p.currentValue ?? 0), 0);
  
  const totalUnrealizedPnl = totalValue > 0 && totalCostBasis > 0
    ? totalValue - totalCostBasis
    : null;
  
  const totalUnrealizedPnlPercent = totalUnrealizedPnl !== null && totalCostBasis > 0
    ? (totalUnrealizedPnl / totalCostBasis) * 100
    : null;
  
  const change24h = positions
    .filter(p => p.currentValue !== null && p.priceChange24h !== null)
    .reduce((sum, p) => {
      return sum + ((p.priceChange24h ?? 0) * p.quantity);
    }, 0);
  
  const changePercent24h = totalValue > 0 && change24h !== 0
    ? (change24h / totalValue) * 100
    : null;
  
  return {
    totalValue: totalValue > 0 ? totalValue : null,
    totalCostBasis,
    totalUnrealizedPnl,
    totalUnrealizedPnlPercent,
    change24h: change24h !== 0 ? change24h : null,
    changePercent24h,
    assetCount: positions.length,
    assetsWithPrice,
    assetsWithoutPrice,
  };
}
