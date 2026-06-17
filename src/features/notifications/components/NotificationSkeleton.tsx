import styles from './NotificationSkeleton.module.css';

interface INotificationSkeletonListProps {
  count: number;
}

export function NotificationSkeletonList({ count }: INotificationSkeletonListProps) {
  return (
    <ul className={styles.list} aria-hidden="true">
      {Array.from({ length: count }, (_unused, index) => (
        <li key={index} className={styles.row}>
          <span className={styles.avatar} />
          <span className={styles.lines}>
            <span className={styles.lineWide} />
            <span className={styles.lineNarrow} />
          </span>
        </li>
      ))}
    </ul>
  );
}
