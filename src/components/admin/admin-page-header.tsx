import Link from "next/link";
import type { Route } from "next";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/admin/status-badge";

export type HeaderAction = {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive";
};

type AdminPageHeaderProps = {
  title: string;
  subtitle?: string;
  metadataStatus?: string;
  primaryAction?: HeaderAction;
  secondaryAction?: HeaderAction;
};

export function AdminPageHeader({
  title,
  subtitle,
  metadataStatus,
  primaryAction,
  secondaryAction
}: AdminPageHeaderProps) {
  const renderAction = (action?: HeaderAction) => {
    if (!action) return null;
    if (action.href) {
      return (
        <Button asChild variant={action.variant ?? "outline"}>
          <Link href={action.href as Route}>{action.label}</Link>
        </Button>
      );
    }
    return (
      <Button variant={action.variant ?? "outline"} onClick={action.onClick}>
        {action.label}
      </Button>
    );
  };

  return (
    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/70 pb-6">
      <div className="min-w-0 space-y-2.5">
        <div className="flex items-center gap-2.5">
          <h1 className="break-words text-[30px] font-semibold tracking-[-0.02em]">{title}</h1>
          {metadataStatus ? <StatusBadge status={metadataStatus} /> : null}
        </div>
        {subtitle ? <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{subtitle}</p> : null}
      </div>
      <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto sm:justify-end">
        {renderAction(secondaryAction)}
        {renderAction(primaryAction)}
      </div>
    </div>
  );
}
