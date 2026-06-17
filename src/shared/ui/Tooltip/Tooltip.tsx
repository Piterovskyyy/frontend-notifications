import { type ReactNode } from 'react';
import styles from './Tooltip.module.css';

interface ITooltipProps {
  label: string;
  placement?: 'top' | 'bottom';
  align?: 'center' | 'end';
  children: ReactNode;
}

export function Tooltip({ label, placement = 'bottom', align = 'center', children }: ITooltipProps) {
  return (
    <span className={styles.wrapper}>
      {children}
      <span
        className={styles.tooltip}
        data-placement={placement}
        data-align={align}
        role="tooltip"
        aria-hidden="true"
      >
        {label}
      </span>
    </span>
  );
}
