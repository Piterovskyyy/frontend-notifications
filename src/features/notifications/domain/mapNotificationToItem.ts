import type { INotificationItem } from './models/interfaces/INotificationItem';
import type { RelativeTimeFormatter } from './models/types/RelativeTimeFormatter';
import type { RawNotification } from './strategies/RawNotification';
import { NotificationTypeStrategyFactory } from './strategies/NotificationTypeStrategyFactory';

const typeStrategyFactory = new NotificationTypeStrategyFactory();

export function mapNotificationToItem(
  rawNotification: RawNotification,
  formatRelativeTime: RelativeTimeFormatter,
): INotificationItem {
  const strategy = typeStrategyFactory.getStrategy(rawNotification.type);
  return {
    id: rawNotification.id,
    isRead: rawNotification.isRead,
    iconName: strategy.iconName,
    accentColor: strategy.accentColor,
    i18nKey: strategy.i18nKey,
    i18nValues: strategy.toMessageVariables(rawNotification),
    relativeTime: formatRelativeTime(rawNotification.createdAt),
  };
}
