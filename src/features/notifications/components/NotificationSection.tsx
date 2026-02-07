import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Notification} from '../types/notification.types';
import {NotificationItem} from './NotificationItem';
import {colors} from '../../../constants/colors';

interface NotificationSectionProps {
  label: string;
  notifications: Notification[];
  onNotificationPress?: (notification: Notification) => void;
}

export function NotificationSection({
  label,
  notifications,
  onNotificationPress,
}: NotificationSectionProps) {
  if (notifications.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionHeader}>{label.toUpperCase()}</Text>
      {notifications.map(notification => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onPress={onNotificationPress}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
    paddingHorizontal: 16
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.grayVariant_1,
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    paddingVertical: 8,
    letterSpacing: 0.5,
  },
});
