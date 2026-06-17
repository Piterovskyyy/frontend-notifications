import type { RootState } from '@/app/store';
import { LoadStatus } from '../domain/models/enums/LoadStatus';
import type { NotificationFilterType } from '../domain/models/enums/NotificationFilterType';
import type { RawNotification } from '../domain/strategies/RawNotification';

const selectSlice = (state: RootState) => state.notifications;

export const selectActiveFilter = (state: RootState): NotificationFilterType =>
  selectSlice(state).activeFilter;

const selectActiveFilterState = (state: RootState) =>
  selectSlice(state).byFilter[selectSlice(state).activeFilter];

export const selectVisibleIds = (state: RootState): string[] =>
  selectActiveFilterState(state).ids;

export const selectActiveStatus = (state: RootState): LoadStatus =>
  selectActiveFilterState(state).status;

export const selectActiveHasMore = (state: RootState): boolean =>
  selectActiveFilterState(state).hasMore;

export const selectActiveLoaded = (state: RootState): boolean =>
  selectActiveFilterState(state).loaded;

export const selectIsActiveEmpty = (state: RootState): boolean => {
  const filterState = selectActiveFilterState(state);
  return filterState.status !== LoadStatus.Loading && filterState.ids.length === 0;
};

export const selectUnreadCount = (state: RootState): number => selectSlice(state).unreadCount;

export const selectNotificationById = (
  state: RootState,
  id: string,
): RawNotification | undefined => selectSlice(state).entities[id];
