import { NotificationFilterType } from '../models/enums/NotificationFilterType';
import type { INotificationFilterStrategy } from './INotificationFilterStrategy';

export const AllNotificationsFilterStrategy: INotificationFilterStrategy = {
  filterType: NotificationFilterType.All,
  i18nLabelKey: 'tabs.all',
  i18nEmptyKey: 'empty.all',
  matches: () => true,
};
