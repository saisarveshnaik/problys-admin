import { Badge } from "@/components/ui/badge";
import { STATUS_KIND_MAP, STATUS_LABELS } from "@/constants/status";
import { cn } from "@/lib/utils";
import type { StatusKind } from "@/types/admin";

const KIND_CLASS_MAP: Record<StatusKind, string> = {
  success: "border-emerald-200/80 bg-emerald-50/80 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300",
  warning: "border-amber-200/80 bg-amber-50/80 text-amber-700 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-300",
  error: "border-rose-200/80 bg-rose-50/80 text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-300",
  pending: "border-sky-200/80 bg-sky-50/80 text-sky-700 dark:border-sky-900/70 dark:bg-sky-950/40 dark:text-sky-300",
  inactive: "border-slate-200/80 bg-slate-50/80 text-slate-600 dark:border-slate-800/70 dark:bg-slate-950/40 dark:text-slate-300",
  info: "border-indigo-200/80 bg-indigo-50/80 text-indigo-700 dark:border-indigo-900/70 dark:bg-indigo-950/40 dark:text-indigo-300"
};

type StatusBadgeProps = {
  status: string;
  kind?: StatusKind;
};

export function StatusBadge({ status, kind }: StatusBadgeProps) {
  const normalized = status.toLowerCase();
  const resolvedKind = kind ?? STATUS_KIND_MAP[normalized] ?? "info";
  const label = STATUS_LABELS[normalized] ?? status;

  return <Badge className={cn("capitalize", KIND_CLASS_MAP[resolvedKind])}>{label}</Badge>;
}
