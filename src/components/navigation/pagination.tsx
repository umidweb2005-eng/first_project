"use client";

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

import { cn } from "@/lib/cn";
import {
  PAGINATION_ELLIPSIS,
  usePagination,
} from "@/hooks/use-pagination";
import { PAGE_SIZE_OPTIONS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeOptions?: readonly number[];
  /** Show the "x–y of z" summary. */
  showSummary?: boolean;
  /** Show the page-size selector. */
  showPageSize?: boolean;
  className?: string;
}

/**
 * Pagination — page navigation with first/prev/next/last, numbered pages with
 * ellipses, an optional page-size selector, and a result summary. Used by the
 * DataTable and reusable for any paged list.
 */
export function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
  showSummary = true,
  showPageSize = true,
  className,
}: PaginationProps) {
  const { pageCount, range, isFirstPage, isLastPage, from, to } = usePagination(
    { total, pageSize, page }
  );

  const goto = (p: number) => onPageChange(Math.min(Math.max(1, p), pageCount));

  return (
    <nav
      aria-label="Pagination"
      className={cn(
        "flex flex-col-reverse items-center justify-between gap-4 sm:flex-row",
        className
      )}
    >
      <div className="flex items-center gap-4">
        {showSummary ? (
          <p className="text-sm text-muted-foreground tabular-nums">
            {total === 0 ? "No results" : `${from}–${to} of ${total}`}
          </p>
        ) : null}
        {showPageSize && onPageSizeChange ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Rows</span>
            <Select
              value={String(pageSize)}
              onValueChange={(v) => onPageSizeChange(Number(v))}
            >
              <SelectTrigger className="h-8 w-[4.5rem]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pageSizeOptions.map((size) => (
                  <SelectItem key={size} value={String(size)}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}
      </div>

      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="First page"
          disabled={isFirstPage}
          onClick={() => goto(1)}
        >
          <ChevronsLeft />
        </Button>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Previous page"
          disabled={isFirstPage}
          onClick={() => goto(page - 1)}
        >
          <ChevronLeft />
        </Button>

        {range.map((item, i) =>
          item === PAGINATION_ELLIPSIS ? (
            <span
              key={`ellipsis-${i}`}
              className="px-2 text-sm text-muted-foreground"
              aria-hidden
            >
              …
            </span>
          ) : (
            <Button
              key={item}
              variant={item === page ? "default" : "outline"}
              size="icon-sm"
              aria-label={`Page ${item}`}
              aria-current={item === page ? "page" : undefined}
              onClick={() => goto(item)}
              className="tabular-nums"
            >
              {item}
            </Button>
          )
        )}

        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Next page"
          disabled={isLastPage}
          onClick={() => goto(page + 1)}
        >
          <ChevronRight />
        </Button>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Last page"
          disabled={isLastPage}
          onClick={() => goto(pageCount)}
        >
          <ChevronsRight />
        </Button>
      </div>
    </nav>
  );
}
