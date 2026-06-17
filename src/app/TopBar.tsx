import { ChevronDown } from 'lucide-react';
import { NotificationBell } from '@/features/notifications';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SoundToggle } from './SoundToggle';
import { ThemeToggle } from './ThemeToggle';
import styles from './TopBar.module.css';

export function TopBar() {
  return (
    <header className={styles.topBar}>
      <div className={styles.actions}>
        <NotificationBell />
        <ThemeToggle />
        <SoundToggle />
        <LanguageSwitcher />
        <button type="button" className={styles.user}>
          <span className={styles.avatar}>JD</span>
          <span className={styles.name}>John Doe</span>
          <ChevronDown className={styles.chevron} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
