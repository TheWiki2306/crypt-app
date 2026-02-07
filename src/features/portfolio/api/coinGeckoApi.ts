

import {COINGECKO_CONFIG} from './coinGeckoConfig';

export interface CoinGeckoSimplePrice {
  [coinId: string]: {
    [key: string]: number | undefined; 
    last_updated_at?: number;
  };
}

export interface CoinGeckoMarketData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number;
  max_supply: number | null;
  ath: number;
  ath_change_percentage: number;
  ath_date: string;
  last_updated: string;
}

export interface CoinGeckoMarketChart {
  prices: Array<[number, number]>; 
  market_caps: Array<[number, number]>;
  total_volumes: Array<[number, number]>;
}

export interface CoinGeckoCoin {
  id: string;
  symbol: string;
  name: string;
}

export interface CoinGeckoError {
  error: string;
  message?: string;
}


export class CoinGeckoClient {
  private baseUrl: string;
  private apiKey?: string;

  constructor(apiKey?: string) {
    this.baseUrl = COINGECKO_CONFIG.baseUrl;
    this.apiKey = apiKey || COINGECKO_CONFIG.apiKey;
  }

 
  async getSimplePrice(
    coinIds: string[],
    vsCurrency: string = 'usd',
    include24hChange: boolean = true
  ): Promise<CoinGeckoSimplePrice> {
    if (coinIds.length === 0) {
      return {};
    }

    const url = `${this.baseUrl}/simple/price`;
    const params = new URLSearchParams({
      ids: coinIds.join(','),
      vs_currencies: vsCurrency,
      include_24hr_change: include24hChange.toString(),
      include_last_updated_at: 'true',
    });

    const response = await this.fetchWithRetry<CoinGeckoSimplePrice>(
      () => this.makeRequest(`${url}?${params}`)
    );

    return response;
  }

  async getCoinMarkets(
    coinIds: string[],
    vsCurrency: string = 'usd',
    options: {
      order?: string;
      perPage?: number;
      page?: number;
      sparkline?: boolean;
      priceChangePercentage?: string;
    } = {}
  ): Promise<CoinGeckoMarketData[]> {
    const url = `${this.baseUrl}/coins/markets`;
    const params = new URLSearchParams({
      vs_currency: vsCurrency,
      ids: coinIds.join(','),
      order: options.order || 'market_cap_desc',
      per_page: (options.perPage || 250).toString(),
      page: (options.page || 1).toString(),
      sparkline: (options.sparkline || false).toString(),
      price_change_percentage: options.priceChangePercentage || '24h',
    });

    const response = await this.fetchWithRetry<CoinGeckoMarketData[]>(
      () => this.makeRequest(`${url}?${params}`)
    );

    return response;
  }

  async getMarketChart(
    coinId: string,
    days: number = 7,
    vsCurrency: string = 'usd',
    interval?: 'daily' | 'hourly'
  ): Promise<CoinGeckoMarketChart> {
    const url = `${this.baseUrl}/coins/${coinId}/market_chart`;
    const params = new URLSearchParams({
      vs_currency: vsCurrency,
      days: days.toString(),
    });

    if (interval) {
      params.append('interval', interval);
    }

    const response = await this.fetchWithRetry<CoinGeckoMarketChart>(
      () => this.makeRequest(`${url}?${params}`)
    );

    return response;
  }


  async getCoinList(includePlatform: boolean = false): Promise<CoinGeckoCoin[]> {
    const url = `${this.baseUrl}/coins/list`;
    const params = new URLSearchParams({
      include_platform: includePlatform.toString(),
    });

    const response = await this.fetchWithRetry<CoinGeckoCoin[]>(
      () => this.makeRequest(`${url}?${params}`)
    );

    return response;
  }

  private async makeRequest<T>(url: string): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.apiKey) {
      headers['x-cg-pro-api-key'] = this.apiKey;
    }

    if (__DEV__) {
      console.log('[CoinGecko] Fetching:', url);
    }

    let response: Response;
    try {
      response = await fetch(url, {
        method: 'GET',
        headers,
      });
    } catch (fetchError) {
      if (__DEV__) {
        console.error('[CoinGecko] Fetch error:', fetchError);
      }
      throw new Error(
        `Network error: ${fetchError instanceof Error ? fetchError.message : 'Unknown network error'}`
      );
    }

    if (!response.ok) {
      let errorData: any = {};
      try {
        errorData = await response.json();
      } catch {
        errorData = {error: response.statusText || `HTTP ${response.status}`};
      }
      
      if (__DEV__) {
        console.error('[CoinGecko] API error response:', response.status, errorData);
      }
      
      throw new CoinGeckoApiError(
        response.status,
        errorData.error || `HTTP ${response.status}`,
        errorData.message
      );
    }

    try {
      return await response.json();
    } catch (jsonError) {
      if (__DEV__) {
        console.error('[CoinGecko] JSON parse error:', jsonError);
      }
      throw new Error('Invalid JSON response from CoinGecko API');
    }
  }

 
  private async fetchWithRetry<T>(
    request: () => Promise<T>,
    maxRetries: number = COINGECKO_CONFIG.retry.maxAttempts
  ): Promise<T> {
    let lastError: unknown;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await request();
      } catch (error) {
        lastError = error;
        
        // Log error details in development
        if (__DEV__) {
          if (error instanceof CoinGeckoApiError) {
            console.warn(
              `[CoinGecko] API error (attempt ${attempt}/${maxRetries}):`,
              error.status,
              error.error,
              error.errorMessage || ''
            );
          } else if (error instanceof Error) {
            console.warn(
              `[CoinGecko] Network/Unknown error (attempt ${attempt}/${maxRetries}):`,
              error.message,
              error.name
            );
          } else {
            console.warn(
              `[CoinGecko] Unknown error (attempt ${attempt}/${maxRetries}):`,
              error
            );
          }
        }
        
        if (error instanceof CoinGeckoApiError) {
          // Rate limit - wait longer before retry
          if (error.status === 429) {
            const delay = attempt * COINGECKO_CONFIG.retry.delayMs * 2;
            if (__DEV__) {
              console.warn(
                `[CoinGecko] Rate limited, retrying in ${delay}ms (attempt ${attempt}/${maxRetries})`
              );
            }
            await this.delay(delay);
            continue;
          }

          // Server error - retry with backoff
          if (error.status >= 500 && attempt < maxRetries) {
            const delay = attempt * COINGECKO_CONFIG.retry.delayMs;
            if (__DEV__) {
              console.warn(
                `[CoinGecko] Server error, retrying in ${delay}ms (attempt ${attempt}/${maxRetries})`
              );
            }
            await this.delay(delay);
            continue;
          }

          // Client error (4xx) - don't retry
          if (error.status >= 400 && error.status < 500) {
            throw error;
          }
        }

        // Network error or unknown error - retry with backoff
        if (attempt < maxRetries) {
          const delay = attempt * COINGECKO_CONFIG.retry.delayMs;
          if (__DEV__) {
            console.warn(
              `[CoinGecko] Retrying in ${delay}ms (attempt ${attempt}/${maxRetries})`
            );
          }
          await this.delay(delay);
          continue;
        }
      }
    }

    // All retries exhausted
    if (__DEV__) {
      console.error('[CoinGecko] Max retries exceeded. Last error:', lastError);
    }
    
    if (lastError instanceof Error) {
      throw lastError;
    }
    
    throw new Error('Max retries exceeded');
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}


export class CoinGeckoApiError extends Error {
  public status: number;
  public error: string;
  public errorMessage?: string;

  constructor(
    status: number,
    error: string,
    errorMessage?: string
  ) {
    const fullMessage = `CoinGecko API error (${status}): ${error}${errorMessage ? ` - ${errorMessage}` : ''}`;
    super(fullMessage);
    this.name = 'CoinGeckoApiError';
    this.status = status;
    this.error = error;
    this.errorMessage = errorMessage;
  }
}
