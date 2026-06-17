import { NotificationFilterType } from '../models/enums/NotificationFilterType';
import type { INotificationFilterStrategy } from './INotificationFilterStrategy';

export const UnreadNotificationsFilterStrategy: INotificationFilterStrategy = {
  filterType: NotificationFilterType.Unread,
  i18nLabelKey: 'tabs.unread',
  i18nEmptyKey: 'empty.unread',
  matches: (rawNotification) => !rawNotification.isRead,
};
