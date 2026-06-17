import { memo, useMemo } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { useAppSelector } from '@/app/hooks';
import { formatRelativeTime } from '@/i18n/formatters';
import { useRelativeTimeNow } from '@/shared/time/RelativeTimeContext';
import { mapNotificationToItem } from '../domain/mapNotificationToItem';
import { NotificationTypeStrategyFactory } from '../domain/strategies/NotificationTypeStrategyFactory';
import { selectNotificationById } from '../store/selectors';
import { TypeIcon } from './TypeIcon';
import styles from './NotificationItem.module.css';

const typeStrategyFactory = new NotificationTypeStrategyFactory();

interface INotificationItemProps {
  id: string;
  onMarkRead: (id: string) => void;
}

export const NotificationItem = memo(function NotificationItem({
  id,
  onMarkRead,
}: INotificationItemProps) {
  const { t, i18n } = useTranslation('notifications');
  const rawNotification = useAppSelector((state) => selectNotificationById(state, id));
  const now = useRelativeTimeNow();

  const item = useMemo(
    () =>
      rawNotification
        ? mapNotificationToItem(rawNotification, (iso) =>
            formatRelativeTime(iso, now, i18n.language),
          )
        : null,
    [rawNotification, now, i18n.language],
  );

  if (!rawNotification || !item) {
    return null;
  }

  const handleActivate = () => {
    typeStrategyFactory.getStrategy(rawNotification.type).activate(rawNotification, {
      markAsRead: onMarkRead,
      navigate: () => {
      },
    });
  };

  return (
    <li>
      <button
        type="button"
        className={`${styles.row} ${item.isRead ? '' : styles.unread}`}
        onClick={handleActivate}
      >
        <TypeIcon iconName={item.iconName} accentColor={item.accentColor} />
        <span className={styles.body}>
          <span className={styles.message}>
            <Trans
              t={t}
              i18nKey={item.i18nKey}
              values={item.i18nValues}
              components={{ b: <strong /> }}
            />
          </span>
          <span className={styles.time}>{item.relativeTime}</span>
        </span>
        {item.isRead ? null : <span className={styles.dot} aria-hidden="true" />}
      </button>
    </li>
  );
});
