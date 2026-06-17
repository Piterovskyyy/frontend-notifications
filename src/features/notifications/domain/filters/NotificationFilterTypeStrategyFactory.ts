import { NotificationFilterType } from '../models/enums/NotificationFilterType';
import type { INotificationFilterStrategy } from './INotificationFilterStrategy';
import { AllNotificationsFilterStrategy } from './AllNotificationsFilterStrategy';
import { UnreadNotificationsFilterStrategy } from './UnreadNotificationsFilterStrategy';

type FilterStrategyByType = {
  [F in NotificationFilterType]: INotificationFilterStrategy;
};

const filterStrategyByType: FilterStrategyByType = {
  [NotificationFilterType.All]: AllNotificationsFilterStrategy,
  [NotificationFilterType.Unread]: UnreadNotificationsFilterStrategy,
};

export class NotificationFilterTypeStrategyFactory {
  getStrategy(filterType: NotificationFilterType): INotificationFilterStrategy {
    return filterStrategyByType[filterType];
  }

  getAll(): INotificationFilterStrategy[] {
    return Object.values(filterStrategyByType);
  }
}
