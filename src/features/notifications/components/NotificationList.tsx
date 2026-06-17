import { useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useInfiniteScroll } from '@/shared/hooks/useInfiniteScroll';
import { Button } from '@/shared/ui/Button/Button';
import { NotificationFilterTypeStrategyFactory } from '../domain/filters/NotificationFilterTypeStrategyFactory';
import { LoadStatus } from '../domain/models/enums/LoadStatus';
import type { NotificationFilterType } from '../domain/models/enums/NotificationFilterType';
import { EmptyState } from './EmptyState';
import { NotificationItem } from './NotificationItem';
import { NotificationSkeletonList } from './NotificationSkeleton';
import styles from './NotificationList.module.css';

interface INotificationListProps {
  activeFilter: NotificationFilterType;
  visibleIds: string[];
  status: LoadStatus;
  hasMore: boolean;
  isEmpty: boolean;
  onLoadMore: () => void;
  onMarkRead: (id: string) => void;
}

export function NotificationList({
  activeFilter,
  visibleIds,
  status,
  hasMore,
  onLoadMore,
  onMarkRead,
}: INotificationListProps) {
  const { t } = useTranslation('notifications');
  const scrollRef = useRef<HTMLDivElement>(null);
  const filterFactory = useMemo(() => new NotificationFilterTypeStrategyFactory(), []);

  const canLoadMore = hasMore && status === LoadStatus.Idle;
  const sentinelRef = useInfiniteScroll({ onLoadMore, canLoadMore, rootRef: scrollRef });

  const hasItems = visibleIds.length > 0;
  const showInitialSkeleton = status === LoadStatus.Loading && !hasItems;
  const showError = status === LoadStatus.Error && !hasItems;
  const showEmpty = !showInitialSkeleton && !showError && !hasItems;

  return (
    <div
      ref={scrollRef}
      className={styles.scroll}
      id="notifications-tabpanel"
      role="tabpanel"
      aria-labelledby={`notifications-tab-${activeFilter}`}
      tabIndex={0}
    >
      {showInitialSkeleton ? <NotificationSkeletonList count={5} /> : null}

      {showError ? (
        <div className={styles.error}>
          <p>{t('list.errorTitle')}</p>
          <Button variant="link" onClick={onLoadMore}>
            {t('list.retry')}
          </Button>
        </div>
      ) : null}

      {showEmpty ? (
        <EmptyState messageKey={filterFactory.getStrategy(activeFilter).i18nEmptyKey} />
      ) : null}

      {hasItems ? (
        <ul className={styles.list}>
          {visibleIds.map((id) => (
            <NotificationItem key={id} id={id} onMarkRead={onMarkRead} />
          ))}
        </ul>
      ) : null}

      {status === LoadStatus.LoadingMore ? <NotificationSkeletonList count={2} /> : null}

      {canLoadMore ? <div ref={sentinelRef} className={styles.sentinel} aria-hidden="true" /> : null}

      {!hasMore && hasItems && status === LoadStatus.Idle ? (
        <p className={styles.endNote}>{t('list.endReached')}</p>
      ) : null}
    </div>
  );
}
