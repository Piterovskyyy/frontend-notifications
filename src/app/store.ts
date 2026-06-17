import { configureStore } from '@reduxjs/toolkit';
import type { INotificationApi } from '@/features/notifications/api/INotificationApi';
import { MockNotificationApi } from '@/features/notifications/api/MockNotificationApi';
import { notificationsReducer } from '@/features/notifications/store/notificationsSlice';

export interface IThunkExtra {
  notificationApi: INotificationApi;
}

export function createStore(api: INotificationApi) {
  const extra: IThunkExtra = { notificationApi: api };
  return configureStore({
    reducer: {
      notifications: notificationsReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({ thunk: { extraArgument: extra } }),
  });
}

export const notificationApi = new MockNotificationApi();
export const store = createStore(notificationApi);

export type AppStore = ReturnType<typeof createStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
