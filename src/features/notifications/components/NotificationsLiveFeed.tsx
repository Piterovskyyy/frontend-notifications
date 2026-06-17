import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@/app/hooks';
import { notificationApi } from '@/app/store';
import { useToast } from '@/shared/ui/Toast/ToastProvider';
import { createRandomNotification } from '../api/createRandomNotification';
import { NotificationTypeStrategyFactory } from '../domain/strategies/NotificationTypeStrategyFactory';
import { notificationReceived } from '../store/notificationsSlice';
import { useNotificationDelivery } from '../system/NotificationDeliveryProvider';
import { NotificationToastContent } from './NotificationToastContent';

const ARRIVAL_INTERVAL_MS = 12_000;
const typeStrategyFactory = new NotificationTypeStrategyFactory();

export function NotificationsLiveFeed() {
  const dispatch = useAppDispatch();
  const { t } = useTranslation('notifications');
  const { showToast } = useToast();
  const { deliver } = useNotificationDelivery();

  const translateRef = useRef(t);
  translateRef.current = t;
  const showToastRef = useRef(showToast);
  showToastRef.current = showToast;
  const deliverRef = useRef(deliver);
  deliverRef.current = deliver;

  useEffect(() => {
    const timerId = window.setInterval(() => {
      const notification = createRandomNotification(Date.now());
      notificationApi.injectNotification(notification);
      dispatch(notificationReceived(notification));

      showToastRef.current({
        content: <NotificationToastContent rawNotification={notification} />,
      });

      const strategy = typeStrategyFactory.getStrategy(notification.type);
      const body = translateRef.current(
        strategy.i18nKey,
        strategy.toMessageVariables(notification),
      ).replace(/<\/?b>/g, '');
      deliverRef.current({
        title: translateRef.current('title'),
        body,
        icon: '/bell.svg',
        tag: notification.id,
      });
    }, ARRIVAL_INTERVAL_MS);

    return () => window.clearInterval(timerId);
  }, [dispatch]);

  return null;
}
