import { useEffect, useState } from 'react';

export function useAnimatedDisclosure(isOpen: boolean, exitDurationMs: number): boolean {
  const [shouldRender, setShouldRender] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      return;
    }
    const timerId = window.setTimeout(() => setShouldRender(false), exitDurationMs);
    return () => window.clearTimeout(timerId);
  }, [isOpen, exitDurationMs]);

  return shouldRender;
}
