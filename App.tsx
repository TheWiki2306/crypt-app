import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {StatusBar} from 'expo-status-bar';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import RootNavigator from './src/navigation/RootNavigator';
import TopTabNavigator from './src/navigation/TopTabNavigator';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,   
      gcTime: 5 * 60 * 1000, 
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <StatusBar style="light" />
        <TopTabNavigator />
        <RootNavigator />
      </NavigationContainer>
    </QueryClientProvider>
  );
}
