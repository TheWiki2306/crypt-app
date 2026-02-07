import type {
  PortfolioHoldingsResponse,
  PriceDataResponse,
  PortfolioSummaryResponse
} from '../types/portfolio.types';
import {CoinGeckoClient} from './coinGeckoApi';
import {mapSimplePriceToPriceData} from './coinGeckoMapper';
import {COINGECKO_CONFIG} from './coinGeckoConfig';
import { MOCK_HOLDINGS } from '@/constants/data';


function getMockPrice(coinId: string, basePrice: number): number {
  const variation = (Math.random() - 0.5) * 0.1; 
  return basePrice * (1 + variation);
}

export async function fetchPortfolioHoldings(): Promise<PortfolioHoldingsResponse> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return MOCK_HOLDINGS;
}


export async function fetchPortfolioPrices(
  coinIds: string[]
): Promise<PriceDataResponse> {
  if (coinIds.length === 0) {
    return {
      prices: [],
      metadata: {
        baseCurrency: COINGECKO_CONFIG.defaultCurrency,
        timestamp: new Date().toISOString(),
      },
    };
  }

  try {
    const client = new CoinGeckoClient();
    const coinGeckoResponse = await client.getSimplePrice(
      coinIds,
      COINGECKO_CONFIG.defaultCurrency,
      true 
    );

    const priceData = mapSimplePriceToPriceData(
      coinGeckoResponse,
      coinIds,
      COINGECKO_CONFIG.defaultCurrency
    );

    if (__DEV__) {
      console.log('[CoinGecko] Successfully fetched prices for', coinIds.length, 'coins');
    }

    return priceData;
  } catch (error) {
    if (__DEV__) {
      console.warn('[CoinGecko] API failed, using mock data:', error);
    }

    if (__DEV__) {
      return fetchPortfolioPricesMock(coinIds);
    }

    throw error;
  }
}

function fetchPortfolioPricesMock(
  coinIds: string[]
): Promise<PriceDataResponse> {
  return new Promise(resolve => {
    setTimeout(() => {
      const basePrices: Record<string, number> = {
        bitcoin: 45000,
        ethereum: 2500,
        solana: 100,
        cardano: 0.6,
        polkadot: 7,
      };

      const prices = coinIds.map(coinId => {
        const basePrice = basePrices[coinId] || 100;
        const currentPrice = getMockPrice(coinId, basePrice);
        const priceChange24h = currentPrice - basePrice;
        const priceChangePercent24h = (priceChange24h / basePrice) * 100;

        return {
          coinId,
          currentPrice,
          priceChange24h,
          priceChangePercent24h,
          lastUpdated: new Date().toISOString(),
        };
      });

      resolve({
        prices,
        metadata: {
          baseCurrency: COINGECKO_CONFIG.defaultCurrency,
          timestamp: new Date().toISOString(),
        },
      });
    }, 300);
  });
}

export async function fetchPortfolioSummary(): Promise<PortfolioSummaryResponse> {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  
  return {
    totalValue: 47832.56,
    totalCostBasis: 37500,
    totalUnrealizedPnl: 10332.56,
    totalUnrealizedPnlPercent: 27.55,
    change24h: 1234.56,
    changePercent24h: 2.65,
    chartData: Array.from({length: 7}, (_, i) => ({
      timestamp: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString(),
      value: 40000 + Math.random() * 10000,
    })),
    metadata: {
      baseCurrency: 'usd',
      lastUpdated: new Date().toISOString(),
    },
  };
}
