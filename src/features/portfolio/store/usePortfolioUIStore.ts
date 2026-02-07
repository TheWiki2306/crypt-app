import {create} from 'zustand';
import {devtools, persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type SortBy = 'value' | 'pnl' | 'pnlPercent' | 'name' | 'quantity';
export type SortDirection = 'asc' | 'desc';
export type PnLFilter = 'all' | 'profit' | 'loss' | 'neutral';
export type ChartTimeRange = '1D' | '1W' | '1M' | '3M' | '1Y' | 'ALL';
export type ConnectionStatus = 'connected' | 'reconnecting' | 'offline';

interface PortfolioUIState {
  sortBy: SortBy;
  sortDirection: SortDirection;
  searchQuery: string;
  filterByPnl: PnLFilter;
  
  chartTimeRange: ChartTimeRange;
  
  showWalletBreakdown: boolean;
  
  connectionStatus: ConnectionStatus;
  lastSuccessfulUpdate: string | null;
  
  setSortBy: (sortBy: SortBy) => void;
  setSortDirection: (dir: SortDirection) => void;
  setSearchQuery: (query: string) => void;
  setFilterByPnl: (filter: PnLFilter) => void;
  setChartTimeRange: (range: ChartTimeRange) => void;
  setShowWalletBreakdown: (show: boolean) => void;
  updateConnectionStatus: (status: ConnectionStatus) => void;
  updateLastSuccessfulUpdate: (timestamp: string) => void;
}

export const usePortfolioUIStore = create<PortfolioUIState>()(
  devtools(
    persist(
      (set) => ({
        // Initial state
        sortBy: 'value',
        sortDirection: 'desc',
        searchQuery: '',
        filterByPnl: 'all',
        chartTimeRange: '1W',
        showWalletBreakdown: false,
        connectionStatus: 'connected',
        lastSuccessfulUpdate: null,
        
        // Actions
        setSortBy: (sortBy) => set({sortBy}),
        setSortDirection: (sortDirection) => set({sortDirection}),
        setSearchQuery: (searchQuery) => set({searchQuery}),
        setFilterByPnl: (filterByPnl) => set({filterByPnl}),
        setChartTimeRange: (chartTimeRange) => set({chartTimeRange}),
        setShowWalletBreakdown: (showWalletBreakdown) => set({showWalletBreakdown}),
        updateConnectionStatus: (connectionStatus) => set({connectionStatus}),
        updateLastSuccessfulUpdate: (lastSuccessfulUpdate) => set({lastSuccessfulUpdate}),
      }),
      {
        name: 'portfolio-ui-storage',
        storage: createJSONStorage(() => AsyncStorage),
        partialize: (state) => ({
          sortBy: state.sortBy,
          sortDirection: state.sortDirection,
          chartTimeRange: state.chartTimeRange,
          showWalletBreakdown: state.showWalletBreakdown,
        }),
      }
    ),
    {name: 'PortfolioUIStore'}
  )
);
