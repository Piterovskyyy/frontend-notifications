import { X } from 'lucide-react';
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import styles from './Toast.module.css';

interface IToast {
  id: string;
  content: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

interface IShowToastOptions {
  content: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  durationMs?: number;
}

interface IToastContextValue {
  showToast: (options: IShowToastOptions) => void;
}

const DEFAULT_DURATION_MS = 6000;
const MAX_VISIBLE_TOASTS = 4;

const ToastContext = createContext<IToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<IToast[]>([]);
  const sequenceRef = useRef(0);

  const dismissToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    ({ content, actionLabel, onAction, durationMs = DEFAULT_DURATION_MS }: IShowToastOptions) => {
      sequenceRef.current += 1;
      const id = `toast-${sequenceRef.current}`;
      setToasts((current) =>
        [...current, { id, content, actionLabel, onAction }].slice(-MAX_VISIBLE_TOASTS),
      );
      window.setTimeout(() => dismissToast(id), durationMs);
    },
    [dismissToast],
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className={styles.toaster} role="region" aria-live="polite" aria-label="Notifications">
        {toasts.map((toast) => (
          <div key={toast.id} className={styles.toast}>
            <div className={styles.content}>{toast.content}</div>
            {toast.actionLabel && toast.onAction ? (
              <button
                type="button"
                className={styles.action}
                onClick={() => {
                  toast.onAction?.();
                  dismissToast(toast.id);
                }}
              >
                {toast.actionLabel}
              </button>
            ) : null}
            <button
              type="button"
              className={styles.close}
              aria-label="Dismiss"
              onClick={() => dismissToast(toast.id)}
            >
              <X />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): IToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
