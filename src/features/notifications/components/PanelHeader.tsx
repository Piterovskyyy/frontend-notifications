import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/app/hooks';
import { Badge } from '@/shared/ui/Badge/Badge';
import { selectUnreadCount } from '../store/selectors';
import styles from './PanelHeader.module.css';

export function PanelHeader() {
  const { t } = useTranslation('notifications');
  const unreadCount = useAppSelector(selectUnreadCount);

  return (
    <header className={styles.header}>
      <h2 className={styles.title}>{t('title')}</h2>
      <Badge count={unreadCount} />
    </header>
  );
}
