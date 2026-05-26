export type StatusKind =
  | "success"
  | "warning"
  | "error"
  | "pending"
  | "inactive"
  | "info";

export type NavigationItem = {
  label: string;
  href: string;
  icon: string;
};

export type AdminMetric = {
  label: string;
  value: string;
  hint?: string;
  trend?: string;
  status?: StatusKind;
};

export type FilterOption = {
  label: string;
  value: string;
};

export type FilterField = {
  key: string;
  label: string;
  options: FilterOption[];
};

export type DataColumn<T> = {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  className?: string;
  render?: (row: T) => React.ReactNode;
};

export type RowAction<T> = {
  label: string;
  onClick: (row: T) => void;
  destructive?: boolean;
};

export type TablePagination = {
  page: number;
  pageSize: number;
};

export type SortDirection = "asc" | "desc";

export type SortState = {
  key: string;
  direction: SortDirection;
};
