import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { useToast } from '@/shared/ui/Toast/ToastProvider';
import { LoadStatus } from '../domain/models/enums/LoadStatus';
import type { NotificationFilterType } from '../domain/models/enums/NotificationFilterType';
import {
  allReadReverted,
  loadNotificationsPage,
  markAllNotificationsRead,
  markNotificationRead,
  setActiveFilter,
} from '../store/notificationsSlice';
import {
  selectActiveFilter,
  selectActiveHasMore,
  selectActiveLoaded,
  selectActiveStatus,
  selectIsActiveEmpty,
  selectVisibleIds,
} from '../store/selectors';

export function useNotifications() {
  const dispatch = useAppDispatch();
  const { t } = useTranslation('notifications');
  const { showToast } = useToast();
  const activeFilter = useAppSelector(selectActiveFilter);
  const visibleIds = useAppSelector(selectVisibleIds);
  const status = useAppSelector(selectActiveStatus);
  const hasMore = useAppSelector(selectActiveHasMore);
  const loaded = useAppSelector(selectActiveLoaded);
  const isEmpty = useAppSelector(selectIsActiveEmpty);

  const isUnloaded = !loaded && status === LoadStatus.Idle;
  useEffect(() => {
    if (isUnloaded) {
      void dispatch(loadNotificationsPage({ filterType: activeFilter, replace: true }));
    }
  }, [dispatch, activeFilter, isUnloaded]);

  const loadMore = useCallback(() => {
    void dispatch(loadNotificationsPage({ filterType: activeFilter, replace: false }));
  }, [dispatch, activeFilter]);

  const changeFilter = useCallback(
    (filterType: NotificationFilterType) => {
      dispatch(setActiveFilter(filterType));
    },
    [dispatch],
  );

  const markRead = useCallback(
    (id: string) => {
      void dispatch(markNotificationRead(id));
    },
    [dispatch],
  );

  const markAllRead = useCallback(async () => {
    const result = await dispatch(markAllNotificationsRead());
    if (markAllNotificationsRead.fulfilled.match(result) && result.payload) {
      const snapshot = result.payload;
      showToast({
        content: t('toast.markedAllRead'),
        actionLabel: t('actions.undo'),
        onAction: () => {
          dispatch(allReadReverted(snapshot));
        },
      });
    }
  }, [dispatch, showToast, t]);

  return {
    activeFilter,
    visibleIds,
    status,
    hasMore,
    isEmpty,
    loadMore,
    changeFilter,
    markRead,
    markAllRead,
  };
}
