import type { NotificationFilterType } from '../domain/models/enums/NotificationFilterType';
import type { IPage } from '../domain/models/interfaces/IPage';
import type { RawNotification } from '../domain/strategies/RawNotification';

export interface INotificationApi {
  fetchPage(
    filterType: NotificationFilterType,
    cursor: string | null,
    limit: number,
  ): Promise<IPage<RawNotification>>;
  getUnreadCount(): Promise<number>;
  markAsRead(id: string): Promise<void>;
  markAllAsRead(): Promise<void>;
}
