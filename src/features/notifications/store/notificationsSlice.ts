import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { IThunkExtra, RootState } from '@/app/store';
import { LoadStatus } from '../domain/models/enums/LoadStatus';
import { NotificationFilterType } from '../domain/models/enums/NotificationFilterType';
import type { RawNotification } from '../domain/strategies/RawNotification';
import { NOTIFICATIONS_PAGE_SIZE } from '../notificationsConfig';

interface IFilterSliceState {
  ids: string[];
  cursor: string | null;
  hasMore: boolean;
  status: LoadStatus;
  loaded: boolean;
}

interface INotificationsState {
  entities: Record<string, RawNotification>;
  unreadCount: number;
  activeFilter: NotificationFilterType;
  byFilter: Record<NotificationFilterType, IFilterSliceState>;
}

function createFilterSliceState(): IFilterSliceState {
  return { ids: [], cursor: null, hasMore: true, status: LoadStatus.Idle, loaded: false };
}

function sortedUnreadIds(entities: Record<string, RawNotification>): string[] {
  return Object.values(entities)
    .filter((notification) => !notification.isRead)
    .sort((first, second) => second.createdAt.localeCompare(first.createdAt))
    .map((notification) => notification.id);
}

const initialState: INotificationsState = {
  entities: {},
  unreadCount: 0,
  activeFilter: NotificationFilterType.All,
  byFilter: {
    [NotificationFilterType.All]: createFilterSliceState(),
    [NotificationFilterType.Unread]: createFilterSliceState(),
  },
};

interface ILoadPageArgs {
  filterType: NotificationFilterType;
  replace: boolean;
}

interface ILoadPageResult {
  filterType: NotificationFilterType;
  items: RawNotification[];
  nextCursor: string | null;
  replace: boolean;
}

export const loadNotificationsPage = createAsyncThunk<
  ILoadPageResult,
  ILoadPageArgs,
  { state: RootState; extra: IThunkExtra }
>('notifications/loadPage', async ({ filterType, replace }, { getState, extra }) => {
  const cursor = replace ? null : getState().notifications.byFilter[filterType].cursor;
  const page = await extra.notificationApi.fetchPage(filterType, cursor, NOTIFICATIONS_PAGE_SIZE);
  return { filterType, items: page.items, nextCursor: page.nextCursor, replace };
});

export const loadUnreadCount = createAsyncThunk<number, void, { extra: IThunkExtra }>(
  'notifications/loadUnreadCount',
  (_, { extra }) => extra.notificationApi.getUnreadCount(),
);

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    setActiveFilter(state, action: PayloadAction<NotificationFilterType>) {
      const unread = state.byFilter[NotificationFilterType.Unread];
      unread.ids = unread.ids.filter((id) => !state.entities[id]?.isRead);
      state.activeFilter = action.payload;
    },
    notificationReceived(state, action: PayloadAction<RawNotification>) {
      const notification = action.payload;
      if (state.entities[notification.id]) {
        return;
      }
      state.entities[notification.id] = notification;

      const all = state.byFilter[NotificationFilterType.All];
      if (all.loaded) {
        all.ids.unshift(notification.id);
      }
      if (!notification.isRead) {
        state.unreadCount += 1;
        const unread = state.byFilter[NotificationFilterType.Unread];
        if (unread.loaded) {
          unread.ids.unshift(notification.id);
        }
      }
    },
    readApplied(state, action: PayloadAction<string>) {
      const notification = state.entities[action.payload];
      if (notification && !notification.isRead) {
        notification.isRead = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    readReverted(state, action: PayloadAction<string>) {
      const notification = state.entities[action.payload];
      if (notification && notification.isRead) {
        notification.isRead = false;
        state.unreadCount += 1;
      }
    },
    allReadApplied(state) {
      Object.values(state.entities).forEach((notification) => {
        notification.isRead = true;
      });
      state.unreadCount = 0;
    },
    allReadReverted(
      state,
      action: PayloadAction<{ readById: Record<string, boolean>; unreadCount: number }>,
    ) {
      Object.entries(action.payload.readById).forEach(([id, isRead]) => {
        const notification = state.entities[id];
        if (notification) {
          notification.isRead = isRead;
        }
      });
      state.unreadCount = action.payload.unreadCount;
      const unread = state.byFilter[NotificationFilterType.Unread];
      if (unread.loaded) {
        unread.ids = sortedUnreadIds(state.entities);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadNotificationsPage.pending, (state, action) => {
        const { filterType, replace } = action.meta.arg;
        state.byFilter[filterType].status = replace
          ? LoadStatus.Loading
          : LoadStatus.LoadingMore;
      })
      .addCase(loadNotificationsPage.fulfilled, (state, action) => {
        const { filterType, items, nextCursor, replace } = action.payload;
        const filterState = state.byFilter[filterType];

        if (replace) {
          filterState.ids = [];
        }
        for (const item of items) {
          state.entities[item.id] = item;
          if (!filterState.ids.includes(item.id)) {
            filterState.ids.push(item.id);
          }
        }
        filterState.cursor = nextCursor;
        filterState.hasMore = nextCursor !== null;
        filterState.status = LoadStatus.Idle;
        filterState.loaded = true;
      })
      .addCase(loadNotificationsPage.rejected, (state, action) => {
        state.byFilter[action.meta.arg.filterType].status = LoadStatus.Error;
      })
      .addCase(loadUnreadCount.fulfilled, (state, action) => {
        state.unreadCount = action.payload;
      });
  },
});

export const {
  setActiveFilter,
  notificationReceived,
  readApplied,
  readReverted,
  allReadApplied,
  allReadReverted,
} = notificationsSlice.actions;

export interface IMarkAllReadSnapshot {
  readById: Record<string, boolean>;
  unreadCount: number;
}

export const markNotificationRead = createAsyncThunk<
  void,
  string,
  { state: RootState; extra: IThunkExtra }
>('notifications/markRead', async (id, { dispatch, getState, extra }) => {
  const notification = getState().notifications.entities[id];
  if (!notification || notification.isRead) {
    return;
  }
  dispatch(readApplied(id));
  try {
    await extra.notificationApi.markAsRead(id);
  } catch (error) {
    dispatch(readReverted(id));
    throw error;
  }
});

export const markAllNotificationsRead = createAsyncThunk<
  IMarkAllReadSnapshot | undefined,
  void,
  { state: RootState; extra: IThunkExtra }
>('notifications/markAllRead', async (_, { dispatch, getState, extra }) => {
  const { entities, unreadCount } = getState().notifications;
  if (unreadCount === 0) {
    return undefined;
  }
  const readById: Record<string, boolean> = {};
  Object.entries(entities).forEach(([id, notification]) => {
    readById[id] = notification.isRead;
  });
  dispatch(allReadApplied());
  try {
    await extra.notificationApi.markAllAsRead();
    return { readById, unreadCount };
  } catch (error) {
    dispatch(allReadReverted({ readById, unreadCount }));
    throw error;
  }
});

export const notificationsReducer = notificationsSlice.reducer;
