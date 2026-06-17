import { useEffect, useRef, type RefObject } from 'react';

export function useOutsideClick(
  onOutsideClick: () => void,
  refs: Array<RefObject<HTMLElement | null>>,
): void {
  const callbackRef = useRef(onOutsideClick);
  callbackRef.current = onOutsideClick;
  const refsRef = useRef(refs);
  refsRef.current = refs;

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const isInside = refsRef.current.some((ref) => ref.current?.contains(target));
      if (!isInside) {
        callbackRef.current();
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);
}
