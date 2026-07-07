"use client";

import * as React from "react";

export interface UsePaginationOptions {
  /** Total number of items. */
  total: number;
  /** Items per page. */
  pageSize: number;
  /** Current 1-based page. */
  page: number;
  /** How many page buttons to show around the current page. */
  siblingCount?: number;
}

export const PAGINATION_ELLIPSIS = "ellipsis" as const;

export type PaginationItem = number | typeof PAGINATION_ELLIPSIS;

/**
 * usePagination — computes the visible page range (with ellipses) for a
 * pagination control. Pure/UI-only; does not fetch anything.
 */
export function usePagination({
  total,
  pageSize,
  page,
  siblingCount = 1,
}: UsePaginationOptions) {
  const pageCount = Math.max(1, Math.ceil(total / Math.max(1, pageSize)));

  const range = React.useMemo<PaginationItem[]>(() => {
    const totalPageNumbers = siblingCount * 2 + 5;
    if (totalPageNumbers >= pageCount) {
      return Array.from({ length: pageCount }, (_, i) => i + 1);
    }

    const leftSibling = Math.max(page - siblingCount, 1);
    const rightSibling = Math.min(page + siblingCount, pageCount);

    const showLeftEllipsis = leftSibling > 2;
    const showRightEllipsis = rightSibling < pageCount - 1;

    const first = 1;
    const last = pageCount;

    if (!showLeftEllipsis && showRightEllipsis) {
      const leftCount = 3 + 2 * siblingCount;
      const left = Array.from({ length: leftCount }, (_, i) => i + 1);
      return [...left, PAGINATION_ELLIPSIS, last];
    }

    if (showLeftEllipsis && !showRightEllipsis) {
      const rightCount = 3 + 2 * siblingCount;
      const right = Array.from(
        { length: rightCount },
        (_, i) => pageCount - rightCount + 1 + i
      );
      return [first, PAGINATION_ELLIPSIS, ...right];
    }

    const middle = Array.from(
      { length: rightSibling - leftSibling + 1 },
      (_, i) => leftSibling + i
    );
    return [first, PAGINATION_ELLIPSIS, ...middle, PAGINATION_ELLIPSIS, last];
  }, [pageCount, page, siblingCount]);

  return {
    pageCount,
    range,
    isFirstPage: page <= 1,
    isLastPage: page >= pageCount,
    from: total === 0 ? 0 : (page - 1) * pageSize + 1,
    to: Math.min(page * pageSize, total),
  };
}
