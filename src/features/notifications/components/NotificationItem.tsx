import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Notification} from '../types/notification.types';
import {NOTIFICATION_TYPES} from '../constants/notificationConfig';
import {formatNotificationTimestamp} from '../utils/formatTimestamp';
import {colors} from '../../../constants/colors';

interface NotificationItemProps {
  notification: Notification;
  onPress?: (notification: Notification) => void;
}

export function NotificationItem({
  notification,
  onPress,
}: NotificationItemProps) {
  const config = NOTIFICATION_TYPES[notification.type];

  const handlePress = () => {
    console.log('Navigate to notification detail', notification.id);
    onPress?.(notification);
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.7}>
      <View style={styles.content}>
        <View style={[styles.iconContainer, {backgroundColor: config.backgroundColor}]}>
          <Text style={styles.icon}>{config.icon}</Text>
          {!notification.isRead && <View style={styles.unreadDot} />}
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {notification.title}
          </Text>
          <Text style={styles.description} numberOfLines={2}>
            {notification.description}
          </Text>
          <Text style={styles.timestamp}>
            {formatNotificationTimestamp(notification)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 80,
    paddingVertical: 8,
    paddingHorizontal: 16,
    // borderBottomWidth: 1,
    borderBottomColor: colors.grayVariant_2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.background,
    borderRadius: 12,
padding: 12
},
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    position: 'relative',
  },
  icon: {
    fontSize: 18,
  },
  unreadDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.secondary,
    borderWidth: 2,
    borderColor: colors.black,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.white,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: colors.label,
    marginBottom: 4,
    lineHeight: 20,
  },
  timestamp: {
    fontSize: 12,
    color: colors.grayVariant_1,
  },
});
