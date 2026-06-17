import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const RelativeTimeContext = createContext<number>(Date.now());

interface IRelativeTimeProviderProps {
  active: boolean;
  intervalMs: number;
  children: ReactNode;
}

export function RelativeTimeProvider({ active, intervalMs, children }: IRelativeTimeProviderProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!active) {
      return;
    }
    setNow(Date.now());
    const timerId = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(timerId);
  }, [active, intervalMs]);

  return <RelativeTimeContext.Provider value={now}>{children}</RelativeTimeContext.Provider>;
}

export function useRelativeTimeNow(): number {
  return useContext(RelativeTimeContext);
}
