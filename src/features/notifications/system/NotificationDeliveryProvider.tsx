import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { playNotificationSound, primeNotificationSound } from './playNotificationSound';

const SOUND_STORAGE_KEY = 'notifications-sound';
const isSystemNotificationSupported = typeof Notification !== 'undefined';

interface IDeliverPayload {
  title: string;
  body: string;
  icon?: string;
  tag?: string;
}

interface INotificationDeliveryValue {
  soundEnabled: boolean;
  toggleSound: () => void;
  systemPermission: NotificationPermission;
  requestSystemPermission: () => void;
  deliver: (payload: IDeliverPayload) => void;
}

const NotificationDeliveryContext = createContext<INotificationDeliveryValue | null>(null);

function getInitialSoundEnabled(): boolean {
  return window.localStorage.getItem(SOUND_STORAGE_KEY) !== 'off';
}

export function NotificationDeliveryProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(getInitialSoundEnabled);
  const [systemPermission, setSystemPermission] = useState<NotificationPermission>(
    isSystemNotificationSupported ? Notification.permission : 'denied',
  );

  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  useEffect(() => {
    window.localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? 'on' : 'off');
  }, [soundEnabled]);

  const toggleSound = useCallback(() => {
    primeNotificationSound();
    setSoundEnabled((enabled) => !enabled);
  }, []);

  const requestSystemPermission = useCallback(() => {
    primeNotificationSound();
    if (!isSystemNotificationSupported) {
      return;
    }
    if (Notification.permission !== 'default') {
      setSystemPermission(Notification.permission);
      return;
    }
    void Notification.requestPermission().then(setSystemPermission);
  }, []);

  const deliver = useCallback(({ title, body, icon, tag }: IDeliverPayload) => {
    if (soundEnabledRef.current) {
      playNotificationSound();
    }
    if (isSystemNotificationSupported && Notification.permission === 'granted' && document.hidden) {
      try {
        new Notification(title, { body, icon, tag });
      } catch {
      }
    }
  }, []);

  const value = useMemo(
    () => ({ soundEnabled, toggleSound, systemPermission, requestSystemPermission, deliver }),
    [soundEnabled, toggleSound, systemPermission, requestSystemPermission, deliver],
  );

  return (
    <NotificationDeliveryContext.Provider value={value}>
      {children}
    </NotificationDeliveryContext.Provider>
  );
}

export function useNotificationDelivery(): INotificationDeliveryValue {
  const context = useContext(NotificationDeliveryContext);
  if (!context) {
    throw new Error('useNotificationDelivery must be used within a NotificationDeliveryProvider');
  }
  return context;
}
