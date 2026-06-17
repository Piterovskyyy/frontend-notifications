import { BellOff } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './EmptyState.module.css';

interface IEmptyStateProps {
  messageKey: string;
}

export function EmptyState({ messageKey }: IEmptyStateProps) {
  const { t } = useTranslation('notifications');
  return (
    <div className={styles.empty}>
      <span className={styles.iconWrap}>
        <BellOff className={styles.icon} aria-hidden="true" />
      </span>
      <p className={styles.text}>{t(messageKey)}</p>
    </div>
  );
}
