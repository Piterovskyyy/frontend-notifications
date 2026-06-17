import { CheckCheck, Settings } from 'lucide-react';
import { useEffect, useRef, type RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/app/hooks';
import { useEscapeKey } from '@/shared/hooks/useEscapeKey';
import { useOutsideClick } from '@/shared/hooks/useOutsideClick';
import { RelativeTimeProvider } from '@/shared/time/RelativeTimeContext';
import { Button } from '@/shared/ui/Button/Button';
import { IconButton } from '@/shared/ui/IconButton/IconButton';
import { Tooltip } from '@/shared/ui/Tooltip/Tooltip';
import { useNotifications } from '../hooks/useNotifications';
import { RELATIVE_TIME_TICK_MS } from '../notificationsConfig';
import { selectUnreadCount } from '../store/selectors';
import { useNotificationDelivery } from '../system/NotificationDeliveryProvider';
import { NotificationList } from './NotificationList';
import { NotificationTabs } from './NotificationTabs';
import { PanelHeader } from './PanelHeader';
import styles from './NotificationPanel.module.css';

interface INotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

export function NotificationPanel({ isOpen, onClose, triggerRef }: INotificationPanelProps) {
  const { t } = useTranslation('notifications');
  const panelRef = useRef<HTMLDivElement>(null);
  const unreadCount = useAppSelector(selectUnreadCount);
  const { requestSystemPermission } = useNotificationDelivery();
  const {
    activeFilter,
    visibleIds,
    status,
    hasMore,
    isEmpty,
    loadMore,
    changeFilter,
    markRead,
    markAllRead,
  } = useNotifications();

  useOutsideClick(onClose, [panelRef, triggerRef]);
  useEscapeKey(onClose);

  useEffect(() => {
    panelRef.current?.focus();
    const trigger = triggerRef.current;
    const panel = panelRef.current;
    return () => {
      if (trigger && panel?.contains(document.activeElement)) {
        trigger.focus();
      }
    };
  }, [triggerRef]);

  return (
    <div
      ref={panelRef}
      className={`${styles.panel} ${isOpen ? styles.open : styles.closed}`}
      role="dialog"
      aria-label={t('a11y.panelLabel')}
      tabIndex={-1}
    >
      <RelativeTimeProvider active={isOpen} intervalMs={RELATIVE_TIME_TICK_MS}>
        <PanelHeader />
        <div className={styles.toolbar}>
          <NotificationTabs activeFilter={activeFilter} onChange={changeFilter} />
          <div className={styles.toolbarActions}>
            <Button
              variant="link"
              leadingIcon={<CheckCheck />}
              onClick={markAllRead}
              disabled={unreadCount === 0}
            >
              {t('actions.markAllRead')}
            </Button>
            <Tooltip label={t('actions.settings')} align="end">
              <IconButton label={t('actions.settings')} onClick={requestSystemPermission}>
                <Settings />
              </IconButton>
            </Tooltip>
          </div>
        </div>
        <NotificationList
          activeFilter={activeFilter}
          visibleIds={visibleIds}
          status={status}
          hasMore={hasMore}
          isEmpty={isEmpty}
          onLoadMore={loadMore}
          onMarkRead={markRead}
        />
      </RelativeTimeProvider>
    </div>
  );
}
