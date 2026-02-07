import React, {useState, useEffect} from 'react';
import {View, TextInput, TouchableOpacity, Text, StyleSheet} from 'react-native';
import {usePortfolioUIStore} from '../store/usePortfolioUIStore';
import {useDebounce} from '../hooks/useDebounce';

/**
 * Filters and sorting controls for portfolio
 */
export function PortfolioFilters() {
  const {
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    filterByPnl,
    setFilterByPnl,
  } = usePortfolioUIStore();
  
  const [searchInput, setSearchInput] = useState(searchQuery);
  const debouncedSearch = useDebounce(searchInput, 300);
  
  // Update store when debounced value changes
  useEffect(() => {
    if (debouncedSearch !== searchQuery) {
      setSearchQuery(debouncedSearch);
    }
  }, [debouncedSearch, searchQuery, setSearchQuery]);
  
  return (
    <View style={styles.container}>
      {/* Search */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search assets..."
        placeholderTextColor="#666666"
        value={searchInput}
        onChangeText={setSearchInput}
      />
      
      {/* Filters Row */}
      <View style={styles.filtersRow}>
        {/* PnL Filter */}
        <View style={styles.filterGroup}>
          {(['all', 'profit', 'loss'] as const).map((filter) => (
            <TouchableOpacity
              key={filter}
              onPress={() => setFilterByPnl(filter)}
              style={[
                styles.filterButton,
                filterByPnl === filter && styles.filterButtonActive,
              ]}>
              <Text
                style={[
                  styles.filterButtonText,
                  filterByPnl === filter && styles.filterButtonTextActive,
                ]}>
                {filter === 'all' ? 'All' : filter === 'profit' ? 'Profit' : 'Loss'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        
        {/* Sort */}
        <View style={styles.sortContainer}>
          <TouchableOpacity
            style={styles.sortButton}
            onPress={() => {
              const options: Array<{sortBy: typeof sortBy; dir: typeof sortDirection}> = [
                {sortBy: 'value', dir: 'desc'},
                {sortBy: 'value', dir: 'asc'},
                {sortBy: 'pnl', dir: 'desc'},
                {sortBy: 'pnl', dir: 'asc'},
                {sortBy: 'pnlPercent', dir: 'desc'},
                {sortBy: 'pnlPercent', dir: 'asc'},
                {sortBy: 'name', dir: 'asc'},
                {sortBy: 'name', dir: 'desc'},
              ];
              const currentIndex = options.findIndex(
                opt => opt.sortBy === sortBy && opt.dir === sortDirection
              );
              const nextIndex = (currentIndex + 1) % options.length;
              const next = options[nextIndex];
              setSortBy(next.sortBy);
              setSortDirection(next.dir);
            }}>
            <Text style={styles.sortButtonText}>
              {sortBy === 'value' && 'Value'}
              {sortBy === 'pnl' && 'P&L'}
              {sortBy === 'pnlPercent' && 'P&L%'}
              {sortBy === 'name' && 'Name'}
              {sortBy === 'quantity' && 'Quantity'}
              {' '}
              {sortDirection === 'asc' ? '↑' : '↓'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    gap: 12,
  },
  searchInput: {
    backgroundColor: '#1A1A24',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 16,
  },
  filtersRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  filterGroup: {
    flexDirection: 'row',
    backgroundColor: '#1A1A24',
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  filterButtonActive: {
    backgroundColor: '#246BFD',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#A0A0A0',
  },
  filterButtonTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  sortContainer: {
    flex: 1,
    minWidth: 100,
  },
  sortButton: {
    backgroundColor: '#1A1A24',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
  },
  sortButtonText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
});
