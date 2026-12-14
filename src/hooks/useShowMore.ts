import { useState } from 'react';

/**
 * Reveals a long list a page at a time so phones don't render every card at once.
 * The visible count resets whenever the `items` array changes (new filter, sort or search).
 */
export function useShowMore<T>(items: T[], pageSize: number) {
  const [state, setState] = useState({ items, count: pageSize });

  let count = state.count;
  if (state.items !== items) {
    // Filters changed: start again from the first page (render-time reset, no effect flash).
    count = pageSize;
    setState({ items, count });
  }

  return {
    visible: items.slice(0, count),
    remaining: Math.max(items.length - count, 0),
    showMore: () => setState({ items, count: count + pageSize }),
  };
}
