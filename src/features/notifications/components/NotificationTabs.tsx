import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { NotificationFilterTypeStrategyFactory } from '../domain/filters/NotificationFilterTypeStrategyFactory';
import type { NotificationFilterType } from '../domain/models/enums/NotificationFilterType';
import styles from './NotificationTabs.module.css';

interface INotificationTabsProps {
  activeFilter: NotificationFilterType;
  onChange: (filterType: NotificationFilterType) => void;
}

export function NotificationTabs({ activeFilter, onChange }: INotificationTabsProps) {
  const { t } = useTranslation('notifications');
  const filterStrategies = useMemo(
    () => new NotificationFilterTypeStrategyFactory().getAll(),
    [],
  );

  return (
    <div className={styles.tabs} role="tablist" aria-label={t('a11y.panelLabel')}>
      {filterStrategies.map((filterStrategy) => {
        const isActive = filterStrategy.filterType === activeFilter;
        return (
          <button
            key={filterStrategy.filterType}
            type="button"
            role="tab"
            id={`notifications-tab-${filterStrategy.filterType}`}
            aria-controls="notifications-tabpanel"
            aria-selected={isActive}
            className={`${styles.tab} ${isActive ? styles.active : ''}`}
            onClick={() => onChange(filterStrategy.filterType)}
          >
            {t(filterStrategy.i18nLabelKey)}
          </button>
        );
      })}
    </div>
  );
}
