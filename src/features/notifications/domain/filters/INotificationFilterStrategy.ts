import type { NotificationFilterType } from '../models/enums/NotificationFilterType';
import type { RawNotification } from '../strategies/RawNotification';

export interface INotificationFilterStrategy {
  readonly filterType: NotificationFilterType;
  readonly i18nLabelKey: string;
  readonly i18nEmptyKey: string;
  matches(rawNotification: RawNotification): boolean;
}
