import {NotificationType} from '../types/notification.types';
import {colors} from '../../../constants/colors';

export interface NotificationTypeConfig {
  icon: string;
  color: string;
  backgroundColor: string;
}

export const NOTIFICATION_TYPES: Record<NotificationType, NotificationTypeConfig> = {
  priceAlert: {
    icon: '🔔',
    color: '#FFB800',
    backgroundColor: 'rgba(255, 184, 0, 0.2)',
  },
  aiPrediction: {
    icon: '🤖',
    color: colors.secondary,
    backgroundColor: 'rgba(36, 107, 253, 0.2)',
  },
  rugPullWarning: {
    icon: '⚠️',
    color: colors.red,
    backgroundColor: 'rgba(255, 71, 87, 0.2)',
  },
  portfolioUpdate: {
    icon: '📈',
    color: colors.green,
    backgroundColor: 'rgba(0, 208, 132, 0.2)',
  },
  securityAlert: {
    icon: '🔐',
    color: colors.red,
    backgroundColor: 'rgba(255, 71, 87, 0.2)',
  },
  newFeature: {
    icon: '✨',
    color: colors.secondary,
    backgroundColor: 'rgba(36, 107, 253, 0.2)',
  },
  social: {
    icon: '👥',
    color: colors.label,
    backgroundColor: 'rgba(160, 160, 160, 0.2)',
  },
};
