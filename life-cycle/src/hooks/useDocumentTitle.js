import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | JioBlackRock Life Cycle Fund 2056`
      : 'JioBlackRock Life Cycle Fund 2056 | NFO';
  }, [title]);
}
