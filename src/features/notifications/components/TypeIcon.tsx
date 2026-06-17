import {
  AtSign,
  BadgeCheck,
  Bell,
  ClipboardCheck,
  FileText,
  Trash2,
  User,
  type LucideIcon,
} from 'lucide-react';
import { type CSSProperties } from 'react';
import styles from './TypeIcon.module.css';

const iconByName: Record<string, LucideIcon> = {
  user: User,
  document: FileText,
  trash: Trash2,
  mention: AtSign,
  approved: BadgeCheck,
  task: ClipboardCheck,
};

interface ITypeIconProps {
  iconName: string;
  accentColor: string;
}

export function TypeIcon({ iconName, accentColor }: ITypeIconProps) {
  const Icon = iconByName[iconName] ?? Bell;
  return (
    <span className={styles.chip} style={{ '--chip-color': accentColor } as CSSProperties}>
      <Icon className={styles.icon} strokeWidth={2.2} aria-hidden="true" />
    </span>
  );
}
