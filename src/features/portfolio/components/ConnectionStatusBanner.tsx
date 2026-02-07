import React, {useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {usePortfolioUIStore} from '../store/usePortfolioUIStore';
import {useComputedPortfolioPositions} from '../hooks/useComputedPortfolioPositions';


export function ConnectionStatusBanner() {
  const {
    connectionStatus,
    lastSuccessfulUpdate,
    updateConnectionStatus,
    updateLastSuccessfulUpdate,
  } = usePortfolioUIStore();
  const {isFetching} = useComputedPortfolioPositions();
  
  useEffect(() => {
    if (isFetching && connectionStatus === 'offline') {
      updateConnectionStatus('reconnecting');
    } else if (!isFetching && connectionStatus === 'reconnecting') {
      updateConnectionStatus('connected');
      updateLastSuccessfulUpdate(new Date().toISOString());
    }
  }, [isFetching, connectionStatus, updateConnectionStatus, updateLastSuccessfulUpdate]);
  
  if (connectionStatus === 'connected') return null;
  
  const formatTime = (timestamp: string | null) => {
    if (!timestamp) return 'Never';
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };
  
  return (
    <View
      style={[
        styles.container,
        connectionStatus === 'reconnecting'
          ? styles.reconnecting
          : styles.offline,
      ]}>
      <Text style={styles.text}>
        {connectionStatus === 'reconnecting' && '🔄 Reconnecting...'}
        {connectionStatus === 'offline' &&
          `📡 Offline - Last updated: ${formatTime(lastSuccessfulUpdate)}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  reconnecting: {
    backgroundColor: 'rgba(255, 184, 0, 0.2)',
  },
  offline: {
    backgroundColor: 'rgba(160, 160, 160, 0.2)',
  },
  text: {
    fontSize: 14,
    color: '#FFB800',
  },
});
