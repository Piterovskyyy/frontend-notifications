import { useMemo } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { NotificationTypeStrategyFactory } from '../domain/strategies/NotificationTypeStrategyFactory';
import type { RawNotification } from '../domain/strategies/RawNotification';
import { TypeIcon } from './TypeIcon';
import styles from './NotificationToastContent.module.css';

const typeStrategyFactory = new NotificationTypeStrategyFactory();

interface INotificationToastContentProps {
  rawNotification: RawNotification;
}

export function NotificationToastContent({ rawNotification }: INotificationToastContentProps) {
  const { t } = useTranslation('notifications');
  const strategy = useMemo(
    () => typeStrategyFactory.getStrategy(rawNotification.type),
    [rawNotification.type],
  );

  return (
    <div className={styles.body}>
      <TypeIcon iconName={strategy.iconName} accentColor={strategy.accentColor} />
      <span className={styles.text}>
        <span className={styles.message}>
          <Trans
            t={t}
            i18nKey={strategy.i18nKey}
            values={strategy.toMessageVariables(rawNotification)}
            components={{ b: <strong /> }}
          />
        </span>
        <span className={styles.time}>{t('toast.justNow')}</span>
      </span>
    </div>
  );
}
