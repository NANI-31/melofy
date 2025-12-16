import { useEffect } from "react";

interface Props {
  target: React.RefObject<HTMLElement>;
  onLoadMore: () => void;
  hasMore: boolean;
}

export const useInfiniteScroll = ({ target, onLoadMore, hasMore }: Props) => {
  useEffect(() => {
    if (!hasMore || !target.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onLoadMore();
        }
      },
      { threshold: 1 }
    );

    observer.observe(target.current);

    return () => observer.disconnect();
  }, [hasMore, onLoadMore, target]);
};
