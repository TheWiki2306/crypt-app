import type {
    PortfolioHoldingsResponse,
  } from '../features/portfolio/types/portfolio.types';
  
  export interface MarketMover {
    coinId: string;
    symbol: string;
    logo?: string;
    change24h: number;
  }

export const defaultMovers: MarketMover[] = [
    {
      coinId: 'bitcoin',
      symbol: 'BTC',
      change24h: 3.2,
    },
    {
      coinId: 'ethereum',
      symbol: 'ETH',
      change24h: 1.8,
    },
    {
      coinId: 'solana',
      symbol: 'SOL',
      change24h: -0.5,
    },
    {
      coinId: 'dogecoin',
      symbol: 'DOGE',
      change24h: 8.2,
    },
  ];


  export const MOCK_HOLDINGS: PortfolioHoldingsResponse = {
    holdings: [
      {
        coinId: 'bitcoin',
        symbol: 'BTC',
        name: 'Bitcoin',
        logo: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
        quantity: 0.5,
        costBasis: 20000,
        avgBuyPrice: 40000,
        wallets: [
          {
            walletId: 'wallet-1',
            walletName: 'Main Wallet',
            quantity: 0.3,
            costBasis: 12000,
          },
          {
            walletId: 'wallet-2',
            walletName: 'Exchange',
            quantity: 0.2,
            costBasis: 8000,
          },
        ],
      },
      {
        coinId: 'ethereum',
        symbol: 'ETH',
        name: 'Ethereum',
        logo: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
        quantity: 5.5,
        costBasis: 10000,
        avgBuyPrice: 1818.18,
      },
      {
        coinId: 'solana',
        symbol: 'SOL',
        name: 'Solana',
        logo: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
        quantity: 50,
        costBasis: 3000,
        avgBuyPrice: 60,
      },
      {
        coinId: 'cardano',
        symbol: 'ADA',
        name: 'Cardano',
        logo: 'https://assets.coingecko.com/coins/images/975/large/cardano.png',
        quantity: 1000,
        costBasis: 500,
        avgBuyPrice: 0.5,
      },
      {
        coinId: 'polkadot',
        symbol: 'DOT',
        name: 'Polkadot',
        logo: 'https://assets.coingecko.com/coins/images/12171/large/polkadot.png',
        quantity: 100,
        costBasis: 2000,
        avgBuyPrice: 20,
      },
    ],
    metadata: {
      baseCurrency: 'usd',
      lastUpdated: new Date().toISOString(),
      totalHoldings: 5,
    },
  };

  