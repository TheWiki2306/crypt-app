
export interface PortfolioHoldingsResponse {
  holdings: Array<{
    coinId: string;           
    symbol: string;           
    name: string;             
    logo: string;             
    quantity: number;          
    costBasis: number;        
    avgBuyPrice: number;      
    wallets?: Array<{          
      walletId: string;
      walletName: string;
      quantity: number;
      costBasis: number;
    }>;
  }>;
  metadata: {
    baseCurrency: string;     
    lastUpdated: string;      
    totalHoldings: number;    
  };
}


export interface PriceDataResponse {
  prices: Array<{
    coinId: string;
    currentPrice: number | null;     
    priceChange24h: number | null;   
    priceChangePercent24h: number | null;
    lastUpdated: string | null;      
  }>;
  metadata: {
    baseCurrency: string;
    timestamp: string;
  };
}


export interface PortfolioSummaryResponse {
  totalValue: number;         
  totalCostBasis: number;    
  totalUnrealizedPnl: number; 
  totalUnrealizedPnlPercent: number; 
  change24h: number;          
  changePercent24h: number;    
  chartData: Array<{          
    timestamp: string;
    value: number;
  }>;
  metadata: {
    baseCurrency: string;
    lastUpdated: string;
  };
}


export interface AssetPosition {
  // Identity
  coinId: string;
  symbol: string;
  name: string;
  logo: string;
  
  // Holdings (from API)
  quantity: number;
  costBasis: number;
  avgBuyPrice: number;
  
  // Current market (from price API)
  currentPrice: number | null;        
  priceChange24h: number | null;
  priceChangePercent24h: number | null;
  
  // Derived financials (computed)
  currentValue: number | null;         
  unrealizedPnl: number | null;      
  unrealizedPnlPercent: number | null; 
  
  // Status flags
  hasPrice: boolean;                  
  isPriceStale: boolean;              
  priceLastUpdated: string | null;    
}


export interface PortfolioMetrics {
  totalValue: number | null;
  totalCostBasis: number;
  totalUnrealizedPnl: number | null;
  totalUnrealizedPnlPercent: number | null;
  change24h: number | null;
  changePercent24h: number | null;
  assetCount: number;
  assetsWithPrice: number;             
  assetsWithoutPrice: number;         
}
