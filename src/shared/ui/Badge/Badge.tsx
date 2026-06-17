import styles from './Badge.module.css';

interface IBadgeProps {
  count: number;
  max?: number;
  className?: string;
}

export function Badge({ count, max = 99, className }: IBadgeProps) {
  if (count <= 0) {
    return null;
  }
  const label = count > max ? `${max}+` : String(count);
  return <span className={[styles.badge, className].filter(Boolean).join(' ')}>{label}</span>;
}
