import {Notification} from '../types/notification.types';

export function formatNotificationTimestamp(notification: Notification): string {
  const now = new Date();
  const diffMs = now.getTime() - notification.timestamp.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) {
    return 'Just now';
  }
  if (diffMins < 60) {
    return `${diffMins} ${diffMins === 1 ? 'minute' : 'minutes'} ago`;
  }
  if (diffHours < 24) {
    return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`;
  }
  if (diffDays === 1) {
    const timeStr = notification.timestamp.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    return `Yesterday at ${timeStr}`;
  }
  if (diffDays < 7) {
    return `${diffDays} days ago`;
  }

  return notification.timestamp.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: notification.timestamp.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
}

export function groupNotificationsByDate(
  notifications: Notification[],
): Array<{label: string; notifications: Notification[]}> {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const groups: Array<{label: string; notifications: Notification[]}> = [];
  const todayNotifications: Notification[] = [];
  const yesterdayNotifications: Notification[] = [];
  const earlierNotifications: Notification[] = [];

  notifications.forEach(notification => {
    const notifDate = new Date(
      notification.timestamp.getFullYear(),
      notification.timestamp.getMonth(),
      notification.timestamp.getDate(),
    );

    if (notifDate.getTime() === today.getTime()) {
      todayNotifications.push(notification);
    } else if (notifDate.getTime() === yesterday.getTime()) {
      yesterdayNotifications.push(notification);
    } else {
      earlierNotifications.push(notification);
    }
  });

  if (todayNotifications.length > 0) {
    groups.push({label: 'Today', notifications: todayNotifications});
  }
  if (yesterdayNotifications.length > 0) {
    groups.push({label: 'Yesterday', notifications: yesterdayNotifications});
  }
  if (earlierNotifications.length > 0) {
    groups.push({label: 'Earlier', notifications: earlierNotifications});
  }

  return groups;
}
