"use client";

import { useMemo, useState } from "react";
import type { SortState } from "@/types/admin";

export function useAdminTable<T extends Record<string, unknown>>(rows: T[], defaultPageSize = 10) {
  const [sort, setSort] = useState<SortState | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(defaultPageSize);

  const sortedRows = useMemo(() => {
    if (!sort) {
      return rows;
    }
    return [...rows].sort((a, b) => {
      const aValue = a[sort.key as keyof T];
      const bValue = b[sort.key as keyof T];
      if (aValue === bValue) return 0;
      if (aValue == null) return 1;
      if (bValue == null) return -1;
      const aString = String(aValue).toLowerCase();
      const bString = String(bValue).toLowerCase();
      const cmp = aString > bString ? 1 : -1;
      return sort.direction === "asc" ? cmp : -cmp;
    });
  }, [rows, sort]);

  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const paginatedRows = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return sortedRows.slice(start, start + pageSize);
  }, [sortedRows, safePage, pageSize]);

  const toggleSort = (key: string) => {
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, direction: "asc" };
      if (prev.direction === "asc") return { key, direction: "desc" };
      return null;
    });
    setPage(1);
  };

  return {
    sort,
    page: safePage,
    pageSize,
    totalPages,
    totalRows: sortedRows.length,
    rows: paginatedRows,
    setPage,
    setPageSize,
    toggleSort
  };
}
