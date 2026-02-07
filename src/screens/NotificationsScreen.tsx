import React, {useMemo, useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Image,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {Notification} from '../features/notifications/types/notification.types';
import {NotificationSection} from '../features/notifications/components/NotificationSection';
import {groupNotificationsByDate} from '../features/notifications/utils/formatTimestamp';
import {useNotificationStore} from '../features/notifications/store/useNotificationStore';
import {colors} from '../constants/colors';
import Icons from '../constants/icons';


export default function NotificationsScreen() {
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = useState(false);
  const {notifications, setNotifications, markAllAsRead, markAsRead} = useNotificationStore();
  
  // Initialize with mock data if store is empty
  useEffect(() => {
    if (notifications.length === 0) {
      const mockNotifications: Notification[] = [
        // Mock data - Today
        {
          id: '1',
          type: 'priceAlert',
          title: 'BTC reached $45,000',
          description: 'Price alert triggered',
          timestamp: new Date(Date.now() - 2 * 60000),
          isRead: false,
          relatedCoinId: 'bitcoin',
          relatedCoinSymbol: 'BTC',
        },
        {
          id: '2',
          type: 'aiPrediction',
          title: 'New AI prediction for ETH',
          description: '85% confidence bullish',
          timestamp: new Date(Date.now() - 60 * 60000),
          isRead: false,
          relatedCoinId: 'ethereum',
          relatedCoinSymbol: 'ETH',
        },
        // Mock data - Yesterday
        {
          id: '3',
          type: 'rugPullWarning',
          title: 'Rug pull warning: XYZ',
          description: 'Risk score: 85/100',
          timestamp: new Date(Date.now() - 24 * 60 * 60000 - 8 * 60 * 60000),
          isRead: true,
          relatedCoinId: 'xyz',
          relatedCoinSymbol: 'XYZ',
        },
        {
          id: '4',
          type: 'portfolioUpdate',
          title: 'Portfolio up 5% today',
          description: 'Your best performer: SOL',
          timestamp: new Date(Date.now() - 24 * 60 * 60000 - 15 * 60 * 60000),
          isRead: true,
        },
        // Mock data - Earlier
        {
          id: '5',
          type: 'newFeature',
          title: 'New feature: Advanced charts',
          description: 'Check out our new charting tools',
          timestamp: new Date(Date.now() - 3 * 24 * 60 * 60000),
          isRead: true,
        },
      ];
      setNotifications(mockNotifications);
    }
  }, [notifications.length, setNotifications]);

  const groupedNotifications = useMemo(
    () => groupNotificationsByDate(notifications),
    [notifications],
  );

  const handleMarkAllRead = () => {
    markAllAsRead();
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const handleNotificationPress = (notification: Notification) => {
    console.log('Navigate to notification detail', notification.id);
    
    markAsRead(notification.id);
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}>
          <Image source={Icons.back} style={styles.backIcon} resizeMode="contain" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity
          onPress={handleMarkAllRead}
          style={styles.markAllButton}
          activeOpacity={0.7}
          disabled={unreadCount === 0}>
          <Text
            style={[
              styles.markAllText,
              unreadCount === 0 && styles.markAllTextDisabled,
            ]}>
            Mark All
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.secondary}
          />
        }>
        {groupedNotifications.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No notifications</Text>
          </View>
        ) : (
          groupedNotifications.map((section, index) => (
            <NotificationSection
              key={section.label}
              label={section.label}
              notifications={section.notifications}
              onNotificationPress={handleNotificationPress}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    
    borderBottomWidth: 1,
    borderBottomColor: colors.grayVariant_2,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    tintColor: colors.white,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.white,
    flex: 1,
    textAlign: 'center',
  },
  markAllButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  markAllText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.secondary,
  },
  markAllTextDisabled: {
    color: colors.grayVariant_1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: colors.label,
  },
});
