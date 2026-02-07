

export const COINGECKO_CONFIG = {
  baseUrl: 'https://api.coingecko.com/api/v3',
  apiKey: process.env.EXPO_PUBLIC_COINGECKO_API_KEY || undefined,
  rateLimit: {
    requestsPerMinute: 30, 
  },
  defaultCurrency: 'usd',
  retry: {
    maxAttempts: 3,
    delayMs: 1000,
  },
} as const;
