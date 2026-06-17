import { useEffect, useRef, type RefObject } from 'react';

interface IUseInfiniteScrollOptions {
  onLoadMore: () => void;
  canLoadMore: boolean;
  rootRef?: RefObject<HTMLElement | null>;
  rootMargin?: string;
}

export function useInfiniteScroll({
  onLoadMore,
  canLoadMore,
  rootRef,
  rootMargin = '120px',
}: IUseInfiniteScrollOptions): RefObject<HTMLDivElement> {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const onLoadMoreRef = useRef(onLoadMore);
  onLoadMoreRef.current = onLoadMore;

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !canLoadMore) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onLoadMoreRef.current();
        }
      },
      { root: rootRef?.current ?? null, rootMargin },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [canLoadMore, rootRef, rootMargin]);

  return sentinelRef;
}
