import { NotificationFilterTypeStrategyFactory } from '../domain/filters/NotificationFilterTypeStrategyFactory';
import type { NotificationFilterType } from '../domain/models/enums/NotificationFilterType';
import type { IPage } from '../domain/models/interfaces/IPage';
import type { RawNotification } from '../domain/strategies/RawNotification';
import { createSeedNotifications } from './createSeedNotifications';
import type { INotificationApi } from './INotificationApi';

const DEFAULT_LATENCY = 600;

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export class MockNotificationApi implements INotificationApi {
  private readonly notifications: RawNotification[];
  private readonly latency: number;
  private readonly filterFactory = new NotificationFilterTypeStrategyFactory();

  constructor(
    seed: RawNotification[] = createSeedNotifications(),
    latency: number = DEFAULT_LATENCY,
  ) {
    this.notifications = [...seed].sort((first, second) =>
      second.createdAt.localeCompare(first.createdAt),
    );
    this.latency = latency;
  }

  async fetchPage(
    filterType: NotificationFilterType,
    cursor: string | null,
    limit: number,
  ): Promise<IPage<RawNotification>> {
    await delay(this.latency);

    const filterStrategy = this.filterFactory.getStrategy(filterType);
    const matching = this.notifications.filter((notification) =>
      filterStrategy.matches(notification),
    );

    const startIndex = cursor === null ? 0 : this.indexAfter(matching, cursor);
    const items = matching.slice(startIndex, startIndex + limit);
    const reachedEnd = startIndex + items.length >= matching.length;
    const nextCursor = reachedEnd ? null : items[items.length - 1].id;

    return { items: items.map((notification) => ({ ...notification })), nextCursor };
  }

  injectNotification(notification: RawNotification): void {
    this.notifications.unshift(structuredClone(notification));
  }

  async getUnreadCount(): Promise<number> {
    await delay(this.latency);
    return this.notifications.reduce((count, notification) => count + (notification.isRead ? 0 : 1), 0);
  }

  async markAsRead(id: string): Promise<void> {
    await delay(this.latency);
    const target = this.notifications.find((notification) => notification.id === id);
    if (target) {
      target.isRead = true;
    }
  }

  async markAllAsRead(): Promise<void> {
    await delay(this.latency);
    for (const notification of this.notifications) {
      notification.isRead = true;
    }
  }

  private indexAfter(list: RawNotification[], cursor: string): number {
    const index = list.findIndex((notification) => notification.id === cursor);
    return index === -1 ? list.length : index + 1;
  }
}
