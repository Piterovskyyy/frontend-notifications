import { NotificationsLiveFeed } from '@/features/notifications/components/NotificationsLiveFeed';
import { TopBar } from './TopBar';
import styles from './App.module.css';

export function App() {
  return (
    <div className={styles.app}>
      <TopBar />
      <main className={styles.main} />
      <NotificationsLiveFeed />
    </div>
  );
}
