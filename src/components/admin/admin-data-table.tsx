"use client";

import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { useAdminTable } from "@/hooks/use-admin-table";
import { cn } from "@/lib/utils";
import type { DataColumn, RowAction } from "@/types/admin";

type AdminDataTableProps<T extends Record<string, unknown>> = {
  columns: DataColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  rowActions?: RowAction<T>[];
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  pageSize?: number;
};

export function AdminDataTable<T extends Record<string, unknown>>({
  columns,
  rows,
  rowKey,
  rowActions,
  loading,
  emptyTitle,
  emptyDescription,
  pageSize = 10
}: AdminDataTableProps<T>) {
  const table = useAdminTable(rows, pageSize);

  const renderSortIcon = (key: string) => {
    if (table.sort?.key !== key) return <ArrowUpDown className="ml-1 h-3 w-3" />;
    return table.sort.direction === "asc" ? <ArrowUp className="ml-1 h-3 w-3" /> : <ArrowDown className="ml-1 h-3 w-3" />;
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-card/95 shadow-card">
      <div className="w-full overflow-x-auto">
        <Table>
          <TableHeader className="sticky top-0 z-10 bg-muted/50 backdrop-blur">
            <TableRow>
              {columns.map((column) => (
                <TableHead key={String(column.key)} className={column.className}>
                  {column.sortable ? (
                    <button
                      type="button"
                      className="inline-flex items-center font-semibold transition-colors hover:text-foreground"
                      onClick={() => table.toggleSort(String(column.key))}
                    >
                      {column.label}
                      {renderSortIcon(String(column.key))}
                    </button>
                  ) : (
                    column.label
                  )}
                </TableHead>
              ))}
              {rowActions?.length ? <TableHead className="w-12 text-right">Actions</TableHead> : null}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading
              ? Array.from({ length: Math.min(pageSize, 8) }).map((_, index) => (
                  <TableRow key={`loading-${index}`}>
                    {columns.map((column) => (
                      <TableCell key={`loading-${index}-${String(column.key)}`}>
                        <Skeleton className="h-4 w-full" />
                      </TableCell>
                    ))}
                    {rowActions?.length ? (
                      <TableCell>
                        <Skeleton className="ml-auto h-8 w-8" />
                      </TableCell>
                    ) : null}
                  </TableRow>
                ))
              : table.rows.map((row) => (
                  <TableRow key={rowKey(row)}>
                    {columns.map((column) => (
                      <TableCell key={`${rowKey(row)}-${String(column.key)}`} className={cn(column.className)}>
                        {column.render ? column.render(row) : String(row[column.key as keyof T] ?? "-")}
                      </TableCell>
                    ))}
                    {rowActions?.length ? (
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {rowActions.map((action) => (
                              <DropdownMenuItem
                                key={action.label}
                                className={action.destructive ? "text-destructive" : ""}
                                onClick={() => action.onClick(row)}
                              >
                                {action.label}
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    ) : null}
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </div>

      {!loading && table.totalRows === 0 ? (
        <div className="border-t border-border/70 px-6 py-12 text-center">
          <p className="font-medium">{emptyTitle ?? "No records found"}</p>
          <p className="mt-1 text-sm text-muted-foreground">{emptyDescription ?? "Adjust filters and try again."}</p>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 px-4 py-3 text-xs text-muted-foreground">
        <p className="break-words">
          Page {table.page} of {table.totalPages} ({table.totalRows} records)
        </p>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            disabled={table.page <= 1}
            onClick={() => table.setPage(table.page - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            disabled={table.page >= table.totalPages}
            onClick={() => table.setPage(table.page + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
