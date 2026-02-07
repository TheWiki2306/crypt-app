export type NotificationType =
  | 'priceAlert'
  | 'aiPrediction'
  | 'rugPullWarning'
  | 'portfolioUpdate'
  | 'securityAlert'
  | 'newFeature'
  | 'social';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: Date;
  isRead: boolean;
  relatedCoinId?: string;
  relatedCoinSymbol?: string;
  metadata?: Record<string, unknown>;
}

export interface NotificationSection {
  label: string;
  notifications: Notification[];
}
