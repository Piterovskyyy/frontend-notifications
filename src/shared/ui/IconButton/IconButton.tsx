import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import styles from './IconButton.module.css';

interface IIconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  label: string;
  children: ReactNode;
}

export const IconButton = forwardRef<HTMLButtonElement, IIconButtonProps>(function IconButton(
  { label, children, className, type = 'button', ...rest },
  ref,
) {
  const classNames = [styles.iconButton, className].filter(Boolean).join(' ');
  return (
    <button ref={ref} type={type} aria-label={label} className={classNames} {...rest}>
      {children}
    </button>
  );
});
