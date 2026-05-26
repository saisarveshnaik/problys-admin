import type { StatusKind } from "@/types/admin";

export const STATUS_LABELS: Record<StatusKind | string, string> = {
  success: "Success",
  warning: "Warning",
  error: "Error",
  pending: "Pending",
  inactive: "Inactive",
  info: "Info",
  initiated: "Initiated",
  submitted: "Submitted",
  confirmed: "Confirmed",
  failed: "Failed",
  active: "Active",
  mapped: "Mapped",
  unmapped: "Unmapped",
  healthy: "Healthy",
  degraded: "Degraded",
  stale: "Stale"
};

export const STATUS_KIND_MAP: Record<string, StatusKind> = {
  success: "success",
  warning: "warning",
  error: "error",
  pending: "pending",
  inactive: "inactive",
  info: "info",
  initiated: "pending",
  submitted: "warning",
  confirmed: "success",
  failed: "error",
  active: "success",
  mapped: "success",
  unmapped: "warning",
  healthy: "success",
  degraded: "warning",
  stale: "error",
  resolved: "success",
  queue: "pending",
  "in progress": "warning"
};
