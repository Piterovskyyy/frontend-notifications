import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import styles from './Button.module.css';

type ButtonVariant = 'link' | 'ghost';

interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  leadingIcon?: ReactNode;
}

export function Button({
  variant = 'ghost',
  leadingIcon,
  children,
  className,
  type = 'button',
  ...rest
}: IButtonProps) {
  const classNames = [styles.button, styles[variant], className].filter(Boolean).join(' ');
  return (
    <button type={type} className={classNames} {...rest}>
      {leadingIcon ? <span className={styles.leadingIcon}>{leadingIcon}</span> : null}
      {children}
    </button>
  );
}
