import { Bell } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { useAnimatedDisclosure } from '@/shared/hooks/useAnimatedDisclosure';
import { Badge } from '@/shared/ui/Badge/Badge';
import { IconButton } from '@/shared/ui/IconButton/IconButton';
import { Tooltip } from '@/shared/ui/Tooltip/Tooltip';
import { loadUnreadCount } from '../store/notificationsSlice';
import { selectUnreadCount } from '../store/selectors';
import { primeNotificationSound } from '../system/playNotificationSound';
import { NotificationPanel } from './NotificationPanel';
import styles from './NotificationBell.module.css';

const PANEL_EXIT_MS = 160;

export function NotificationBell() {
  const { t } = useTranslation('notifications');
  const dispatch = useAppDispatch();
  const unreadCount = useAppSelector(selectUnreadCount);
  const [isOpen, setIsOpen] = useState(false);
  const shouldRenderPanel = useAnimatedDisclosure(isOpen, PANEL_EXIT_MS);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    void dispatch(loadUnreadCount());
  }, [dispatch]);

  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => {
    primeNotificationSound();
    setIsOpen((open) => !open);
  }, []);

  const baseLabel = isOpen ? t('a11y.closeLabel') : t('a11y.openLabel');
  const label =
    unreadCount > 0 ? `${baseLabel}, ${t('a11y.unreadStatus', { count: unreadCount })}` : baseLabel;

  return (
    <div className={styles.root}>
      <Tooltip label={baseLabel}>
        <IconButton
          ref={triggerRef}
          label={label}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={toggle}
        >
          <Bell />
          <Badge key={unreadCount} count={unreadCount} className={styles.badge} />
        </IconButton>
      </Tooltip>
      {shouldRenderPanel ? (
        <NotificationPanel isOpen={isOpen} onClose={close} triggerRef={triggerRef} />
      ) : null}
    </div>
  );
}
